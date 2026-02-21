import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
    title: "AI Studio - Next-Gen AI Image & Video Generator",
    description: "Create stunning AI-generated images and videos with our premium, community-driven platform. Powered by cutting-edge AI models.",
    keywords: ["AI art", "AI image generator", "AI video generator", "Midjourney alternative", "Leonardo.ai alternative", "Stable Diffusion"],
    authors: [{ name: "AI Studio" }],
    openGraph: {
        title: "AI Studio - Next-Gen AI Image & Video Generator",
        description: "Create stunning AI-generated images and videos with our premium platform",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                <Providers>
                    {children}
                    <Toaster position="top-right" />
                </Providers>
            </body>
        </html>
    );
}
