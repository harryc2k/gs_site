"use client";

import { Instagram, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ContactData extends Record<string, string> {
  eyebrow: string;
  heading: string;
  subheading: string;
  ctaLabel: string;
  instagramLabel: string;
  instagramValue: string;
  instagramHref: string;
  phoneLabel: string;
  phoneValue: string;
  phoneHref: string;
  emailLabel: string;
  emailValue: string;
  emailHref: string;
}

export const defaultContactData: ContactData = {
  eyebrow: "Get In Touch",
  heading: "Ready to Start Your German Journey?",
  subheading: "Book a 1-to-1 call today, or reach out with any questions. We\u2019d love to hear from you!",
  ctaLabel: "Book a 1-to-1",
  instagramLabel: "Instagram",
  instagramValue: "@german_seekho",
  instagramHref: "https://instagram.com/german_seekho",
  phoneLabel: "Phone",
  phoneValue: "+91 966 798 41 65",
  phoneHref: "tel:+919667984165",
  emailLabel: "Email",
  emailValue: "EMAIL@GOES.HERE",
  emailHref: "mailto:",
};

export interface ContactProps {
  data?: ContactData;
}

export function Contact({ data = defaultContactData }: ContactProps) {
  const contactInfo = [
    { icon: Instagram, label: data.instagramLabel, value: data.instagramValue, href: data.instagramHref },
    { icon: Phone,     label: data.phoneLabel,     value: data.phoneValue,     href: data.phoneHref },
    { icon: Mail,      label: data.emailLabel,      value: data.emailValue,      href: data.emailHref },
  ];
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#d4b24c]/20 to-transparent blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#d4b24c]/10 to-transparent" />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#9e2a2b] font-medium tracking-wide uppercase text-sm mb-4">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6 text-balance">
            {data.heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            {data.subheading}
          </p>
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 px-10 py-6 text-base font-medium"
          >
            {data.ctaLabel}
          </Button>
        </div>
        
        {/* Contact Info - Mobile: vertical list, Desktop: horizontal */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl p-8 shadow-xl shadow-foreground/5 border border-border relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-20 bg-gradient-to-t from-[#d4b24c]/20 to-transparent blur-2xl" />
            
            <div className="relative z-10">
              {/* Mobile: Vertical List */}
              <div className="flex flex-col gap-6 lg:hidden">
                {contactInfo.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <contact.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-muted-foreground text-sm">{contact.label}</p>
                      <p className="text-foreground font-medium truncate">{contact.value}</p>
                    </div>
                  </a>
                ))}
              </div>
              
              {/* Desktop: Horizontal */}
              <div className="hidden lg:flex justify-center gap-8">
                {contactInfo.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <contact.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">{contact.label}</p>
                      <p className="text-foreground font-medium">{contact.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
