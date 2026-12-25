"use client";
import Image from "next/image";
import { Manrope, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { useEffect, useState } from "react";

const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "800"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

export default function About(){
  

    const [animation, setAnimation] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const aboutSection = document.getElementById("about");
            if (aboutSection && aboutSection.getBoundingClientRect().top < window.innerHeight - 100){
                setAnimation(true);
            }
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    },[]);

    return (
        <section id="about" className="py-8 lg:py-20 border-white/10 bg-[#2b2b2b]">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <Image width={500} height={500} src="/images/truckL.JPG" alt="About Us" 
                      className="w-full h-auto shadow-lg object-cover"/>
                </div>

                <div >
                    {/* <h1 className="text-4xl font-serif text-[#f2f2f0] mb-4 font-extrabold leading-[0.95] tracking-tighter sm:text-8xl">
                        About <em className=" font-normal">us</em>
                    </h1> */}
        <section className="border border-[#6a6a6d] mb-4 px-3 py-6 sm:px-10 sm:py-10">
          <h1 className="text-5xl font-extrabold leading-none text-white tracking-tighter sm:text-7xl">
            Who we <em className={`${serif.className} font-normal`}>are.</em>
          </h1>
          <div className="mt-2 border-l border-[#6a6a6d] pl-4">
            <p className="max-w-md text-sm font-mono font-normal leading-snug lg:text-wrap text-gold">
              Fast, reliable recovery and secure storage, built on transparency.
            </p>
            <div className="flex flex-col lg:flex-row gap-3 mt-3">
            {/* <a
              href=""
              className="flex items-center justify-center gap-3 bg-[#f4f4f1] px-4 py-2 text-xl font-mono font-semibold text-[#111]"
            >
              email 
            </a> */}
            {/* <a
              href="tel: (437)-315-0473" 
              className="flex items-center justify-center gap-3 bg-gold px-4 py-2  text-xl font-mono font-semibold text-[#111]"
            >
              (437)-315-0473 
            </a> */}
            </div>
          </div>
        </section>
                      
                    {/* //<div className="border border-amber-200 rounded p-3"> */}
                    <p className=" text-sm lg:text-sm text-start font-serif font-medium text-white tracking-wider mb-4">
                         When you're stranded on the side of the road or need a trusted facility to hold your vehicle, Tajplus Tow delivers rapid response times,
                         damage-free transport, and 24/7 peace of mind.
                    </p> 

                     <p className=" text-sm lg:text-sm text-start font-serif font-medium text-white tracking-wider mb-4">
                         When you're stranded on the side of the road or need a trusted facility to hold your vehicle, Tajplus Tow delivers rapid response times,
                         damage-free transport, and 24/7 peace of mind.
                    </p>
                     <p className=" text-sm lg:text-sm text-start font-serif font-medium text-white tracking-wider mb-4">
                         When you're stranded on the side of the road or need a trusted facility to hold your vehicle, Tajplus Tow delivers rapid response times,
                         damage-free transport, and 24/7 peace of mind.
                    </p>
                    {/* </div> */}
                </div>
                
            </div>
        </section>
    );
}
