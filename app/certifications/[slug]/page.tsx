import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CertificationFolderPage from "@/components/certification-folder-page";
import { certificationFolders } from "@/data/certifications";

export const instant = false;

export const metadata: Metadata = {
  title: "Certifications | KARL — Developer Portfolio",
  description: "Browse certificates and learning milestones by category.",
};

export function generateStaticParams() {
  return certificationFolders.map((folder) => ({ slug: folder.id }));
}

export default async function CertificationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const folder = certificationFolders.find((item) => item.id === slug);

  if (!folder) notFound();

  return <CertificationFolderPage folder={folder} />;
}
