import Shop from "./shop";
export const revalidate = 300;
async function campaign() {
  const url = process.env.WORDPRESS_URL;
  if (!url) return;
  try {
    const res = await fetch(
      url.replace(/\/$/, "") + "/wp-json/fiftyone/v1/campaign",
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(2000) },
    );
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data.id === "string" && typeof data.en === "string")
      return [data.id.trim().slice(0, 54), data.en.trim().slice(0, 54)];
  } catch {
    console.warn("WordPress campaign unavailable");
  }
}
export default async function Home() {
  return <Shop campaign={await campaign()} />;
}
