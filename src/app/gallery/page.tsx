import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner, PageHeader } from "@/components/PageParts";
import { galleryPhotos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "גלריה",
  description: "עולמות קטנטנים שתמי בנתה, ויצירות של ילדים מימי הולדת, סדנאות וקייטנות.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="גלריה"
        intro="בתים, חנויות, מטבחים וגינות בגודל של כף יד – עבודות שלי ויצירות של ילדים מההפעלות."
        whatsappMessage="היי תמי, ראיתי את הגלריה באתר ורציתי לשאול…"
      />

      <section aria-label="תמונות" className="mx-auto max-w-6xl px-4 py-12">
        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryPhotos.map((photo) => (
            <li key={photo.src.src} className="mb-5 break-inside-avoid overflow-hidden rounded-3xl ring-1 ring-brown/10">
              <Image
                src={photo.src}
                alt={photo.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner
        title="רוצים ליצור עולם קטן משלכם?"
        text="ספרו לי על האירוע, ונבחר יחד פרויקט שמתאים לגיל ולנושא."
      />
    </>
  );
}
