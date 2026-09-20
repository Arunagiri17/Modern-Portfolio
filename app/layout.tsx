import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arunagiri K | DevOps & Cloud Engineer | AWS Certified Solutions Architect",
  description:
    "Portfolio of Arunagiri K — AWS Certified Solutions Architect & DevOps Platform Engineer with production full-stack background. Specializing in AWS, Terraform, Kubernetes (EKS), CI/CD, DevSecOps, and Observability.",
  keywords: [
    "Arunagiri K",
    "DevOps Engineer",
    "Cloud Engineer",
    "AWS Solutions Architect",
    "Full Stack Developer",
    "Terraform",
    "Kubernetes",
    "Docker",
    "CI/CD",
    "FastAPI",
    "React",
  ],
  authors: [{ name: "Arunagiri K" }],
  openGraph: {
    title: "Arunagiri K | DevOps & Cloud Engineer | AWS Certified Solutions Architect",
    description:
      "AWS Certified Solutions Architect & DevOps Platform Engineer with production full-stack depth. Explore enterprise cloud projects, infrastructure code, and resume.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
