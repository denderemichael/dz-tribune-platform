import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

const WEATHER_API_KEY = process.env.OPENWEATHER_API_KEY
const LOCATION = "Dzivarasekwa,ZW" // Dzivarasekwa, Zimbabwe
const CACHE_DURATION = 30 * 60 * 1000 // 30 minutes in milliseconds

export async function GET() {
  try {
    const supabase = await getSupabaseServerClient()

    // Check cache first
    const { data: cachedWeather } = await supabase
      .from("weather_cache")
      .select("*")
      .eq("location", LOCATION)
      .maybeSingle()

    // If cache exists and is not expired, return cached data
    if (cachedWeather && new Date(cachedWeather.expires_at) > new Date()) {
      console.log("[v0] Returning cached weather data")
      return NextResponse.json({
        location: cachedWeather.location,
        temperature: Number(cachedWeather.temperature),
        condition: cachedWeather.condition,
        humidity: cachedWeather.humidity,
        wind_speed: Number(cachedWeather.wind_speed),
      })
    }

    // If no API key, return mock data
    if (!WEATHER_API_KEY) {
      console.log("[v0] No weather API key, returning mock data")
      const mockData = {
        location: "Dzivarasekwa",
        temperature: 25,
        condition: "Partly Cloudy",
        humidity: 65,
        wind_speed: 12,
      }

      // Cache mock data
      const expiresAt = new Date(Date.now() + CACHE_DURATION)
      await supabase.from("weather_cache").upsert({
        location: LOCATION,
        temperature: mockData.temperature,
        condition: mockData.condition,
        humidity: mockData.humidity,
        wind_speed: mockData.wind_speed,
        cached_at: new Date().toISOString(),
        expires_at: expiresAt.toISOString(),
      })

      return NextResponse.json(mockData)
    }

    // Fetch fresh weather data from OpenWeather API
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${LOCATION}&appid=${WEATHER_API_KEY}&units=metric`,
    )

    if (!response.ok) {
      throw new Error("Weather API request failed")
    }

    const data = await response.json()

    const weatherData = {
      location: "Dzivarasekwa",
      temperature: data.main.temp,
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      wind_speed: data.wind.speed * 3.6, // Convert m/s to km/h
    }

    // Cache the fresh data
    const expiresAt = new Date(Date.now() + CACHE_DURATION)
    await supabase.from("weather_cache").upsert({
      location: LOCATION,
      temperature: weatherData.temperature,
      condition: weatherData.condition,
      humidity: weatherData.humidity,
      wind_speed: weatherData.wind_speed,
      cached_at: new Date().toISOString(),
      expires_at: expiresAt.toISOString(),
    })

    console.log("[v0] Fetched and cached fresh weather data")
    return NextResponse.json(weatherData)
  } catch (error) {
    console.error("[v0] Weather API error:", error)

    // Return fallback data on error
    return NextResponse.json({
      location: "Dzivarasekwa",
      temperature: 24,
      condition: "Sunny",
      humidity: 60,
      wind_speed: 10,
    })
  }
}
