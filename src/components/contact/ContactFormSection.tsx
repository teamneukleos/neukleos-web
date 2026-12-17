"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

const emails = [
  { label: "New business", address: "we@neukleos.com", href: "mailto:we@neukleos.com" },
  { label: "Woosh support", address: "help@woosh.app", href: "mailto:help@woosh.app" },
  { label: "Job applications", address: "we@neukleos.com", href: "mailto:we@neukleos.com" },
];

const offices = [
  { name: "Lagos", lines: ["2 Reverend Ogunbiyi Street", "Ikeja GRA, Lagos, Nigeria", "+234 807 429 2521"], phone: "+2348074292521" },
  { name: "London", lines: ["86–90 Paul Street", "London EC2A 4NE", "+44 (0)20 3519 0940"], phone: "+442035190940" },
];

const interests = [
  "Faster operations with AI",
  "Marketing that sells more",
  "Knowing what drives sales",
  "Creative and content, made with AI",
  "Woosh for my brand",
];

const fieldClass = "h-12 w-full rounded-lg border border-[#2A2A30] bg-black px-4 text-[15px] leading-[18px] text-[#F5F5F7] outline-none placeholder:text-[#6E6F77] focus:border-[#6E6F77]";
const labelClass = "text-[14px] leading-[18px] text-[#9A9BA3]";

export default function ContactFormSection() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([interests[0]]);
  const [budget, setBudget] = useState("Not sure yet");
  const [status, setStatus] = useState("");

  function toggleInterest(interest: string) {
    setSelectedInterests((current) => current.includes(interest)
      ? current.filter((item) => item !== interest)
      : [...current, interest]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("Thanks — your enquiry is ready. A partner will reply within one working day.");
    form.reset();
    setSelectedInterests([]);
    setBudget("Not sure yet");
  }

  return (
    <section id="contact-form" className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-[544px_560px] lg:gap-24 lg:px-0 lg:py-[120px]">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-7">
          <h2 className="text-[42px] leading-[1.08] tracking-[-0.03em] text-[#F5F5F7] sm:text-[50px] lg:text-[56px] lg:leading-[60px]">Write to us directly</h2>
          <p className="max-w-[480px] text-[17px] leading-[26px] text-white/80 sm:text-[19px] sm:leading-[29px]">Every message is read by a partner. Business enquiries get a reply within one working day, from a person.</p>
        </div>
        <div className="divide-y divide-[#1C1C21] border-y border-[#1C1C21]">
          {emails.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-4 py-[22px]">
              <p className="text-[15px] leading-[22px] text-[#9A9BA3]">{item.label}</p>
              <a href={item.href} className="text-[16px] leading-[22px] text-[#F5F5F7] transition hover:text-neutral-300">{item.address}</a>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12">
          {offices.map((office) => (
            <div key={office.name} className="flex flex-col gap-2">
              <h3 className="text-[20px] leading-[26px] text-[#F5F5F7]">{office.name}</h3>
              <address className="not-italic text-[15px] leading-[23px] text-[#9A9BA3]">
                {office.lines[0]}<br />{office.lines[1]}<br /><a href={`tel:${office.phone}`} className="transition hover:text-white">{office.lines[2]}</a>
              </address>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-3xl border border-[#1C1C21] bg-[linear-gradient(180deg,#0B0B0E_0%,#070708_100%)] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2"><span className={labelClass}>Your name</span><input name="name" autoComplete="name" className={fieldClass} required /></label>
          <label className="flex flex-col gap-2"><span className={labelClass}>Work email <span className="text-[#6E6F77]">(business address)</span></span><input name="email" type="email" autoComplete="email" className={fieldClass} required /></label>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2"><span className={labelClass}>Company</span><input name="company" autoComplete="organization" className={fieldClass} /></label>
          <label className="flex flex-col gap-2"><span className={labelClass}>Budget</span><select name="budget" value={budget} onChange={(event) => setBudget(event.target.value)} className={`${fieldClass} appearance-none`}><option value="Not sure yet">₦ NGN · Not sure yet</option><option value="₦10m–₦25m">₦10m–₦25m</option></select></label>
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClass} htmlFor="contact-phone">Phone or WhatsApp</label>
          <div className="flex gap-2">
            <label className="relative flex h-12 w-28 shrink-0 items-center rounded-lg border border-[#2A2A30] bg-black px-3.5">
              <span className="sr-only">Country code</span>
              <select name="countryCode" aria-label="Country code" className="w-full appearance-none bg-transparent pr-4 text-[15px] leading-[18px] text-[#F5F5F7] outline-none"><option value="+234">NG +234</option></select>
              <svg aria-hidden="true" className="pointer-events-none absolute right-3 h-2 w-3" viewBox="0 0 12 8" fill="none"><path d="m1 1.5 5 5 5-5" stroke="#9A9BA3" strokeWidth="1.5" /></svg>
            </label>
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="803 000 0000" className={fieldClass} />
          </div>
        </div>
        <fieldset className="flex flex-col gap-3">
          <legend className={labelClass}>What do you want to change?</legend>
          <div className="overflow-hidden rounded-3xl border border-[#2A2A30]">
            {interests.map((interest, index) => {
              const checked = selectedInterests.includes(interest);
              return (
                <label key={interest} className={`flex cursor-pointer items-center gap-3.5 border-b border-[#1C1C21] px-4 py-3.5 last:border-b-0 ${checked ? "bg-[#121216]" : "transition-colors hover:bg-white/[0.03]"}`}>
                  <input type="checkbox" name="interests" value={interest} checked={checked} onChange={() => toggleInterest(interest)} className="h-4 w-4 shrink-0 appearance-none rounded border border-[#3A3A42] bg-transparent checked:border-[#F5F5F7] checked:bg-[#F5F5F7] checked:[background-image:linear-gradient(45deg,transparent_44%,#000_44%,#000_56%,transparent_56%),linear-gradient(-45deg,transparent_42%,#000_42%,#000_54%,transparent_54%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" />
                  <span className={`text-[15px] leading-5 ${checked ? "text-[#F5F5F7]" : "text-[#C8C9CF]"}`}>{interest}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <label className="flex flex-col gap-2"><span className={labelClass}>What’s slowing you down?</span><textarea name="message" rows={4} className="h-[120px] w-full resize-y rounded-lg border border-[#2A2A30] bg-black px-4 py-3 text-[15px] leading-6 text-[#F5F5F7] outline-none focus:border-[#6E6F77]" /></label>
        <button type="submit" className="w-full rounded-lg bg-[#F5F5F7] px-[22px] py-[15px] text-center text-[16px] font-medium leading-5 text-black transition hover:bg-white">Send to a partner</button>
        <p className="text-center text-[13px] leading-[19px] text-[#6E6F77]">We use your details only to reply to this enquiry. See our <Link href="/privacy" className="text-[#F5F5F7] underline underline-offset-2">Privacy Policy</Link>.</p>
        {status && <p role="status" aria-live="polite" className="text-center text-[14px] leading-5 text-[#F5F5F7]">{status}</p>}
      </form>
    </section>
  );
}
