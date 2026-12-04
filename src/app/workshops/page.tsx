import type { Metadata } from "next";
import { Cards, CtaBanner, Faq, PageHeader, PhotoGrid, Section, Steps } from "@/components/PageParts";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "סדנאות",
  description:
    "סדנאות מיניאטורות למשפחות, לחגים, לקבוצות ולצוותים – בסטודיו בצפון תל אביב או אצלכם, בכל הארץ.",
};

const whatsappMessage = "היי תמי, אשמח לפרטים על סדנת מיניאטורות ✨";

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader
        eyebrow="סדנאות"
        title="סדנאות מיניאטורות"
        intro="מפגש יצירה של כמה שעות, שבו כל משתתף בונה עולם קטנטן משלו. מתאים לילדים, למשפחות ולמבוגרים שרוצים לגלות את הקסם של הפרטים הקטנים."
        whatsappMessage={whatsappMessage}
      />

      <Section id="kinds" title="למי זה מתאים?">
        <Cards
          items={[
            {
              title: "סדנה משפחתית",
              text: "הורים וילדים יוצרים יחד, כל אחד את המיניאטורה שלו – או פרויקט משותף אחד.",
            },
            {
              title: "סדנאות חג",
              text: "סדנאות לקראת חגים ובחופשות, עם פרויקט בהשראת החג.",
            },
            {
              title: "קבוצות וחברים",
              text: "ערב בנות, מפגש חברים או אירוע משפחתי – חוויה שונה ויצירתית.",
            },
            {
              title: "צוותים וימי כיף",
              text: "פעילות גיבוש לצוותים ולמקומות עבודה, בסטודיו או אצלכם.",
            },
            {
              title: "בר ובת מצווה",
              text: "פעילות יצירה לאירוע או לחגיגה, שכל משתתף לוקח ממנה מזכרת.",
            },
            {
              title: "משהו אחר?",
              text: "יש לכם רעיון לאירוע? ספרו לי ונבנה יחד את הסדנה המתאימה.",
            },
          ]}
        />
      </Section>

      <Section id="examples" title="דוגמאות לפרויקטים" tinted>
        <PhotoGrid items={[photos.coffeeCorner, photos.flowerGarden, photos.fairyHouses, photos.coffeeMugCafe]} />
      </Section>

      <Section id="how" title="איך זה עובד?">
        <Steps
          items={[
            { title: "מספרים לי על האירוע", text: "מי משתתף, כמה, איפה ומתי – בטופס או בוואטסאפ." },
            { title: "מתאמים בשיחה", text: "נבחר יחד את הפרויקט ואת כל הפרטים." },
            { title: "יוצרים יחד", text: "אני מגיעה עם כל החומרים, וכל משתתף יוצא עם יצירה משלו." },
          ]}
        />
      </Section>

      <Section id="faq" title="שאלות נפוצות" tinted>
        <Faq
          items={[
            {
              q: "איפה מתקיימת הסדנה?",
              a: "בסטודיו בצפון תל אביב, או אצלכם – בבית, במשרד או בכל מקום אחר בארץ.",
            },
            {
              q: "צריך ניסיון ביצירה?",
              a: "בכלל לא. אני מדריכה כל שלב, ומתאימה את הפרויקט למשתתפים.",
            },
            {
              q: "כמה זה עולה?",
              a: "המחיר תלוי במספר המשתתפים, במיקום ובפרויקט. השאירו פרטים ואחזור אליכם עם הצעה.",
            },
          ]}
        />
      </Section>

      <CtaBanner
        title="בואו נתכנן סדנה"
        text="ספרו לי על האירוע ואחזור אליכם עם רעיונות והצעה."
        whatsappMessage={whatsappMessage}
      />
    </>
  );
}
