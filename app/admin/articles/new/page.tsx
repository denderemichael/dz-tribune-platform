import { ArticleEditor } from "@/components/admin/article-editor"

export default function NewArticlePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl font-bold mb-8">Create New Article</h1>
        <ArticleEditor />
      </div>
    </div>
  )
}
