import type { ReactNode } from "react";
export default function ArticlePage({
  category,
  title,
  description,
  children,
}: {
  category: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="wrap prose">
      <span className="label">{category}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </main>
  );
}
