import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Algonots home" className="logo">
      ALGONOTS<span>.</span>
    </Link>
  );
}
