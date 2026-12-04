import type { StaticImageData } from "next/image";

import artRoom from "@/assets/photos/art-room.webp";
import artRoomDetail from "@/assets/photos/art-room-detail.webp";
import artRoomSide from "@/assets/photos/art-room-side.webp";
import bakeryHouse from "@/assets/photos/bakery-house.webp";
import beautyShop from "@/assets/photos/beauty-shop.webp";
import bookLibrary from "@/assets/photos/book-library.webp";
import cakeDomeKitchen from "@/assets/photos/cake-dome-kitchen.webp";
import candyShop from "@/assets/photos/candy-shop.webp";
import candyStallParty from "@/assets/photos/candy-stall-party.webp";
import cinema from "@/assets/photos/cinema.webp";
import coffeeCorner from "@/assets/photos/coffee-corner.webp";
import coffeeMugCafe from "@/assets/photos/coffee-mug-cafe.webp";
import fairyHouses from "@/assets/photos/fairy-houses.webp";
import flowerGarden from "@/assets/photos/flower-garden.webp";
import flowerPots from "@/assets/photos/flower-pots.webp";
import giftShop from "@/assets/photos/gift-shop.webp";
import halloweenWitches from "@/assets/photos/halloween-witches.webp";
import kidHoldingCinema from "@/assets/photos/kid-holding-cinema.webp";
import kidsCactusGardens from "@/assets/photos/kids-cactus-gardens.webp";
import kitchenHutch from "@/assets/photos/kitchen-hutch.webp";
import lighthouseDiorama from "@/assets/photos/lighthouse-diorama.webp";
import packageStore from "@/assets/photos/package-store.webp";
import roundMusicRoom from "@/assets/photos/round-music-room.webp";
import sewingMice from "@/assets/photos/sewing-mice.webp";
import studio from "@/assets/photos/studio.webp";
import tinArtRoom from "@/assets/photos/tin-art-room.webp";
import wizardPlatform from "@/assets/photos/wizard-platform.webp";
import wizardSuitcaseStudy from "@/assets/photos/wizard-suitcase-study.webp";
import wizardSuitcasesKids from "@/assets/photos/wizard-suitcases-kids.webp";

// Every photo on the site, with its Hebrew alt text. Originals were resized,
// converted to WebP and stripped of metadata (incl. location) before being added.
export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  artRoom: { src: artRoom, alt: "מיניאטורה של חדר אומנות עם כן ציור, מדפים וחלון" },
  artRoomDetail: { src: artRoomDetail, alt: "תקריב של חדר האומנות: פלטת צבעים, כן ציור ושלט קטן" },
  artRoomSide: { src: artRoomSide, alt: "חדר האומנות המיניאטורי מזווית צד" },
  bakeryHouse: { src: bakeryHouse, alt: "בית מאפייה כחול קטן עם גלגל מים ושלט Welcome" },
  beautyShop: { src: beautyShop, alt: "חנות קוסמטיקה מיניאטורית עם שולחן וכיסאות" },
  bookLibrary: { src: bookLibrary, alt: "ספרייה זעירה עם סולם ומדפי ספרים, בתוך מדף ספרים אמיתי" },
  cakeDomeKitchen: { src: cakeDomeKitchen, alt: "מטבח מיניאטורי בתוך פעמון זכוכית של עוגה" },
  candyShop: { src: candyShop, alt: "חנות ממתקים צבעונית עם סוכריות על מקל" },
  candyStallParty: { src: candyStallParty, alt: "דוכני ממתקים קטנים שילדות בנו ביום הולדת" },
  cinema: { src: cinema, alt: "אולם קולנוע מיניאטורי עם כיסאות אדומים ופופקורן" },
  coffeeCorner: { src: coffeeCorner, alt: "פינת קפה מיניאטורית עם עוגות ושקי קפה" },
  coffeeMugCafe: { src: coffeeMugCafe, alt: "בית קפה קטן שנבנה סביב ספל קפה" },
  fairyHouses: { src: fairyHouses, alt: "כפר בתי פיות צבעוניים על בול עץ" },
  flowerGarden: { src: flowerGarden, alt: "גינת פרחים וסוקולנטים מפימו" },
  flowerPots: { src: flowerPots, alt: "עציצים זעירים עם פרחים וסוקולנטים על פרוסת עץ" },
  giftShop: { src: giftShop, alt: "חנות מזכרות מיניאטורית עם פנס רחוב ואופניים" },
  halloweenWitches: { src: halloweenWitches, alt: "סצנת ליל כל הקדושים עם מכשפות, שעון ודלעות" },
  kidHoldingCinema: { src: kidHoldingCinema, alt: "ילדה מחזיקה את הקולנוע המיניאטורי שבנתה" },
  kidsCactusGardens: { src: kidsCactusGardens, alt: "ידיים של ילדים בונות גינות קקטוסים קטנות" },
  kitchenHutch: { src: kitchenHutch, alt: "מזנון מטבח עתיק עם שולחן, כיסאות ועוגות" },
  lighthouseDiorama: { src: lighthouseDiorama, alt: "מגדלור ובית על חוף, בתוך מסגרת עגולה" },
  packageStore: { src: packageStore, alt: "סניף חבילות מיניאטורי עם קרטונים קטנטנים" },
  roundMusicRoom: { src: roundMusicRoom, alt: "חדר מוזיקה עם גיטרה ופטיפון בתוך קופסה עגולה" },
  sewingMice: { src: sewingMice, alt: "עכברים תופרים על סליל חוט גדול" },
  studio: { src: studio, alt: "הסטודיו: שולחנות עבודה ומדפים מלאים במיניאטורות" },
  tinArtRoom: { src: tinArtRoom, alt: "חדר אומנות בתוך קופסת פח קטנה" },
  wizardPlatform: { src: wizardPlatform, alt: "רציף רכבת לבית ספר לקוסמים, עם כורסה ומזוודה" },
  wizardSuitcaseStudy: { src: wizardSuitcaseStudy, alt: "מזוודת קוסמים פתוחה ליד חדר עבודה קטן" },
  wizardSuitcasesKids: { src: wizardSuitcasesKids, alt: "ילדים מחזיקים מזוודות קוסמים שבנו בהפעלה" },
} satisfies Record<string, Photo>;

// Order of the gallery page.
export const galleryPhotos: Photo[] = [
  photos.fairyHouses,
  photos.artRoom,
  photos.wizardSuitcasesKids,
  photos.candyShop,
  photos.flowerGarden,
  photos.coffeeCorner,
  photos.bookLibrary,
  photos.cinema,
  photos.bakeryHouse,
  photos.kitchenHutch,
  photos.kidHoldingCinema,
  photos.cakeDomeKitchen,
  photos.halloweenWitches,
  photos.roundMusicRoom,
  photos.wizardSuitcaseStudy,
  photos.beautyShop,
  photos.sewingMice,
  photos.lighthouseDiorama,
  photos.coffeeMugCafe,
  photos.tinArtRoom,
  photos.kidsCactusGardens,
  photos.packageStore,
  photos.flowerPots,
  photos.wizardPlatform,
  photos.giftShop,
  photos.artRoomDetail,
  photos.candyStallParty,
  photos.artRoomSide,
];
