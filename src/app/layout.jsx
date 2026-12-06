
import "./globals.css";

export const metadata = {
  title: "Rawlo Dudhisty | AI Engineer & Full-Stack Developer",
  description:
    "AI Engineer and Full-Stack Developer building intelligent applications, AI-powered products and modern digital experiences.",
  keywords: [
    "Rawlo Dudhisty",
    "AI Engineer",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "Python",
    "FastAPI",
    "Generative AI",
    "Machine Learning",
  ],
  authors: [{ name: "Rawlo Dudhisty" }],
  openGraph: {
    title: "Rawlo Dudhisty | AI Engineer & Full-Stack Developer",
    description:
      "Building intelligent applications and meaningful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
