"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Service Areas", href: "#service-area" },
    { name: "Contact", href: "#contact" },
];

const serviceTypes = ["Towing", "Roadside assistance", "vehicle storage", "Other" ];

const fieldClass = "w-full border border-white/20 bg-black px-3 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-gold focus-outline-none focus:ring-1 focus:ring-gold";

function QuoteModal({onClose} : {onClose: () => void}){
    const [submitted , setSubmitted] = useState(false);
    const firstFieldRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        firstFieldRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        //TODO: send 'data' to api route, email service or whatsapp link
        console.log("Quote request:", data);
        setSubmitted(true);
    };

    return (
        <div 
            className="fixed inset-0 z-[50] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div role="dialog" aria-modal="true" aria-label="tow-modal-title"
                 className="max-h-[92vh] w-full max-w-lg overflow-y-auto border-t-4 border-gold bg-black text-white shadow-2xl sm:border">
                    <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6">
                        <div>
                            <h2 id="tow-modal-title" className="font-serif text-2xl font-bold">
                                Request a quote
                            </h2>
                            <p className="mt-1 text-sm text-gray-400">
                                Tell us where you are and what we&apos;re towing. We&apos;ll call you back to confirm.
                            </p>
                        </div>
                        <button onClick={onClose} aria-label="Close"
                                className="rounded-md border border-white/20 p-1.5 text-gray-300 transition hover:text-gold">
                                    <X size={20}/>
                        </button>
                    </div>

                    {submitted ? (
                        <div className="px-6 pb-8 pt-4">
                            <p className="font-serif text-lg font-bold text-gold">Request sent</p>
                            <p className="mt-2 text-sm text-gray-300">
                                We&apos;ve got your details and will call you shortly. If it&apos;surgent, call us directly.
                            </p>
                            <button onClick={onClose} className="mt-6 bg-gold px-5 py-3 font-mono text-sm font-bold text-black transition hover:bg-white">
                                Close
                            </button>
                        </div>
                    ):(
                        <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-6 pt-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="quote-name" className="mb-1 blocktext-sm text-gray-300">
                                        Full name
                                    </label>
                                    <input 
                                        ref={firstFieldRef}
                                        id="quote-name"
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        className={fieldClass}        
                                    />
                                </div>
                                <div>
                                    <label htmlFor="quote-phone" className="mb-1 block text-sm text-gray-300">
                                        Phone number
                                    </label>
                                    <input  id="tow-phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            autoComplete="tel"
                                            className={fieldClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="quote-email" className="mb-1 block text-sm text-gray-300">
                                        Email
                                    </label>
                                    <input  id="quote-email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            className={fieldClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="quote-service" className="mb-1 block text-sm text-gray-300">
                                        Service needed
                                    </label>
                                    <select id="quote-service"
                                            name="service"
                                            required
                                            defaultValue=""
                                            className={fieldClass}
                                    >
                                        <option value="" disabled>
                                            Select a service
                                        </option>
                                        {serviceTypes.map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="quote-location" className="mb-1 block text-sm text-gray-300">
                                        Pickup location
                                    </label>
                                    <input  id="quote-location"
                                            name="location"
                                            type="text"
                                            required
                                            placeholder="Street address or nearest landmark"
                                            className={fieldClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="quote-details" className="mb-1 block text-sm text-gray-300">
                                        Vehicle or job details
                                    </label>
                                    <textarea  id="quote-details"
                                            name="details"
                                            rows={3}
                                            required
                                            placeholder="Make and model, drop-off location, anything we should know about"
                                            className={fieldClass}
                                    />
                                </div>

                                <button type="submit" className="flex w-full items-center justify-center gap-2 bg-gold px-5 py-3 font-mono text-sm font-bold text-black transition hover:bg-white">
                                    Send quote request
                                    <ArrowUpRight size={17}/>
                                </button>

                            </div>
                        </form>
                    )}
                 </div>
        </div>
    );
}
export default function Navbar() {
    const [isOpen, setIsOpen ] = useState(false);
    const [isQuoteOpen, setIsQuoteOpen] = useState(false);

    const openQuoteModal = () => {
        setIsOpen(false);
        setIsQuoteOpen(true);
    };

    return (
        <>
        <header className="sticky top-0 z-50 bg-black text-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-8 lg:px-6">
                <Image src="/images/logoW.PNG" alt="Logo" 
                            className="brightness-100 contrast-150 saturate-150 opacity-100 
                            w-40 h-20 object-cover object-center" width={100} height={40} priority 
                />

                    {/* Desktop navigation */}
                <div className="hidden items-center gap-8 lg:flex font-serif">
                    {navigation.map((item) => (
                        <Link 
                           key={item.name}
                           href={item.href}
                           className="text-md font-bold text-gray-300 transition hover:text-gold">
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden lg:block">
                    <button onClick={openQuoteModal} 
                          className="flex items-center gap-2 bg-gold px-5 py-3 text-sm font-bold font-mono text-black transition hover:bg-white">
                          Request a Quote
                          <ArrowUpRight size={17} />
                    </button>
                </div>

                {/* Mobile menu button */}
                <button onClick={() => setIsOpen(!isOpen)} 
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    className="rounded-md border border-white/20 p-2 lg:hidden">
                        {isOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </nav>

            {/* Mobile navigation */}
            {isOpen && (
                <div className="absolute left-0 top-full w-full border-t border-white/10 bg-black px-5 pb-6 pt-4 shadow-xl lg:hidden">
                    <div className="flex flex-col gap-2 px-3 py-1 mb-2">
                        {navigation.map((item) => (
                            <Link 
                               key={item.name}
                               href={item.href}
                               onClick={() => setIsOpen(false)}
                               className="rounded-md px-3 py-2 text-xs font-medium text-gray-200 hover:bg-white/5 hover:text-gold">
                                {item.name}
                            </Link>
                        ))}

                        <button 
                          onClick={openQuoteModal}
                          className="mt-3 flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-1 font-bold text-black">
                            Request a Quote
                            <ArrowUpRight size={17}/>
                          </button>
                    </div>
                </div>
            )}
        </header>
          {isQuoteOpen && <QuoteModal onClose={ () => setIsQuoteOpen(false)} />}
        </>
    );
}