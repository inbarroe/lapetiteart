import type { Metadata } from "next";
import { Cards, Checklist, CtaBanner, Faq, PageHeader, PhotoPlaceholder, Section, Steps } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "קייטנות",
  description:
    "קייטנות מיניאטורות בחופשות: קייטנות פתוחות לכולם בסטודיו בצפון תל אביב ובמקומות נוספים בארץ, או קייטנה פרטית לקבוצה שלכם.",
};

const whatsappMessage = "היי תמי, אשמח לפרטים על הקייטנה הקרובה ☀️";

export default function CampsPage() {
  return (
    <>
      <PageHeader
        eyebrow="קייטנות בחופשות"
        title="קייטנת מיניאטורות"
        intro="כמה ימים של יצירה בחופשה: בונים פרויקט מיניאטורה גדול שלב אחרי שלב, ובסוף כל ילד חוזר הביתה עם עולם קטן שבנה בעצמו."
        whatsappMessage={whatsappMessage}
      />

      <Section id="types" title="שני סוגי קייטנות">
        <Cards
          columns={2}
          items={[
            {
              title: "קייטנה פתוחה לכולם",
              text: "קייטנות בחופשות החגים והקיץ, שכל ילד יכול להירשם אליהן – בסטודיו בצפון תל אביב ובמקומות נוספים בארץ.",
            },
            {
              title: "קייטנה פרטית לקבוצה",
              text: "יש לכם קבוצת חברים, שכנים או קהילה? אני מגיעה אליכם ובונה קייטנה רק בשבילכם, בתאריכים שנוחים לכם.",
            },
          ]}
        />
      </Section>

      <Section id="next" title="הקייטנה הקרובה" tinted>
        <div className="mx-auto max-w-2xl rounded-3xl bg-cream p-8 text-center">
          <p className="text-xl">מועדי הקייטנות הבאות יפורסמו כאן בקרוב.</p>
          <p className="mt-2 text-brown-soft">
            רוצים לשמוע ראשונים? השאירו פרטים בטופס (בחרו &quot;קייטנה&quot;) ואעדכן אתכם כשההרשמה נפתחת.
          </p>
        </div>
      </Section>

      <Section id="days" title="איך נראה יום בקייטנה?">
        <Steps
          items={[
            { title: "מתחילים יחד", text: "מכירים את הפרויקט של היום ואת הטכניקה החדשה." },
            { title: "יוצרים", text: "כל ילד בונה את החלק שלו בפרויקט, בקצב שלו ועם הרבה עזרה." },
            { title: "מתקדמים כל יום", text: "הפרויקט גדל מיום ליום – עד שבסוף הקייטנה הוא מוכן." },
          ]}
        />
      </Section>

      <Section id="gallery" title="תוצרים מקייטנות קודמות" tinted>
        <div className="grid gap-5 sm:grid-cols-3">
          <PhotoPlaceholder label="תוצר מהקייטנה" />
          <PhotoPlaceholder label="תוצר מהקייטנה" />
          <PhotoPlaceholder label="ילדים בעבודה" />
        </div>
      </Section>

      <Section id="included" title="מה כלול?">
        <Checklist
          items={[
            "כל החומרים והכלים",
            "הדרכה צמודה של תמי",
            "פרויקט מתמשך שנבנה לאורך הקייטנה",
            "היצירה המוכנה חוזרת הביתה עם כל ילד",
          ]}
        />
      </Section>

      <Section id="faq" title="שאלות נפוצות" tinted>
        <Faq
          items={[
            {
              q: "כמה עולה הקייטנה?",
              a: "המחיר משתנה לפי הקייטנה והמיקום. השאירו פרטים ואחזור אליכם עם כל המידע.",
            },
            {
              q: "איך נרשמים?",
              a: "משאירים פרטים בטופס או בוואטסאפ, ואני חוזרת אליכם לשיחה קצרה. ההרשמה נסגרת אחרי השיחה, לפי המקומות הפנויים.",
            },
            {
              q: "אפשר לארגן קייטנה אצלנו?",
              a: "בטח! בקייטנה פרטית אני מגיעה למקום שלכם, בכל הארץ. ספרו לי כמה ילדים, באילו גילאים ובאילו תאריכים.",
            },
          ]}
        />
      </Section>

      <CtaBanner
        title="רוצים להירשם או לארגן קייטנה?"
        text="השאירו פרטים ואחזור אליכם עם כל המידע על הקייטנות הקרובות."
        whatsappMessage={whatsappMessage}
      />
    </>
  );
}
