import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CertificationFolderPage from "@/components/certification-folder-page";
import { getPortfolioContent } from "@/lib/portfolio-content";

export const instant = false;

export const metadata: Metadata = {
  title: "Certifications | KARL — Developer Portfolio",
  description: "Browse certificates and learning milestones by category.",
};

export default async function CertificationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, content] = await Promise.all([params, getPortfolioContent()]);
  const folder = content.certificationFolders.find((item) => item.id === slug);
  if (!folder) notFound();
  return <CertificationFolderPage folder={folder} />;
}
