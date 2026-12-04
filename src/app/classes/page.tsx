import type { Metadata } from "next";
import { Checklist, CtaBanner, PageHeader, Section } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "חוגים",
  description: "חוג מיניאטורות שבועי לילדים בסטודיו בצפון תל אביב.",
};

const whatsappMessage = "היי תמי, אשמח לפרטים על חוג המיניאטורות 🔍";

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        eyebrow="חוגים"
        title="חוג מיניאטורות שבועי"
        intro="מפגש קבוע בכל שבוע, שבו הילדים לומדים טכניקות, בונים פרויקטים גדולים לאורך זמן ומתקדמים מפעם לפעם."
        whatsappMessage={whatsappMessage}
      />

      <Section id="learn" title="מה לומדים בחוג?">
        <Checklist
          items={[
            "עבודה עם חומרים וכלים של מיניאטורות",
            "תכנון ובנייה של פרויקט שלם",
            "סבלנות, דיוק ותשומת לב לפרטים",
            "המון יצירתיות ודמיון",
          ]}
        />
      </Section>

      <Section id="details" title="פרטים על החוג" tinted>
        <div className="mx-auto max-w-2xl rounded-3xl bg-cream p-8 text-center">
          <p className="text-xl">ימים, שעות וקבוצות גיל – בשיחה.</p>
          <p className="mt-2 text-brown-soft">השאירו פרטים (בחרו &quot;חוג&quot;) ואספר לכם על הקבוצות שנפתחות.</p>
        </div>
      </Section>

      <CtaBanner
        title="רוצים להצטרף לחוג?"
        text="השאירו פרטים ואחזור אליכם עם כל המידע."
        whatsappMessage={whatsappMessage}
      />
    </>
  );
}
