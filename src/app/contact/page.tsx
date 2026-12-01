import type { Metadata } from "next";
import { ContactForm } from "@/components/v2/ContactForm";
import { PageHeader, Section } from "@/components/v2/PageHeader";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacts",
  description:
    "Hiring a product designer, or need help with a product or design system? Send Dip Singha a message.",
};

// Design (canvas "Contacts"): header, form with a sent state, and contact details.
export default function ContactPage() {
  const link = (label: string) => site.socials.find((s) => s.label === label)?.href ?? "#";
  return (
    <>
      <PageHeader>
        <p className="text-[15px] text-text-secondary">Contacts</p>
        <h1 className="max-w-[880px] text-[30px] font-normal leading-[1.22] tracking-[-0.01em] md:text-[40px] lg:text-[48px]">
          Let’s talk. <span className="text-accent-text">I’m open to new opportunities.</span>
        </h1>
        <p className="max-w-[600px] text-[17px] leading-[1.6] text-text-secondary">
          Hiring a product designer, or need help with a product or design system? Send a message and
          I’ll get back to you.
        </p>
      </PageHeader>

      <Section className="grid gap-12 py-16 md:grid-cols-[1fr_300px] md:py-20">
        <ContactForm />
        <aside aria-label="Contact details" className="flex flex-col gap-6 text-[16px]">
          <div className="flex flex-col gap-1">
            <span className="text-[13px] text-text-secondary">Email</span>
            <a href={`mailto:${site.email}`} className="w-fit break-all underline underline-offset-4 hover:text-accent-text">
              {site.email}
            </a>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[13px] text-text-secondary">Elsewhere</span>
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              {["LinkedIn", "Dribbble", "Behance"].map((l) => (
                <a key={l} href={link(l)} className="underline underline-offset-4 hover:text-accent-text">
                  {l}
                </a>
              ))}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[13px] text-text-secondary">Location</span>
            <span>Bangladesh (GMT+6), working worldwide</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[13px] text-text-secondary">Reply time</span>
            <span>Usually within 1 working day</span>
          </div>
        </aside>
      </Section>
    </>
  );
}
