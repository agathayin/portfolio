import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agathayin.net"),
  title: { default: "Agatha Yin | Full-stack developer", template: "%s | Agatha Yin" },
  description:
    "Portfolio of Agatha Yin, a full-stack developer in New York with a background in interactive design.",
  keywords: "portfolio, javascript, typescript, react, next.js, developer, frontend, full stack",
  openGraph: {
    title: "Agatha Yin | Full-stack developer",
    description: "Projects and work by Agatha Yin.",
    url: "https://agathayin.net",
    images: ["/images/projects/todo-animation.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo-black.svg" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
