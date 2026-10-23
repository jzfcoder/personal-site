import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Readings",
  description: "Selected readings by Jeremy Flint.",
  alternates: { canonical: "/readings" },
  openGraph: {
    title: "Selected Readings · Jeremy Flint",
    description: "Selected readings by Jeremy Flint.",
    url: "/readings",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Readings · Jeremy Flint",
    description: "Selected readings by Jeremy Flint.",
  },
};

export default function ReadingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
