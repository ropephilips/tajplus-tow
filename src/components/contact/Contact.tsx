"use client";

import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Manrope, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Image from "next/image";

const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "800"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

/* ---------- content ---------- */

interface Choice { id: string; label: string; sub: string; phrase: string }

const STUDIO_EMAIL = "contact@tajplustow.com";
const POSTCARD_NO = "2041";

// const NEEDS: Choice[] = [
//   { id: "website", label: "A website", sub: "From 4 wk", phrase: "a website" },
//   { id: "store", label: "A store", sub: "From 8 wk", phrase: "a store" },
//   { id: "brand", label: "A brand", sub: "From 4 wk", phrase: "a brand" },
// ];
// const TIMELINES: Choice[] = [
//   { id: "asap", label: "ASAP", sub: "Next slot: Nov", phrase: "ASAP" },
//   { id: "quarter", label: "This quarter", sub: "By Dec 31", phrase: "this quarter" },
//   { id: "next-year", label: "Next year", sub: "2027", phrase: "next year" },
// ];
// const BUDGETS: Choice[] = [
//   { id: "launch", label: "$6–10k", sub: "Launch", phrase: "$6–10k" },
//   { id: "studio", label: "$10–25k", sub: "Studio", phrase: "$10–25k" },
//   { id: "partner", label: "$25k+", sub: "Partner", phrase: "$25k+" },
// ];

export interface Brief {
  name: string;
  company: string;
  phone: number;
  email: string;
  note: string;
//   need: string;
//   liveBy: string;
//   budget: string;
  
}

/* ---------- small helpers ---------- */

const CREAM = "#f5f5f1";
const INK = "#111111";
const labelDark = `${mono.className} text-[12px] uppercase tracking-[0.22em] text-[#6f6f6a]`;
const labelLight = `${mono.className} text-[12px] uppercase tracking-[0.2em] text-[#77777b]`;
const EMAIL_RE = /^\S+@\S+\.\S+$/;

function useSettled() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return settled;
}

