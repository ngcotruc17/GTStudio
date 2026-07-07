import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GT Studio | Scripts, NUI & Server Sources cho FiveM",
  description:
    "GT Studio - Chuyên cung cấp Scripts Custom, giao diện NUI mượt mà và các bộ Source Server FiveM tối ưu hóa sâu với chỉ số resmon cực thấp (0.00ms). Uy tín, chất lượng, hỗ trợ tận tình.",
  keywords: [
    "FiveM",
    "Scripts",
    "NUI",
    "Server Source",
    "QBCore",
    "ESX",
    "GT Studio",
    "FiveM Vietnam",
    "FiveM Scripts Vietnam",
  ],
  authors: [{ name: "GT Studio" }],
  openGraph: {
    title: "GT Studio | Scripts, NUI & Server Sources cho FiveM",
    description:
      "Chuyên cung cấp Scripts Custom, giao diện NUI mượt mà và các bộ Source Server FiveM tối ưu hóa sâu.",
    type: "website",
    locale: "vi_VN",
    siteName: "GT Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "GT Studio | FiveM Scripts & Sources",
    description:
      "Scripts Custom, NUI mượt mà, Source Server tối ưu cho FiveM.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
