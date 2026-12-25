import { ReactNode } from "react";

export default function HookPull({children} : { children : ReactNode}) {
    return (
        <div className="relative z-10 -mt-10">
            <img 
               src="/images/hook.png" alt=""
               aria-hidden="true"
               className="pointer-events-none absolute left-1/2 top-0 z-20 w-20 -translate-x-1/2 -translate-y-[calc(100%-3.5rem)] md:w-28" />

               <div className="bg-white pt-12 [clip-path:polygon(0_3rem,50%_0,100%_3rem,100%_100%,0_100%)]">
                {children}
               </div>
        </div>
    )
}