/** Cream airmail postcard with a striped border and two sheets stacked behind it. */
function Postcard({ tilt, delay = 0, children }: { tilt: number; delay?: number; children: ReactNode }) {
  const settled = useSettled();
  return (
    <div
      className="relative motion-reduce:!transition-none"
      style={{
        transform: settled ? `rotate(${tilt}deg)` : "rotate(0deg) translateY(28px)",
        opacity: settled ? 1 : 0,
        transition: `transform 800ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, opacity 600ms ease ${delay}ms`,
      }}
    >
      <div aria-hidden className="absolute inset-0 bg-[#cdcdc6]" style={{ transform: "translate(14px,8px) rotate(1.6deg)" }} />
      <div aria-hidden className="absolute inset-0 bg-[#dcdcd5]" style={{ transform: "translate(-8px,14px) rotate(-1.2deg)" }} />
      <div
        className="relative p-3 shadow-[0_22px_44px_rgba(0,0,0,0.38)]"
        style={{ backgroundImage: `repeating-linear-gradient(145deg, ${INK} 0 12px, ${CREAM} 12px 28px)` }}
      >
        <div
          className="relative px-6 py-8 sm:px-8"
          style={{
            backgroundColor: CREAM,
            backgroundImage: "radial-gradient(rgba(0,0,0,0.07) 1px, transparent 1.3px)",
            backgroundSize: "14px 14px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <label htmlFor={id} className={labelDark}>{label}</label>
      {children}
    </div>
  );
}

const lineInput = `${sans.className} mt-2 w-full border-0 border-b border-[#9b9b96] bg-transparent pb-2 text-[1.2rem] font-semibold tracking-tight text-[#111] outline-none transition-colors placeholder:text-[#8f8f8a] focus:border-[#111]`;

function ChoiceGroup({
  legend, name, options, value, onChange, divider = true,
}: {
  legend: string; name: string; options: Choice[]; value: string; onChange: (id: string) => void; divider?: boolean;
}) {
  return (
    <fieldset className={`mt-8 pt-6 ${divider ? "border-t border-[#d2d2cc]" : ""}`}>
      <legend className={`${labelDark} float-left w-full`}>{legend}</legend>
      <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6" style={{ clear: "both" }}>
        {options.map((o) => (
          <label key={o.id} className="block cursor-pointer">
            <input
              type="radio" name={name} value={o.id} checked={value === o.id}
              onChange={() => onChange(o.id)} className="peer sr-only"
            />
            <span
              className={`${sans.className} block w-fit border-b-[3px] border-transparent pb-1 text-[1.6rem] font-semibold leading-none tracking-tight text-[#111] transition-colors peer-checked:border-[#111] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#111]`}
            >
              {o.label}
            </span>
            <span className={`${mono.className} mt-2 block text-[11px] uppercase tracking-[0.18em] text-[#7b7b76] transition-colors peer-checked:text-[#111]`}>
              {o.sub}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const HOLE = "radial-gradient(circle, #f5f5f1 3.6px, transparent 4px)";

function Stamp({ budget, sent }: { budget: Choice | undefined; sent: boolean }) {
  return (
    <div className="relative h-[176px] w-[142px] shrink-0 bg-[#c3c3bd] p-[10px] sm:h-[196px] sm:w-[158px]">
      <span aria-hidden className="absolute inset-x-0 -top-[5px] h-[10px]" style={{ backgroundImage: HOLE, backgroundSize: "12px 10px", backgroundPosition: "center" }} />
      <span aria-hidden className="absolute inset-x-0 -bottom-[5px] h-[10px]" style={{ backgroundImage: HOLE, backgroundSize: "12px 10px", backgroundPosition: "center" }} />
      <span aria-hidden className="absolute inset-y-0 -left-[5px] w-[10px]" style={{ backgroundImage: HOLE, backgroundSize: "10px 12px", backgroundPosition: "center" }} />
      <span aria-hidden className="absolute inset-y-0 -right-[5px] w-[10px]" style={{ backgroundImage: HOLE, backgroundSize: "10px 12px", backgroundPosition: "center" }} />

      <div
        className="flex h-full w-full flex-col justify-between p-3"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #d9d9d4 0 3px, #d0d0cb 3px 4px)" }}
      >
        <Image src="/images/logo.PNG" alt="Logo" 
                className="brightness-100 contrast-150 saturate-150 opacity-100 
                w-200 h-200 object-cover object-center" width={200} height={200} priority 
        />
        <p className={`${mono.className} flex items-start gap-1.5 text-[10px] leading-snug tracking-[0.12em] text-[#8e8e89]`} aria-live="polite">
          <span aria-hidden className="mt-[3px] block h-[2px] w-5 shrink-0 bg-[#8e8e89]" />
            <span>always where to<br />serve</span>
        </p>
      </div>

      {sent && (
        <span
          aria-hidden
          className={`${mono.className} absolute -bottom-6 -left-14 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#111]/70 text-center text-[9px] uppercase leading-tight tracking-[0.18em] text-[#111]/70`}
          style={{ transform: "rotate(-14deg)" }}
        >
          NYC<br />Sent
        </span>
      )}
    </div>
  );
}

function Slot({ value }: { value: string }) {
  return value ? (
    <span className="underline decoration-[#77777b] decoration-1 underline-offset-[7px]">{value}</span>
  ) : (
    <span className="text-[#77777b]">...</span>
  );
}

/* ---------- page ---------- */

export default function Contact({
  onSubmit,
}: {
  /** Called with the finished brief. Without it, the page opens a pre-filled email instead. */
  onSubmit?: (brief: Brief) => void | Promise<void>;
}) {
  const uid = useId();
  const [name, setName] = useState("");
//const [company, setCompany] = useState("");
//   const [needId, setNeedId] = useState("");
//   const [liveId, setLiveId] = useState("");
//   const [budgetId, setBudgetId] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

//   const need = NEEDS.find((o) => o.id === needId);
//   const live = TIMELINES.find((o) => o.id === liveId);
//   const budget = BUDGETS.find((o) => o.id === budgetId);
  const emailOk = EMAIL_RE.test(email.trim());

 const remaining = [name.trim(), phone.trim(), note,  emailOk ? email : ""].filter((x) => !x).length;

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     if (remaining > 0 || status === "sending" || status === "sent" || !need || !live || !budget) return;

//     const brief: Brief = {
//       name: name.trim(), company: company.trim(), need: need.phrase, liveBy: live.phrase,
//       budget: budget.phrase, email: email.trim(), note: note.trim(),
//     };
//     setStatus("sending");
//     try {
//       if (onSubmit) {
//         await onSubmit(brief);
//       } else {
//         const body =
//           `Hi Tajplus,\n\nI'm ${brief.name} from ${brief.company}. We need ${brief.need}, live by ${brief.liveBy}, around ${brief.budget}.\n\n` +
//           (brief.note ? `P.S. ${brief.note}\n\n` : "") +
//           `Reply to: ${brief.email}`;
//         window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`Postcard No. ${POSTCARD_NO} · ${brief.company}`)}&body=${encodeURIComponent(body)}`;
//       }
//       setStatus("sent");
//     } catch {
//       setStatus("error");
//     }
//   }

  return (
    
    <main id="contact" className={`${sans.className} min-h-screen overflow-x-clip bg-[#37373a] text-[#f4f4f1] antialiased`}>
      <form noValidate className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
        {/* intro */}
        <section className="border border-[#6a6a6d] px-3 py-6 sm:px-10 sm:py-12">
          <h1 className="text-5xl font-extrabold leading-none tracking-tighter sm:text-7xl">
            Let’s <em className={`${serif.className} font-normal`}>talk.</em>
          </h1>
          <div className="mt-8 border-l border-[#6a6a6d] pl-5">
            <p className="max-w-md text-lg font-serif font-normal leading-snug lg:text-nowrap text-gray-300">
              How may we serve you?
            </p>
            <div className="flex flex-col lg:flex-row gap-3 mt-3">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="flex items-center justify-center gap-3 bg-[#f4f4f1] px-4 py-2 text-xl font-mono font-semibold text-[#111]"
            >
              {STUDIO_EMAIL} 
            </a>
            <a
              href="tel: (437)-315-0473" 
              className="flex items-center justify-center gap-3 bg-gold px-4 py-2  text-xl font-mono font-semibold text-[#111]"
            >
              (437)-315-0473 
            </a>
            </div>
          </div>
        </section>

        {/* postcards */}
        <div className="mt-20 grid gap-20 lg:grid-cols-2 lg:gap-16">
          {/* front: the message */}
          <Postcard tilt={-1.1}>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h2 className={`${serif.className} text-[4rem] italic leading-none tracking-tight text-[#111]`}>Hi Tajplus,</h2>
            </div>

            <Field id={`${uid}-name`} label="My name">
              <input
                id={`${uid}-name`} name="name" autoComplete="name" value={name}
                onChange={(e) => setName(e.target.value)} placeholder="Ana Reyes" className={lineInput}
              />
            </Field>
            <Field id={`${uid}-email`} label="My email">
              <input
                id={`${uid}-email`} name="email" autoComplete="organization" value={email}
                onChange={(e) => setEmail(e.target.value)} placeholder="ana@reyes.email" className={lineInput}
              />
            </Field>
            <Field id={`${uid}-company`} label="My Number">
              <input
                id={`${uid}-phone`} name="phone" autoComplete="organization" value={phone}
                onChange={(e) => setPhone(e.target.value)} placeholder="(231)-567-7890" className={lineInput}
              />
            </Field>

            <div className="mt-8 border-t border-[#d2d2cc] pt-6">
              <div className="flex items-baseline justify-between">
                <label htmlFor={`${uid}-note`} className={labelDark}>P.S. · Your message</label>
                <span className={`${mono.className} text-[12px] tracking-[0.2em] text-[#6f6f6a]`}>{note.length} / 400</span>
              </div>
              <textarea
                id={`${uid}-note`} name="note" rows={3} maxLength={400} value={note}
                onChange={(e) => setNote(e.target.value)} placeholder="I would like to enquire..."
                className={`${serif.className} mt-2 block w-full resize-none border-0 bg-transparent p-0 text-[1.65rem] italic text-[#111] outline-none placeholder:text-[#8f8f8a]`}
                style={{
                  lineHeight: "2.6rem",
                  backgroundImage: "repeating-linear-gradient(transparent 0 calc(2.6rem - 1px), #bdbdb7 calc(2.6rem - 1px) 2.6rem)",
                  backgroundAttachment: "local",
                }}
              />
            </div>

            <p className={`${mono.className} mt-12 text-sm uppercase tracking-[0.55em] text-[#111]`}>Send Card · Below</p>
          </Postcard>

          {/* back: the address */}
          <Postcard tilt={0.9} delay={120}>
            <Image src="/images/logo.PNG" alt="Logo" 
                className="brightness-100 contrast-150 saturate-150 opacity-100 
                w-200 h-200 object-cover object-center" width={200} height={200} priority 
            />
            {/* <div className="flex justify-end">
              <Stamp budget={budget} sent={status === "sent"} />
            </div> */}

            <div className="mt-10">
              <p className={labelDark}>To</p>
              <p className="mt-3 border-b border-[#111] pb-3 text-[1.65rem] font-semibold tracking-tight text-[#111]">Tajplus Tow & Storage</p>
              <p className="border-b border-[#111] py-3 text-[1.3rem] font-normal tracking-tight text-[#111]">CVOR Number: 219-664-197</p>
              <p className="border-b border-[#111] py-3 text-[1.3rem] font-normal tracking-tight text-[#111]">Tel: (647)-608-5388</p>
              <p className="border-b border-[#111] py-3 text-[1.3rem] font-normal tracking-tight text-[#111]">7938 county Rd 91</p>
              <div className="flex items-end justify-between gap-3 border-b border-[#111] py-3">
                <p className="text-[1.30rem] font-normal tracking-tight text-[#111]">RR101 Stayner ON L0M 150</p>
                <div className="flex gap-1" aria-label="ZIP 7938">
                  {"7938".split("").map((d, i) => (
                    <span key={i} className={`${mono.className} flex h-10 w-8 items-center justify-center border border-[#111] text-lg text-[#111]`}>{d}</span>
                  ))}
                </div>
              </div>
            </div>

            <Field id={`${uid}-email`} label="From · Your email">
              <input
                id={`${uid}-email`} name="email" type="email" autoComplete="email" value={email}
                onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={lineInput}
              />
            </Field>
          </Postcard>
        </div>

        {/* brief so far */}
        <section className="mt-10 border-t border-[#6a6a6d] pt-7" aria-live="polite">
          <p className={labelLight}>
            {remaining > 0
              ? `Your form input needed so far · ${remaining} to go · takes about 30 seconds`
              : "Your brief, complete · ready to send"}
          </p>
          {/* <p className={`${serif.className} mt-4 text-[2.5rem] italic leading-[1.12] tracking-tight sm:text-[3.2rem]`}>
            I’m <Slot value={name.trim()} /> from <Slot value={company.trim()} />. We need <Slot value={need?.phrase ?? ""} />,
            live by <Slot value={live?.phrase ?? ""} />, around <Slot value={budget?.phrase ?? ""} />.
          </p> */}

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="submit"
            //   disabled={remaining > 0 || status === "sending" || status === "sent"}
              className="bg-gold px-9 py-5 text-xl font-semibold text-[#111] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4f4f1] disabled:cursor-not-allowed disabled:opacity-90"
            >
              {status === "sending" ? "Sending…" : status === "sent" ? "Message sent ✓" : "Send Message →"}
            </button>
            {status === "sent" && <p className="text-lg text-[#8a8a8d]">Thanks — we reply within one working day.</p>}
            {status === "error" && (
              <p role="alert" className="text-lg text-[#e8a49c]">
                That didn’t go through. Try again, or email {STUDIO_EMAIL}.
              </p>
            )}
          </div>
        </section>
      </form>
    </main>
  );
}
