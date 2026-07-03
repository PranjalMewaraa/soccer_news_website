import ArticleForm from "../ArticleForm";
import { createArticleAction } from "../../../article-actions";

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">New article</h1>
      <ArticleForm action={createArticleAction} />
    </div>
  );
}
