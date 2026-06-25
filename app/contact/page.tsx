import type { Metadata } from "next";
import { MapPin, Mail, Phone } from "lucide-react";
import ContactForm from "@/components/pages/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Stratovia Consulting to discuss your strategic challenges. Our senior partners are available for confidential conversations.",
};

const offices = [
  { city: "New York", address: "One Stratovia Plaza, 10004", phone: "+1 (212) 555 0100", email: "nyc@stratovia.com" },
  { city: "London", address: "25 Stratovia Square, EC2V 8RF", phone: "+44 20 7555 0100", email: "london@stratovia.com" },
  { city: "Singapore", address: "1 Raffles Quay, #28-00, 048583", phone: "+65 6555 0100", email: "singapore@stratovia.com" },
  { city: "Dubai", address: "DIFC Gate Building, Level 20, 506516", phone: "+971 4 555 0100", email: "dubai@stratovia.com" },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-24 bg-[#04070f]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">Contact</p>
          <h1 className="font-display text-5xl lg:text-7xl font-medium text-white leading-tight max-w-3xl mb-8">
            Let&apos;s Begin With a <em className="not-italic text-[#b8902f]">Conversation</em>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Every engagement begins with a confidential discussion. Tell us about your organization and the challenges you&apos;re navigating, and we&apos;ll connect you with the right senior partner.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-20">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Get in Touch</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-8" />
            <ContactForm />
          </div>

          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Our Offices</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-8" />
            <div className="space-y-8">
              {offices.map((office) => (
                <div key={office.city} className="pb-8 border-b border-slate-100 last:border-0">
                  <h3 className="font-display text-xl font-medium text-[#0d1830] mb-4">{office.city}</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-3 text-sm text-slate-600">
                      <MapPin className="w-4 h-4 text-[#b8902f] mt-0.5 shrink-0" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Phone className="w-4 h-4 text-[#b8902f] shrink-0" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Mail className="w-4 h-4 text-[#b8902f] shrink-0" />
                      <a href={`mailto:${office.email}`} className="hover:text-[#b8902f] transition-colors">{office.email}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-[#f7f6f2]">
              <p className="text-sm font-medium text-[#0d1830] mb-2">General Inquiries</p>
              <p className="text-sm text-slate-600 mb-3">enquiries@stratoviaconsulting.com</p>
              <p className="text-sm font-medium text-[#0d1830] mb-2">Media Relations</p>
              <p className="text-sm text-slate-600">press@stratoviaconsulting.com</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
