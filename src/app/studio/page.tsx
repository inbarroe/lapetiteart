import type { Metadata } from "next";
import { Checklist, CtaBanner, PageHeader, PhotoPlaceholder, Section } from "@/components/PageParts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "הסטודיו",
  description: `הסטודיו של לה פטיט ארט ב${site.studioArea}: ימי הולדת, סדנאות, קייטנות וחוגים בעולם של מיניאטורות.`,
};

export default function StudioPage() {
  return (
    <>
      <PageHeader
        eyebrow={site.studioArea}
        title="הסטודיו"
        intro="המקום שבו העולמות הקטנים נולדים. בסטודיו מתקיימים ימי הולדת, סדנאות, קייטנות וחוגים – מוקפים במיניאטורות, בחומרים ובהשראה."
      />

      <Section id="photos" title="הצצה לסטודיו">
        <div className="grid gap-5 sm:grid-cols-3">
          <PhotoPlaceholder label="פינת העבודה" />
          <PhotoPlaceholder label="המיניאטורות על המדפים" />
          <PhotoPlaceholder label="שולחן מוכן לאירוע" />
        </div>
      </Section>

      <Section id="happens" title="מה קורה בסטודיו?" tinted>
        <Checklist
          items={["ימי הולדת", "סדנאות למשפחות ולקבוצות", "קייטנות בחופשות", "חוג שבועי לילדים"]}
        />
      </Section>

      <Section id="arrive" title="איך מגיעים?">
        <div className="mx-auto max-w-2xl rounded-3xl bg-paper p-8 text-center ring-1 ring-brown/10">
          <p className="text-xl">הסטודיו נמצא ב{site.studioArea}.</p>
          <p className="mt-2 text-brown-soft">הכתובת המדויקת והוראות הגעה נשלחות בתיאום, אחרי סגירת המועד.</p>
        </div>
      </Section>

      <CtaBanner title="רוצים לחגוג בסטודיו?" text="השאירו פרטים ואחזור אליכם לתאם." />
    </>
  );
}
