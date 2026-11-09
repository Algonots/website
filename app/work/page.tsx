import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import WorkExplorer from "@/components/WorkExplorer";
import { projectCount, work } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: `${work.intro} ${projectCount} projects across education, tourism, research and field operations.`,
};

export default function WorkPage() {
  return (
    <div className="work wscreen">
      <SiteHeader current="work" />
      <WorkExplorer />
    </div>
  );
}
