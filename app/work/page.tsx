import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import WorkExplorer from "@/components/WorkExplorer";
import { countLine, work } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: `${work.intro} ${countLine}.`,
};

export default function WorkPage() {
  return (
    <div className="work wscreen">
      <SiteHeader current="work" />
      <WorkExplorer />
    </div>
  );
}
