"use client"

import { useEffect, useState } from "react"
import { Cloud, CloudRain, Sun, Wind, Droplets, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"

interface WeatherData {
  location: string
  temperature: number
  condition: string
  humidity: number
  wind_speed: number
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchWeather() {
      try {
        const response = await fetch("/api/weather")
        if (!response.ok) {
          throw new Error("Failed to fetch weather data")
        }
        const data = await response.json()
        setWeather(data)
      } catch (err) {
        console.error("[v0] Weather fetch error:", err)
        setError("Unable to load weather")
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
    // Refresh weather every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase()
    if (lowerCondition.includes("rain") || lowerCondition.includes("shower")) {
      return <CloudRain className="h-12 w-12 text-blue-500" />
    } else if (lowerCondition.includes("cloud")) {
      return <Cloud className="h-12 w-12 text-gray-500" />
    } else {
      return <Sun className="h-12 w-12 text-yellow-500" />
    }
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </Card>
    )
  }

  if (error || !weather) {
    return (
      <Card className="p-6">
        <div className="text-center text-muted-foreground">
          <Cloud className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p className="text-sm">{error || "Weather unavailable"}</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg">Weather</h3>
          <p className="text-sm text-muted-foreground">{weather.location}</p>
        </div>
        {getWeatherIcon(weather.condition)}
      </div>

      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-4xl font-bold">{Math.round(weather.temperature)}°C</span>
        <span className="text-muted-foreground capitalize">{weather.condition}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Droplets className="h-4 w-4 text-blue-600" />
          <span>Humidity: {weather.humidity}%</span>
        </div>
        <div className="flex items-center gap-2">
          <Wind className="h-4 w-4 text-gray-600" />
          <span>Wind: {weather.wind_speed} km/h</span>
        </div>
      </div>
    </Card>
  )
}
