import type { Metadata } from "next";
import Image from "next/image";
import { Cards, CtaBanner, Section } from "@/components/PageParts";
import { photos } from "@/lib/photos";
import { Bunting } from "@/components/Bunting";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "על תמי",
  description: "תמי רואה – אומנית מיניאטורות ומורה ליצירה לילדים, מאחורי לה פטיט ארט.",
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 pt-12 pb-12 sm:pt-16 md:grid-cols-2">
        <div>
          <p className="text-brown-soft">{site.tagline}</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">נעים מאוד, אני תמי</h1>
          <div className="mt-5 space-y-4 text-xl text-brown-soft">
            <p>
              אני אומנית מיניאטורות ומורה ליצירה. כבר שנים שאני בונה עולמות קטנטנים – בתים, חנויות, מטבחים וחדרים –
              שבהם כל פרט זעיר מספר סיפור.
            </p>
            <p>
              ב{site.name} אני מביאה את הקסם הזה לילדים: בימי הולדת, בקייטנות, בסדנאות ובחוגים. אני מאמינה
              שכשמקטינים את העולם, הדמיון של הילדים גדל – ושאין דבר מרגש יותר מילד שמחזיק ביד משהו שבנה בעצמו.
            </p>
          </div>
        </div>
        {/* TODO: swap for a photo of Tami once we have one. */}
        <Image
          src={photos.artRoom.src}
          alt={photos.artRoom.alt}
          placeholder="blur"
          sizes="(min-width: 768px) 480px, 100vw"
          className="h-auto w-full rounded-3xl ring-1 ring-brown/10"
        />
      </section>

      <Bunting />

      <Section id="values" title="מה חשוב לי">
        <Cards
          items={[
            {
              title: "כל ילד יוצר בעצמו",
              text: "אני מדריכה ועוזרת, אבל היצירה שייכת לילד – עם הבחירות והדמיון שלו.",
            },
            {
              title: "סבלנות ותשומת לב",
              text: "עבודה עם פרטים קטנים מלמדת סבלנות, דיוק וריכוז – בדרך הכי כיפית שיש.",
            },
            {
              title: "מזכרת שנשארת",
              text: "כל משתתף יוצא עם יצירה מוכנה, שנשארת על המדף הרבה אחרי המפגש.",
            },
          ]}
        />
      </Section>

      <CtaBanner
        title="בואו ניצור יחד"
        text="יום הולדת, קייטנה, סדנה או חוג – השאירו פרטים ואחזור אליכם."
      />
    </>
  );
}
