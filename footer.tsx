"use client";

import { Instagram, Phone, Mail, LucideIcon } from "lucide-react";

export interface FooterContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}

export interface FooterData extends Record<string, string> {
  logoEmoji: string;
  logoName: string;
  logoHighlight: string;
  tagline: string;
  copyright: string;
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

export const defaultFooterData: FooterData = {
  logoEmoji: "🇩🇪",
  logoName: "German",
  logoHighlight: "Seekho",
  tagline: "Personalised German tutoring to help you speak with confidence.",
  copyright: "German Seekho. All rights reserved.",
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

export interface FooterProps {
  data?: FooterData;
}

export function Footer({ data = defaultFooterData }: FooterProps) {
  const contactInfo: FooterContactItem[] = [
    { icon: Instagram, label: data.instagramLabel, value: data.instagramValue, href: data.instagramHref },
    { icon: Phone,     label: data.phoneLabel,     value: data.phoneValue,     href: data.phoneHref },
    { icon: Mail,      label: data.emailLabel,      value: data.emailValue,      href: data.emailHref },
  ];

  return (
    <footer className="bg-[#1f1f1f] text-[#f7f7f5] py-16 relative overflow-hidden">
      {/* Gradient glow from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-b from-[#d4b24c]/10 to-transparent blur-3xl rounded-full" />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <a href="/" className="flex items-center gap-2">
              <span className="text-2xl">{data.logoEmoji}</span>
              <span className="font-serif text-xl font-medium">
                {data.logoName}<span className="text-primary">{data.logoHighlight}</span>
              </span>
            </a>
            <p className="text-[#c5c5c5] text-sm max-w-xs">
              {data.tagline}
            </p>
          </div>
          
          {/* Contact Info - Mobile: vertical list, Desktop: horizontal */}
          <div className="flex flex-col gap-4 lg:flex-row lg:gap-8">
            {contactInfo.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2a2a2a] flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <contact.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[#6b6b6b] text-xs">{contact.label}</p>
                  <p className="text-[#f7f7f5] text-sm font-medium">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#2a2a2a] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#6b6b6b] text-sm">
            © {new Date().getFullYear()} {data.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
