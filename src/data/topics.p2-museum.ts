import type { Topic } from './topic-types';

const museum = 'https://lahoremuseum.punjab.gov.pk/';
const galleriesMap = `${museum}galleries_map`;
const entrance = 'https://lahore-museum.webflow.io/visit';
const heritage = 'https://doam.gov.pk/public/sites/10162';
const photo = '/images/lahore-museum-front.jpg';
const photoSource = 'https://commons.wikimedia.org/wiki/File:Lahore_Museum_front_view.JPG';
const photoLicense = 'https://creativecommons.org/licenses/by/3.0/';
const map = 'https://www.google.com/maps?cid=14256945811162593938';

export const LAHORE_MUSEUM: Topic = {
  slug: 'nearby/lahore-museum',
  group: 'nearby',
  phase: 'P2',
  related: ['nearby/shahi-hammam', 'nearby/lahore-fort', 'full-day-lahore-itinerary'],
  place: {
    map,
    latitude: 31.568335684,
    longitude: 74.308060825,
    image: { path: photo, width: 2048, height: 1536, author: 'Toxic02', source: photoSource, license: photoLicense },
    en: {
      hours: 'Regular hours: Saturday to Thursday, 9 am–4 pm · Friday closed',
      mapLabel: 'Lahore Museum on Google Maps',
      imageAlt: 'Red-brick Lahore Museum façade with its central arched entrance',
      sourcesTitle: 'Museum links',
      sources: [
        { url: museum, label: 'Lahore Museum — visiting hours and ticket prices' },
        { url: galleriesMap, label: 'Official gallery floor plan' },
        { url: entrance, label: 'Main entrance and address' },
        { url: heritage, label: 'Department of Archaeology and Museums — heritage listing' }
      ]
    },
    ur: {
      hours: 'عام اوقات: ہفتہ تا جمعرات، صبح 9 سے شام 4 بجے تک · جمعہ بند',
      mapLabel: 'لاہور عجائب گھر گوگل میپس پر دیکھیں',
      imageAlt: 'لاہور عجائب گھر کا سرخ اینٹوں والا سامنے کا حصہ اور مرکزی محرابی دروازہ',
      sourcesTitle: 'عجائب گھر کے اہم لنکس',
      sources: [
        { url: museum, label: 'لاہور عجائب گھر کے اوقات اور ٹکٹ کی قیمتیں' },
        { url: galleriesMap, label: 'نمائش گاہوں کا سرکاری نقشہ' },
        { url: entrance, label: 'مرکزی داخلی دروازہ اور پتا' },
        { url: heritage, label: 'محکمۂ آثارِ قدیمہ و عجائب گھر کا اندراج' }
      ]
    }
  },
  en: {
    title: 'Lahore Museum Visitor Guide | Hours, Tickets & Entrance',
    description: 'Plan a Lahore Museum visit with opening hours, ticket prices, the main entrance on The Mall, and highlights from the Gandhara and Indus galleries.',
    kicker: 'The Mall, Lahore',
    h1: 'Lahore Museum',
    lead: 'Visit the red-brick museum on The Mall for Gandhara sculpture, Indus Valley artefacts and miniature paintings. Start at the main visitor entrance on Shahrah-e-Quaid-e-Azam.',
    sections: [
      {
        h: 'Opening hours and tickets',
        p: ['The museum lists regular hours of 9 am to 4 pm, Saturday through Thursday. It is closed on Fridays. Call +92 42 99211819 before visiting on the first Monday of the month or on a public or religious holiday. If arriving late in the day, ask when last admission is.'],
        bullets: ['Adult admission: PKR 50.', 'Student or child admission: PKR 20.', 'International visitor admission: PKR 1,000.']
      },
      {
        h: 'Main visitor entrance on The Mall',
        p: ['Set your destination to Lahore Museum on Shahrah-e-Quaid-e-Azam (Mall Road), by Anarkali Bazaar. The main public entrance is on The Mall. The red-brick frontage and the Zamzama cannon in front of the museum help you recognise the building.', 'If you are coming from Delhi Gate, plan a separate leg of the trip to The Mall. A rickshaw or ride-hailing drop-off at the museum entrance lets you start there before continuing to Anarkali.']
      },
      {
        h: 'Which galleries should you start with?',
        bullets: ['Gandhara Gallery: Start here for Buddhist sculpture. The museum’s collection includes the Fasting Siddhartha from Sikri, whose sharply carved ribs and veins are visible in the stone.', 'Prehistoric and Indus Gallery: Look for the museum’s collection of small terracotta figures and seals from Harappa and Mohenjo-Daro. Read the object labels for each findspot.', 'Miniature Paintings and Manuscripts: Choose these if you want to spend more time with illustrated folios, calligraphy and historic books.'],
        p: ['Pick two galleries for a short visit. For a longer visit, use the museum’s floor plan to add the Coins Gallery or Contemporary Paintings. If you are coming for a particular artefact, ask at the entrance whether it is on display.']
      },
      {
        h: 'The building and Zamzama',
        p: ['The museum opened at its present site in 1894. The red-brick building uses the Indo-Saracenic style, combining features of Mughal and British colonial architecture. The heritage register also identifies the Zamzama cannon directly in front of the building, a landmark associated with Rudyard Kipling’s novel Kim.']
      }
    ],
    faqs: [
      ['Is Lahore Museum open on Fridays?', 'It is closed on Fridays. Regular opening hours are 9 am to 4 pm, Saturday through Thursday.'],
      ['How much is admission to Lahore Museum?', 'The museum lists PKR 50 for adults, PKR 20 for students or children, and PKR 1,000 for international visitors.'],
      ['Where is the main entrance to Lahore Museum?', 'Use the main public entrance on Shahrah-e-Quaid-e-Azam (The Mall), near Anarkali Bazaar in Lahore.']
    ]
  },
  ur: {
    title: 'لاہور عجائب گھر | اوقات، ٹکٹ اور مرکزی داخلی دروازہ',
    description: 'لاہور عجائب گھر کے اوقات، ٹکٹ کی قیمتیں، مال روڈ پر مرکزی داخلی دروازہ اور گندھارا و وادیٔ سندھ کی نمائشوں کی رہنمائی۔',
    kicker: 'مال روڈ، لاہور',
    h1: 'لاہور عجائب گھر',
    lead: 'گندھارا کے مجسمے، وادیٔ سندھ کے نوادرات اور مصوری کے نمونے دیکھنے کے لیے مال روڈ کی سرخ اینٹوں والی عمارت کا رخ کریں۔ زائرین کا مرکزی داخلی دروازہ شاہراہِ قائداعظم پر ہے۔',
    sections: [
      {
        h: 'کھلنے کے اوقات اور ٹکٹ',
        p: ['عجائب گھر ہفتے سے جمعرات تک صبح 9 سے شام 4 بجے تک کھلا رہتا ہے۔ جمعے کو بند ہوتا ہے۔ مہینے کے پہلے پیر یا کسی سرکاری یا مذہبی تعطیل کے دن جانے سے پہلے ⁦+92 42 99211819⁩ پر فون کر کے معلوم کریں کہ عجائب گھر کھلا ہے یا نہیں۔ اگر دن کے آخری حصے میں پہنچیں تو آخری داخلے کا وقت بھی پوچھ لیں۔'],
        bullets: ['بالغ افراد کا ٹکٹ 50 روپے۔', 'طلبہ یا بچوں کا ٹکٹ 20 روپے۔', 'غیر ملکی زائرین کا ٹکٹ 1,000 روپے۔']
      },
      {
        h: 'مال روڈ پر زائرین کا مرکزی داخلہ',
        p: ['نقشے میں انارکلی بازار کے قریب شاہراہِ قائداعظم (مال روڈ) پر لاہور عجائب گھر منتخب کریں۔ عوامی داخلے کا مرکزی دروازہ مال روڈ پر ہے۔ سرخ اینٹوں والی عمارت اور اس کے سامنے زمزمہ توپ سے جگہ پہچان سکتے ہیں۔', 'اگر آپ دہلی گیٹ سے آ رہے ہیں تو وہاں سے مال روڈ تک کا سفر الگ رکھیں۔ رکشے یا ایپ سے بلائی گئی گاڑی کے لیے عجائب گھر کے مرکزی دروازے کو منزل بنائیں۔ یہاں سے بعد میں انارکلی جا سکتے ہیں۔']
      },
      {
        h: 'پہلے کون سی نمائش گاہیں دیکھیں؟',
        p: ['اگر وقت کم ہو تو دو نمائش گاہیں منتخب کریں۔ مزید وقت ہو تو عجائب گھر کے نقشے سے سکّوں یا معاصر مصوری کی نمائش گاہ تلاش کریں۔ اگر کوئی خاص نوادر دیکھنے آ رہے ہیں تو داخلی دروازے پر پوچھ لیں کہ وہ اس وقت نمائش میں ہے یا نہیں۔'],
        bullets: ['گندھارا گیلری: بدھ مت کے مجسموں سے آغاز کریں۔ سکری سے ملنے والے ریاضت کرتے سدھارتھ کے مجسمے میں پتھر پر ابھری پسلیاں اور رگیں نمایاں ہیں۔', 'قبل از تاریخ اور وادیٔ سندھ کی گیلری: ہڑپہ اور موہنجو دڑو سے ملنے والی مٹی کی چھوٹی مورتیاں اور مہریں عجائب گھر کے ذخیرے میں شامل ہیں۔ ہر شے کے ساتھ درج مقامِ دریافت پر نظر ڈالیں۔', 'منی ایچر مصوری اور مخطوطات کی گیلریاں: مصور اوراق، خطاطی اور قدیم کتابوں میں دلچسپی ہو تو ان کے لیے وقت رکھیں۔']
      },
      {
        h: 'عمارت اور زمزمہ توپ',
        p: ['عجائب گھر اپنی موجودہ عمارت میں 1894 میں عوام کے لیے کھلا۔ سرخ اینٹوں کی عمارت ہند اسلامی اور برطانوی نوآبادیاتی طرز کے امتزاج سے بنی ہے۔ سرکاری ورثہ فہرست کے مطابق سامنے رکھی زمزمہ توپ کا ذکر رڈیارڈ کپلنگ کے ناول «کِم» سے بھی جڑا ہے۔']
      }
    ],
    faqs: [
      ['کیا لاہور عجائب گھر جمعے کو کھلا ہوتا ہے؟', 'عجائب گھر جمعے کو بند ہوتا ہے۔ عام اوقات ہفتے سے جمعرات تک صبح 9 سے شام 4 بجے تک ہیں۔'],
      ['لاہور عجائب گھر کا ٹکٹ کتنے کا ہے؟', 'عجائب گھر کے مطابق بالغ افراد کا ٹکٹ 50 روپے، طلبہ یا بچوں کا 20 روپے اور غیر ملکی زائرین کا 1,000 روپے ہے۔'],
      ['لاہور عجائب گھر کا مرکزی داخلی دروازہ کہاں ہے؟', 'زائرین کا مرکزی دروازہ لاہور میں انارکلی بازار کے قریب شاہراہِ قائداعظم (مال روڈ) پر ہے۔']
    ]
  }
};
