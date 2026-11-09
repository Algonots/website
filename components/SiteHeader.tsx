import Link from "next/link";
import { nav, type PageKey } from "@/content/site";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

export default function SiteHeader({ current }: { current: PageKey }) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />
        <nav aria-label="Main" className="nav">
          {nav.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="nav__link"
              aria-current={current === item.key ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <MobileMenu current={current} />
          <Link href="/connect" className="nav__cta" aria-current={current === "connect" ? "page" : undefined}>
            Connect
          </Link>
        </nav>
      </div>
    </header>
  );
}
