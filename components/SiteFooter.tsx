import { copyright, site } from "@/content/site";
import Logo from "./Logo";

/** `full` shows the logo and contact links; `slim` shows only the copyright line. */
export default function SiteFooter({ variant = "full" }: { variant?: "full" | "slim" }) {
  if (variant === "slim") {
    return (
      <footer className="site-footer site-footer--slim">
        <div className="container">
          <p className="label">{copyright}</p>
        </div>
      </footer>
    );
  }
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <Logo />
        <div className="site-footer__contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phone.href}>{site.phone.display}</a>
        </div>
        <p className="label site-footer__copy">{copyright}</p>
      </div>
    </footer>
  );
}
