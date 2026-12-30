import type { Topic } from './topic-types';

export const LAHORE_MAP: Topic = {
  slug: 'lahore-travel-map',
  group: 'itineraries',
  phase: 'P2',
  related: ['two-hour-walking-tour', 'public-transport', 'family-visit', 'accessibility'],
  en: {
    h1: 'Five routes from Delhi Gate, Lahore',
    title: 'Lahore Travel Map | Five Routes from Delhi Gate',
    description: 'Choose a bazaar walk, garden, museum or rural escape from Delhi Gate. Compare 15 stops, transfer times and entry checks on one Lahore map.',
    kicker: 'Lahore travel map',
    lead: 'Stay inside the gate for tilework, head south for trees or a family museum game, follow the water channels east or set aside a day for Sheikhupura. Pick one outing. Times are planning allowances from Delhi Gate including a return, with extra time for queues and breaks. Check road conditions before leaving.',
    sections: [
      {
        h: '1 · Heritage on foot',
        p: ['Allow 1½–2½ hours for a close look at how the bazaar meets the royal trail. Walk back the same way in 15–30 minutes. Follow the street independently without buying a tour. Check bath admission separately before choosing a start time.'],
        bullets: [
          'Delhi Gate · Start early and spend 10–15 minutes looking up at the arch from the side. Keep the passage clear and respect any cordon.',
          'Shahi Hammam · Walk inside the gate for 2–5 minutes. Allow 25–40 minutes in the morning to trace the painted vaults if admitted. Check ticket and ID rules or stay outside.',
          'Wazir Khan Mosque · Continue through the bazaar for 5–15 minutes. Allow 20–30 minutes between prayers. Compare the tile borders from the square if visitor entry is restricted. Ask before taking pictures.'
        ]
      },
      {
        h: '2 · Tree spotting in Bagh-e-Jinnah',
        p: ['For slow walkers, reserve 2–3 hours including a car ride back of about 20–45 minutes. Check public garden access and the return gate first. The walk needs no library visit or cricket booking.'],
        bullets: [
          'Bagh-e-Jinnah, Mall Road side · Allow 20–45 minutes by car in the early morning. At an open public entrance, spend 10–15 minutes comparing leaf shapes along the path. Check any entry charge here.',
          'Quaid-e-Azam Library · Follow garden signs for 5–15 minutes. Give the shaded paths outside 15–20 minutes while the morning is cool. Look for birds at different heights without entering the building.',
          'Bagh-e-Jinnah cricket ground · Allow 10–20 minutes on garden paths. Before midday, compare the open grass and tree canopy for 10–15 minutes from a public path. Turn back if a match closes the approach.'
        ]
      },
      {
        h: '3 · Water terraces at Shalimar Gardens',
        p: ['Inland Lahore rewards a closer look at how water moves through a garden. Allow 2½–4 hours for photography including 25–55 minutes by car back. Check admission, terrace closures and the gate in use. Reverse the walk if admitted at the lower end.'],
        bullets: [
          'Upper terrace · Budget 25–55 minutes by car plus time to reach the terrace. Spend 15–25 minutes in morning light following a channel from the marked path after ticket checks.',
          'Middle terrace · Allow 5–15 minutes on the permitted descent. Spend 20–30 minutes before the light gets harsh framing the pool and fountain lines. They may be dry. Skip closed steps.',
          'Lower terrace · Walk down for 5–15 minutes where permitted. Give the garden axis 15–20 minutes before lunch. Ask which exit is open before calling the driver.'
        ]
      },
      {
        h: '4 · A family treasure hunt at Lahore Museum',
        p: ['Allow 2–3 hours, including 15–40 minutes back by car. Check museum tickets and gallery access before promising a favourite exhibit. Ask staff to mark the three rooms on the day’s plan and swap the order to avoid backtracking.'],
        bullets: [
          'Gandhara Gallery · Allow 15–40 minutes by car to the museum on the Mall, then time for admission. Start in the first available morning slot. Spend 15–20 minutes finding a fold in stone that looks like cloth.',
          'Coins Gallery · Allow 5–10 minutes indoors if open. Take 10–15 minutes before a break to spot a symbol on a coin. Let each child draw one from memory.',
          'Miniature Paintings Gallery · Walk 5–10 minutes if accessible. Spend the last 15–20 minutes before lunch hunting for a tiny detail in the background. If this room is shut, finish with the drawings.'
        ]
      },
      {
        h: '5 · A country day at Hiran Minar',
        p: ['For a quieter study of landscape, keep 6–8 hours free from Lahore to the outskirts of Sheikhupura and back. Agree a waiting fare and daylight return beforehand. Allow 75–120 minutes each way by car plus lunch, delays and the walk back to the vehicle. Check site entry and charges before setting out.'],
        bullets: [
          'Hiran Minar tower · Leave Lahore in the morning. After the drive and entry checks, spend 20–30 minutes looking at the taper from ground level. Plan without a climb.',
          'Causeway gateway · Allow 5–15 minutes on foot towards the tank. Before lunch, spend 15–20 minutes lining up the gateway with the water. Stay on designated paths and ask whether crossing is allowed.',
          'Octagonal pavilion · If authorised, walk 5–10 minutes along the causeway. Allow 20–30 minutes in daylight to count the sides and look back at the tower. If closed, keep the view from the bank and return early.'
        ]
      },
      {
        h: 'Before leaving the gate',
        p: ['In summer start outdoor visits early. In winter check visibility and air quality before a drive. During heavy rain postpone the terraces and causeway. Check current travel advice, avoid gatherings and follow local closures. Dress modestly at the mosque and follow shoe instructions.',
          'Carry the ID required by each venue, small rupee notes and a charged phone. Confirm card acceptance, save your pickup pin offline and keep separate copies of passport, visa if required, itinerary and insurance. Check your plug adapter and mobile coverage before leaving Lahore. Agree fares and any tips separately. Punjab police 15, rescue 1122.']
      }
    ],
    faqs: [
      ['Which route fits a short stop?', 'With an hour, walk from the gate to the hammam exterior and back. Add the mosque only if crowds and prayer times allow.'],
      ['Can I use the map without a car?', 'Route 1 is on foot. For the city outings arrange a ride to the entrance. Skip Sheikhupura unless you have confirmed both journeys.'],
      ['What if the fountains are off?', 'Trace the change in height from the upper channels to the middle pool. For a trip specifically to see running fountains, confirm operation before travelling.'],
      ['Which route works with tired children?', 'Choose one open museum gallery and use the drawing game there. Ask about seating, toilets and step-free access before buying tickets.']
    ]
  },
  ur: {
    h1: 'دہلی گیٹ لاہور سے سیر کے پانچ راستے',
    title: 'لاہور کا سیاحتی نقشہ | دہلی گیٹ سے پانچ راستے',
    description: 'دہلی گیٹ سے بازار، باغ، عجائب گھر یا شیخوپورہ کی سیر چنیں۔ نقشے پر پندرہ مقامات، سفر کے وقت اور داخلے کی تفصیل دیکھیں۔',
    kicker: 'لاہور کا سیاحتی نقشہ',
    lead: 'کاشی کاری کے لیے اندرون شہر رہیں، درختوں یا بچوں کے ساتھ عجائب گھر کی سیر کے لیے جنوب جائیں، پانی کی نہروں کے لیے مشرق کا رخ کریں یا شیخوپورہ کے لیے دن رکھیں۔ ایک وقت میں ایک راستہ چنیں۔ وقت کے اندازوں میں دہلی گیٹ واپسی، قطار اور وقفے کی گنجائش شامل ہے۔ نکلنے سے پہلے سڑکوں کا حال دیکھ لیں۔',
    sections: [
      {
        h: '۱ · شاہی گزرگاہ کی پیدل سیر',
        p: ['بازار اور شاہی راستے کا سنگم دیکھنے کے لیے ڈیڑھ سے ڈھائی گھنٹے رکھیں۔ اسی راستے سے واپسی میں ۱۵ سے ۳۰ منٹ رکھیں۔ گلیوں کی سیر خود کر سکتے ہیں۔ روانگی کا وقت چننے سے پہلے حمام کے الگ ٹکٹ کی تصدیق کریں۔'],
        bullets: [
          'دہلی گیٹ · صبح سویرے ایک طرف کھڑے ہو کر ۱۰ سے ۱۵ منٹ محراب کا جائزہ لیں۔ راستہ خالی چھوڑیں اور رکاوٹیں پار نہ کریں۔',
          'شاہی حمام · گیٹ سے اندر ۲ سے ۵ منٹ پیدل چلیں۔ صبح داخلے کی اجازت ملے تو نقش و نگار والی چھتیں دیکھنے کے لیے ۲۵ سے ۴۰ منٹ رکھیں۔ ٹکٹ اور شناختی دستاویز کی شرط معلوم کریں یا باہر سے دیکھیں۔',
          'مسجد وزیر خان · بازار میں مزید ۵ سے ۱۵ منٹ چلیں۔ دو نمازوں کے درمیان ۲۰ سے ۳۰ منٹ رکھیں۔ اندر جانے کی اجازت نہ ہو تو چوک سے کاشی کاری کی حاشیہ بندی دیکھیں۔ تصویر لینے سے پہلے اجازت لیں۔'
        ]
      },
      {
        h: '۲ · باغ جناح کے درختوں کی پہچان',
        p: ['آہستہ چلنے والوں کے لیے ۲ سے ۳ گھنٹے کافی رکھیں جن میں گاڑی سے واپسی کے ۲۰ سے ۴۵ منٹ شامل ہیں۔ باغ میں عوامی داخلے اور واپسی کے دروازے کا پہلے پتا کریں۔ لائبریری یا کھیل کے میدان کی بکنگ درکار نہیں کیونکہ سیر باہر تک ہے۔'],
        bullets: [
          'باغ جناح، مال روڈ کی جانب · صبح سویرے گاڑی سے ۲۰ سے ۴۵ منٹ رکھیں۔ کھلے عوامی دروازے پر داخلے کی ممکنہ فیس پوچھیں۔ راستے میں ۱۰ سے ۱۵ منٹ پتوں کی شکلیں ملائیں۔',
          'قائد اعظم لائبریری · باغ کی نشانیاں دیکھتے ہوئے ۵ سے ۱۵ منٹ چلیں۔ صبح کی ٹھنڈک میں باہر سایہ دار راستوں پر ۱۵ سے ۲۰ منٹ رکیں۔ عمارت میں داخل ہوئے بغیر مختلف اونچائیوں پر پرندے تلاش کریں۔',
          'باغ جناح کرکٹ گراؤنڈ · باغ کی روشوں پر ۱۰ سے ۲۰ منٹ چلیں۔ دوپہر سے پہلے عوامی راستے سے ۱۰ سے ۱۵ منٹ کھلی گھاس اور درختوں کے سائے کا فرق دیکھیں۔ میچ کی وجہ سے راستہ بند ہو تو واپس مڑیں۔'
        ]
      },
      {
        h: '۳ · شالامار باغ میں پانی کی گزرگاہیں',
        p: ['لاہور سمندر سے دور ہے۔ یہاں باغ کی مختلف سطحوں پر پانی کا راستہ دیکھیں۔ تصویروں کے لیے ڈھائی سے چار گھنٹے رکھیں جن میں گاڑی سے واپسی کے ۲۵ سے ۵۵ منٹ شامل ہیں۔ ٹکٹ، کھلے حصوں اور دروازے کی تصدیق کریں۔ نچلی سطح سے داخلہ ملے تو ترتیب الٹ لیں۔'],
        bullets: [
          'بالائی تختہ · گاڑی سے ۲۵ سے ۵۵ منٹ اور پھر بالائی حصے تک پہنچنے کا وقت رکھیں۔ ٹکٹ کی جانچ کے بعد صبح کی روشنی میں مقررہ راستے سے ۱۵ سے ۲۵ منٹ نہر کا رخ دیکھیں۔',
          'درمیانی تختہ · اجازت والے راستے سے اترنے میں ۵ سے ۱۵ منٹ رکھیں۔ دھوپ تیز ہونے سے پہلے حوض اور فواروں کی قطاریں دیکھنے کے لیے ۲۰ سے ۳۰ منٹ دیں۔ پانی خشک بھی ہو سکتا ہے۔ بند سیڑھیوں پر نہ جائیں۔',
          'زیریں تختہ · جہاں اجازت ہو وہاں ۵ سے ۱۵ منٹ نیچے چلیں۔ کھانے سے پہلے ۱۵ سے ۲۰ منٹ باغ کی مرکزی سیدھ دیکھیں۔ ڈرائیور کو بلانے سے پہلے واپسی کا دروازہ پوچھ لیں۔'
        ]
      },
      {
        h: '۴ · لاہور عجائب گھر میں بچوں کے ساتھ تلاش کا کھیل',
        p: ['۲ سے ۳ گھنٹے رکھیں جن میں گاڑی سے واپسی کے ۱۵ سے ۴۰ منٹ شامل ہیں۔ بچوں سے کسی خاص چیز کا وعدہ کرنے سے پہلے ٹکٹ اور کھلی گیلریوں کا پتا کریں۔ عملے سے نقشے پر تینوں کمرے دکھانے کو کہیں اور بار بار پلٹنے سے بچنے کے لیے ترتیب بدل لیں۔'],
        bullets: [
          'گندھارا گیلری · مال روڈ پر عجائب گھر پہنچنے کے لیے گاڑی سے ۱۵ سے ۴۰ منٹ اور داخلے کا الگ وقت رکھیں۔ صبح پہلا موقع ملنے پر ۱۵ سے ۲۰ منٹ پتھر میں کپڑے جیسی سلوٹ تلاش کریں۔',
          'سکوں کی گیلری · کھلی ہو تو اندر پیدل ۵ سے ۱۰ منٹ رکھیں۔ وقفے سے پہلے ۱۰ سے ۱۵ منٹ کسی سکے پر نشان تلاش کریں۔ ہر بچہ یاد سے ایک نشان بنائے۔',
          'منی ایچر پینٹنگز گیلری · رسائی ہو تو ۵ سے ۱۰ منٹ چلیں۔ دوپہر کے کھانے سے پہلے آخری ۱۵ سے ۲۰ منٹ تصویر کے پس منظر میں چھوٹی سی چیز تلاش کریں۔ کمرہ بند ہو تو بچوں کی ڈرائنگ پر کھیل ختم کریں۔'
        ]
      },
      {
        h: '۵ · دیہی منظر اور ہرن مینار',
        p: ['کھلے منظر کو فرصت سے دیکھنے کے لیے لاہور سے شیخوپورہ کے مضافات تک آنے جانے کے لیے ۶ سے ۸ گھنٹے رکھیں۔ انتظار کا کرایہ اور دن کی روشنی میں واپسی پہلے طے کریں۔ گاڑی سے ہر طرف ۷۵ سے ۱۲۰ منٹ کے علاوہ کھانے، تاخیر اور گاڑی تک واپس چلنے کا وقت رکھیں۔ نکلنے سے پہلے داخلے اور فیس کی تصدیق کریں۔'],
        bullets: [
          'ہرن مینار · صبح لاہور سے نکلیں۔ سفر اور داخلے کی جانچ کے بعد ۲۰ سے ۳۰ منٹ زمین سے دیکھیں کہ مینار اوپر جا کر کیسے پتلا ہوتا ہے۔ اوپر چڑھنے پر انحصار نہ کریں۔',
          'پل کا دروازہ · حوض کی طرف ۵ سے ۱۵ منٹ چلیں۔ دوپہر سے پہلے ۱۵ سے ۲۰ منٹ دروازے کی سیدھ میں پانی دیکھیں۔ مقررہ راستے پر رہیں اور پل پار کرنے کی اجازت پوچھیں۔',
          'آٹھ پہلوؤں والی بارہ دری · اجازت ملے تو پل پر ۵ سے ۱۰ منٹ چلیں۔ دن کی روشنی میں ۲۰ سے ۳۰ منٹ پہلو گنیں اور پلٹ کر مینار دیکھیں۔ راستہ بند ہو تو کنارے سے دیکھ کر جلد واپسی کریں۔'
        ]
      },
      {
        h: 'دہلی گیٹ سے روانگی سے پہلے',
        p: ['گرمیوں میں کھلی جگہوں پر سویرے جائیں۔ سردیوں میں گاڑی سے نکلنے سے پہلے حد نگاہ اور ہوا کا معیار دیکھیں۔ تیز بارش میں باغ کی سیڑھیوں اور پل کی سیر ملتوی کریں۔ تازہ سفری ہدایات دیکھیں، ہجوم سے دور رہیں اور مقامی پابندیوں پر عمل کریں۔ مسجد میں باوقار لباس پہنیں اور جوتوں کے متعلق ہدایات مانیں۔',
          'مطلوبہ شناختی دستاویز، چھوٹے پاکستانی نوٹ اور چارج کیا ہوا فون رکھیں۔ کارڈ کی قبولیت پوچھیں، واپسی کی جگہ کا نقشہ آف لائن محفوظ کریں اور پاسپورٹ، ضرورت کے مطابق ویزے، سفر کے پروگرام اور بیمے کی نقول الگ رکھیں۔ لاہور سے نکلنے سے پہلے پلگ اڈاپٹر اور موبائل سگنل کی معلومات لیں۔ کرایہ اور بخشش الگ طے کریں۔ پنجاب پولیس ۱۵، ریسکیو ۱۱۲۲۔']
      }
    ],
    faqs: [
      ['کم وقت میں کون سا راستہ چنیں؟', 'ایک گھنٹہ ہو تو گیٹ سے حمام کے باہر تک جا کر لوٹیں۔ بھیڑ اور نماز کے اوقات اجازت دیں تو مسجد شامل کریں۔'],
      ['کیا گاڑی کے بغیر سیر ہو سکتی ہے؟', 'پہلا راستہ پیدل ہے۔ شہر کے دوسرے مقامات کے دروازے تک سواری طے کریں۔ آنے جانے کا انتظام پکا نہ ہو تو شیخوپورہ چھوڑ دیں۔'],
      ['فوارے بند ہوں تو کیا دیکھیں؟', 'اوپری نہروں سے درمیانی حوض تک سطح کا فرق دیکھیں۔ خاص طور پر چلتے فوارے دیکھنے ہوں تو روانگی سے پہلے تصدیق کریں۔'],
      ['بچے تھک جائیں تو کیا کریں؟', 'عجائب گھر کی ایک کھلی گیلری چن کر وہیں ڈرائنگ کا کھیل کھیلیں۔ ٹکٹ خریدنے سے پہلے بیٹھنے کی جگہ، بیت الخلا اور بغیر سیڑھی رسائی کا پوچھیں۔']
    ]
  }
};
