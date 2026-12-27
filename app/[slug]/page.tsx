import type { Metadata } from 'next';
import Articol from '../../components/Articol';
import { ARTICLES } from '../../lib/articles';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug)!;
  return { title: a.title, description: a.excerpt };
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  return <div id="app" data-articol={slug}><Articol slug={slug} /></div>;
}
