import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Bunting } from "@/components/Bunting";
import type { Photo } from "@/lib/photos";
import { whatsappLink } from "@/lib/site";

// Building blocks shared by the content pages (birthdays, camps, workshops…).

export function PageHeader({ eyebrow, title, intro, whatsappMessage }: {
  eyebrow?: string;
  title: string;
  intro: string;
  whatsappMessage?: string;
}) {
  return (
    <>
      <header className="mx-auto max-w-4xl px-4 pt-12 pb-10 text-center sm:pt-16">
        {eyebrow && <p className="text-brown-soft">{eyebrow}</p>}
        <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-xl text-brown-soft">{intro}</p>
        <CtaButtons whatsappMessage={whatsappMessage} className="mt-8 justify-center" />
      </header>
      <Bunting />
    </>
  );
}

export function CtaButtons({ whatsappMessage, className = "" }: { whatsappMessage?: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Link
        href="/contact"
        className="rounded-full bg-brown px-7 py-3 text-lg font-semibold text-paper hover:bg-brown/90"
      >
        לבדיקת זמינות
      </Link>
      <a
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border-2 border-brown px-7 py-3 text-lg font-semibold hover:bg-paper"
      >
        שאלה בוואטסאפ
      </a>
    </div>
  );
}

export function Section({ id, title, intro, tinted = false, children }: {
  id: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={tinted ? "bg-paper py-14" : "py-14"}>
      <div className="mx-auto max-w-5xl px-4">
        <h2 id={id} className="text-center font-display text-3xl">
          {title}
        </h2>
        {intro && <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-brown-soft">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

const accents = ["bg-flag-pink", "bg-flag-sky", "bg-flag-yellow", "bg-flag-mint", "bg-flag-teal"];

export function Cards({ items, columns = 3 }: {
  items: { title: string; text: string; href?: string }[];
  columns?: 2 | 3;
}) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => {
        const body = (
          <>
            <span className={`block h-2 w-14 rounded-full ${accents[i % accents.length]}`} aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl">{item.title}</h3>
            <p className="mt-2 text-brown-soft">{item.text}</p>
            {item.href && <span className="mt-3 inline-block font-semibold">לפרטים ←</span>}
          </>
        );
        const card = "block h-full rounded-3xl bg-paper p-6 shadow-sm ring-1 ring-brown/10";
        return (
          <li key={item.title}>
            {item.href ? (
              <Link href={item.href} className={`${card} transition hover:-translate-y-0.5 hover:shadow-md`}>
                {body}
              </Link>
            ) : (
              <div className={card}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className={`grid gap-5 sm:grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((step, i) => (
        <li key={step.title} className="rounded-3xl bg-cream p-6 text-center">
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-flag-yellow font-display text-xl">
            {i + 1}
          </span>
          <h3 className="mt-3 font-display text-xl">{step.title}</h3>
          <p className="mt-1 text-brown-soft">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 rounded-2xl bg-paper p-4 ring-1 ring-brown/10">
          <span className="font-bold text-flag-teal" aria-hidden="true">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item) => (
        <details key={item.q} className="group rounded-2xl bg-paper p-5 ring-1 ring-brown/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {item.q}
            <span className="text-2xl leading-none transition group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-brown-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBanner({ title, text, whatsappMessage }: { title: string; text: string; whatsappMessage?: string }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14">
      <div className="rounded-3xl bg-flag-mint/30 p-8 text-center ring-1 ring-brown/10 sm:p-10">
        <h2 className="font-display text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-brown-soft">{text}</p>
        <CtaButtons whatsappMessage={whatsappMessage} className="mt-6 justify-center" />
      </div>
    </section>
  );
}

// A row of photos cropped to the same shape.
export function PhotoGrid({ items }: { items: Photo[] }) {
  return (
    <ul className={`grid gap-5 ${items.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
      {items.map((photo) => (
        <li key={photo.src.src} className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-paper ring-1 ring-brown/10">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 33vw, 100vw"
            className="object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

// Stand-in for photos we don't have yet.
export function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border-2 border-dashed border-brown/20 bg-paper p-6 text-center text-brown-soft">
      <span>📷 {label}</span>
    </div>
  );
}
