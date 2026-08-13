import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { siteConfig, buildWhatsAppLink, buildCallLink } from "../config/site";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-6xl mx-auto">
      <div className="mb-12 max-w-xl">
        <span className="text-xs font-mono uppercase tracking-widest text-teal">Contact</span>
        <h1 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
          Let's create something that gets you noticed.
        </h1>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12">
        <div>
          {submitted ? (
            <div className="rounded-2xl border border-teal/30 bg-teal/10 p-8 text-center">
              <CheckCircle2 size={36} className="text-teal mx-auto mb-3" />
              <p className="text-paper font-medium">Thanks — your enquiry has been received. We'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Name"><input required type="text" className="input" /></Field>
                <Field label="Phone"><input required type="tel" className="input" /></Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Email"><input type="email" className="input" /></Field>
                <Field label="Business Name"><input type="text" className="input" /></Field>
              </div>
              <Field label="Requirement">
                <textarea rows={4} className="input resize-none" placeholder="Tell us what you're looking for..." />
              </Field>
              <button type="submit" className="mt-2 bg-amber text-ink font-semibold rounded-full py-3.5 hover:brightness-110 transition-all">
                Send Enquiry
              </button>
            </form>
          )}
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7 flex flex-col gap-5 h-fit">
          <ContactRow icon={Phone} label="Phone" value={siteConfig.contact.phone} href={buildCallLink()} />
          <ContactRow icon={MessageCircle} label="WhatsApp" value="Chat with us" href={buildWhatsAppLink()} />
          <ContactRow icon={Mail} label="Email" value={siteConfig.contact.email} href={`mailto:${siteConfig.contact.email}`} />
          <ContactRow
            icon={MapPin}
            label="Address"
            value={siteConfig.contact.address}
            href={siteConfig.contact.mapsLink || undefined}
          />
          <ContactRow icon={Clock} label="Business Hours" value={siteConfig.contact.hours} />
        </div>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-3">
      <Icon size={17} className="text-amber mt-0.5 shrink-0" />
      <div>
        <p className="text-xs text-paper-dim uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-sm text-paper">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    content
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-paper-dim">{label}</span>
      {children}
    </label>
  );
}
