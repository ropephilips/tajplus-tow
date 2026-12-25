'use client';
import Link from "next/link";
import { ArrowUpRight , Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";


const quickLinks = [
    { label: "About Us", href: "#about"},
    { label: "Our Services", href: "#services"},
    { label: "Service Areas", href: "#service-area"},
    { label: "Contact Us", href: "#contact"},
];

const supportLinks = [
    { label: "Contact Support", href: "#contact" },
    { label: "Privacy Policy", href: "#policy" },
    { label: "Terms of Use", href: "#terms" },
];

const socials = [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
];


export default function Footer(){
    return (
     <footer className="relative overflow-hidden bg-[#C9A227] px-4 py-8 sm:px-8 sm:py-14">
        {/* decorative background */}
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full border-30 border-white/10" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full border-35 border-white/10" />
        <div className="pointer-events-none absolute right-1/4 top-0 h-40 w-40 rotate-45 border-20 border-white/10" />

        {/* footer panel */}
        <div className="relative mx-auto max-w-7xl bg-[#111111] px-6 py-8 text-white shadow-2xl sm:px-10 sm:py-12 lg:px-14">
            {/* CTA */}
            <div className="flex flex-col justify-between gap-7 border-b border-white/10 pb-8 sm:flex-row sm:items-center sm:pb-10">
              <h2 className="max-w-lg text-2xl font-mono font-medium leading-snug">
                Need reliable towing?
                <br/>
                <span className="font-serif text-gray-400">
                    We're ready when you need us.
                </span>
              </h2>

              <div className="flex flex-wrap gap-3">
                <Link href="#request-tow" 
                      className="inline-flex items-center justify-center gap-2  bg-white px-6 py-3 text-sm font-serif font-semibold text-black transition hover:bg-[#C9A227]">
                        Request a Tow
                        <ArrowUpRight size={16}/>
                </Link>

                <Link href="#contact" 
                      className="inline-flex items-center justify-center bg-[#292929] px-6 py-3 text-sm font-serif font-semibold text-white transition hover:bg-[#C9A227] hover:text-black">
                        Contact Us
                </Link>
              </div>
            </div>

            {/* Footer columns */}
            <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.2fr] lg:gap-8">
                {/* Brand */}
                <div>
                    <Image src="/images/logoW.PNG" alt="Logo" 
                          className="brightness-100 contrast-150 saturate-150 opacity-100 
                          w-50 h-20 object-cover object-center" width={100} height={40} priority 
                    />

                    <p className="text-[0.6rem] text-[#f6be08] tracking-[0.20em]">Licensed Ontario TSSEA Tow & Storage Operator</p>
                    <p className="mt-1 pt-2 max-w-xs text-sm leading-6 font-serif text-gray-400">
                        Professional towing services focused on getting you
                        and your vehicle where you need to be. Reliable help 
                        when the unexpected happens.
                    </p>
                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[3px] text-[#C9A227]">
                        Reliable service. Every mile.
                    </p>
                </div>

                {/* Company */}
                <div>
                    <h4 className="mb-2 lg:mb-4 text-xs font-serif font-bold">Company</h4>
                    <ul className="space-y-1.5">
                        {quickLinks.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href}
                                    className="text-xs font-mono text-gray-400 transition hover:text-[#C9A227]">
                                        {link.label}
                                    </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* support */}
                <div>
                    <h4 className="mb-2 lg:mb-4 text-xs font-serif font-bold">Useful Links</h4>
                    <ul className="space-y-1.5">
                        {supportLinks.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href}
                                    className="text-xs font-mono text-gray-400 transition hover:text-[#C9A227]">
                                        {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                 {/* contact */}
                <div>
                    <h4 className="mb-3 lg:mb-5 text-xs font-serif font-bold">Get in Touch</h4>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-xs text-gray-400">
                            <MapPin size={15} className="mt-0.5 shrink-0 text-[#C9A227]" />
                            <p className="font-mono text-nowrap">7938 county Rd 91 RR101 Stayner ON L0M 150</p>
                        </div>
                        {/* <div className="border border-b-gray-50 p-4 ">
                        <a href="mailto: contact@tajplustow.com " 
                              className="flex items-center gap-3 text-xs font-mono text-gray-400 transition hover:text-[#C9A227]">
                              <Mail size={15} className="shrink-0 text-[#C9A227]" />
                                Email Us
                        </a> */}

                        {/* <a href="tel: (437)-315-0473" 
                              className="flex items-center gap-3 text-xs mt-3 font-mono text-gray-400 transition hover:text-[#C9A227]">
                              <Phone size={15} className="shrink-0 text-[#C9A227]" /> */}
                              {/* <Image src="/icons/phone.png" alt="" width={24} height={24} /> */}
                                {/* Give us a call
                        </a>
                        </div> */}
                          <ul className="mt-6 flex flex-wrap gap-4 text-xs font-mono font-bold uppercase">
                            {socials.map((s) => (
                                <li key={s.label}>
                                    <a href={s.href} className="hover:text-[#EDA519]">
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                    </div>
                </div>

                {/* Copyright */}
                <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-gray-300 sm:flex-row sm:items-center sm:justify-between">
                 <p className="font-serif text-xs">
                    &copy;2026 Tajplus Towing & Storage.
                    All rights reserved. 
                 </p>
                 <p className="text-[#f5860f] font-serif text-xs">
                    Designed by Tomgraphene technology&reg;.
                 </p>
                </div>
            </div>
        </div>
     </footer>
    );
}