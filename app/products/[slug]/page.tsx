import Shop from "../../shop";
import { products } from "../../data";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return products.map(([slug]) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function index({ params }: Props) {
  const { slug } = await params;
  const i = products.findIndex((p) => p[0] === slug);
  if (i < 0) notFound();
  return i;
}
export async function generateMetadata(p: Props) {
  return { title: products[await index(p)][1] + " | FIFTYONE LAB" };
}
export default async function Page(p: Props) {
  return <Shop index={await index(p)} />;
}
