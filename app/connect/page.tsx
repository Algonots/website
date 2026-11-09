import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { connect, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Connect",
  description: `${connect.title}. ${connect.lead}`,
};

export default function ConnectPage() {
  return (
    <div className="connect">
      <SiteHeader current="connect" />
      <main className="container connect__main">
        <div className="connect__intro">
          <p className="label">{connect.label}</p>
          <h1 className="connect__h1">
            {connect.title}
            <span>.</span>
          </h1>
          <p className="connect__lead">{connect.lead}</p>
          <p className="connect__note">
            {connect.note.confirm ? <span className="tbc">{connect.note.text}</span> : connect.note.text}
          </p>
          <div className="connect__direct">
            <p className="label">{connect.directLabel}</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phone.href}>{site.phone.display}</a>
          </div>
        </div>
        <div className="panel">
          <ContactForm />
        </div>
      </main>
      <SiteFooter variant="slim" />
    </div>
  );
}
