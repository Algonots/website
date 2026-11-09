import Link from "next/link";
import Arrow from "@/components/Arrow";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="escreen">
      <SiteHeader current="none" />
      <main className="container nf">
        <p className="label">404</p>
        <h1>This page isn&apos;t here.</h1>
        <p>It may have moved when we rebuilt the site.</p>
        <Link href="/work" className="btn-primary">
          See the work
          <Arrow />
        </Link>
      </main>
      <SiteFooter variant="slim" />
    </div>
  );
}
