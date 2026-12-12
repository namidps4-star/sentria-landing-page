import ArticleView, { generateMetadata as articleMetadata } from "@/app/(en)/articles/[slug]/page"

const slug = "stock-date-courte-grossiste-repartiteur"

export const revalidate = 3600

export function generateMetadata() {
  return articleMetadata({ params: Promise.resolve({ slug }) })
}

export default function Page() {
  return <ArticleView params={Promise.resolve({ slug })} />
}
