import { notFound } from "next/navigation";
import { BlastRadiusPage } from "@/components/findings/BlastRadiusPage";
import { VCS_FINDINGS_SEED } from "@/data/vcs-findings";

export function generateStaticParams() {
  return VCS_FINDINGS_SEED.map((finding) => ({
    findingId: finding.id,
  }));
}

export default async function VcsFindingInsightPage({
  params,
}: {
  params: Promise<{ findingId: string }>;
}) {
  const { findingId } = await params;
  const finding = VCS_FINDINGS_SEED.find((entry) => entry.id === findingId);

  if (!finding) {
    notFound();
  }

  return <BlastRadiusPage finding={finding} />;
}
