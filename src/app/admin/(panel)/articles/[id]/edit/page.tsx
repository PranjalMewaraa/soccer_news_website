import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ArticleForm from "../../ArticleForm";
import { updateArticleAction } from "../../../../article-actions";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) notFound();

  const action = updateArticleAction.bind(null, id);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">Edit article</h1>
      <ArticleForm action={action} article={article} />
    </div>
  );
}
