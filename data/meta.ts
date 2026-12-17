export function share(title: string) {
  return {
    images: [
      {
        url: "/share?page=" + encodeURIComponent(title),
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };
}
export function pageMeta(name: string, description: string) {
  const title = name ? name + " — iNGEN" : "iNGEN — Proof-first hiring";
  return {
    title,
    description,
    openGraph: { title, description, ...share(title) },
  };
}
