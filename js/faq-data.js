/* UKA Collegiate School — FAQ data (Bangla + English)
   Every answer is based on information published on this website.
   Format: Q(categoryId, questionBn, questionEn, answerBn, answerEn)               */
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.UKA_FAQ = data;
})(typeof self !== 'undefined' ? self : this, function () {
  var cats = [
    { id: 'admission',  bn: 'ভর্তি সংক্রান্ত',            en: 'Admission' },
    { id: 'fees',       bn: 'ফি ও স্কলারশিপ',            en: 'Fees & Scholarships' },
    { id: 'academics',  bn: 'শিক্ষাক্রম ও পাঠদান',        en: 'Curriculum & Teaching' },
    { id: 'hifz',       bn: 'হিফয স্কুল',                 en: 'Hifz School' },
    { id: 'hostel',     bn: 'হোস্টেল ও হাউস',            en: 'Hostel & Houses' },
    { id: 'transport',  bn: 'স্কুল পরিবহন',               en: 'School Transport' },
    { id: 'campus',     bn: 'ক্যাম্পাস ও নিরাপত্তা',      en: 'Campus & Safety' },
    { id: 'activities', bn: 'কো-কারিকুলার ও প্রকাশনা',    en: 'Co-curricular & Publications' },
    { id: 'about',      bn: 'পরিচিতি ও যোগাযোগ',          en: 'About & Contact' }
  ];
  var items = [];
  function Q(c, qb, qe, ab, ae) { items.push({ c: c, q: { bn: qb, en: qe }, a: { bn: ab, en: ae } }); }

  /* ===================== 0. ADMISSION ===================== */
  Q(0, `ইউকা কলেজিয়েট স্কুল কোথায় অবস্থিত?`, `Where is UKA Collegiate School located?`,
    `ইউকা কলেজিয়েট স্কুলের স্থায়ী ক্যাম্পাস বাড়ি: ১২, রোড: এভিনিউ-৮, ব্লক: এম, বনশ্রী, ঢাকা-১২১৯ ঠিকানায় অবস্থিত। রামপুরা, আফতাবনগর, খিলগাঁও ও বাড্ডা থেকে সহজে আসা যায়।`,
    `The permanent campus of UKA Collegiate School is at House 12, Road: Avenue-8, Block-M, Banasree, Dhaka-1219. It is easily reachable from Rampura, Aftabnagar, Khilgaon and Badda.`);
  Q(0, `২০২৭ শিক্ষাবর্ষে কোন কোন শ্রেণিতে ভর্তি চলছে?`, `Which classes are open for admission in the 2027 academic year?`,
    `২০২৭ শিক্ষাবর্ষে প্লে (প্রি-স্কুল) থেকে ৯ম শ্রেণি পর্যন্ত এবং হিফযুল কুরআন বিভাগে ভর্তি চলছে। আসন সংখ্যা সীমিত, তাই আগেভাগে যোগাযোগ করার পরামর্শ দেওয়া হয়।`,
    `Admission for the 2027 academic year is open from Play (Pre-School) to Class 9, and in the Hifzul Quran section. Seats are limited, so early contact is advised.`);
  Q(0, `ভর্তির প্রক্রিয়া কী?`, `What is the admission process?`,
    `ভর্তি ৪টি সহজ ধাপে সম্পন্ন হয়: (১) অনলাইনে বা বনশ্রী ক্যাম্পাস অফিসে আবেদন ফরম পূরণ, (২) প্রয়োজনীয় কাগজপত্র জমা, (৩) নির্ধারিত তারিখে মূল্যায়ন ও সাক্ষাৎকার, (৪) ফি পরিশোধ করে ভর্তি নিশ্চিতকরণ।`,
    `Admission is completed in 4 simple steps: (1) fill in the application form online or at the Banasree campus office, (2) submit the required documents, (3) attend the assessment and interview on the scheduled date, (4) pay the fees to confirm admission.`);
  Q(0, `অনলাইনে কীভাবে ভর্তি আবেদন করব?`, `How can I apply for admission online?`,
    `অফিসিয়াল অনলাইন ভর্তি পোর্টাল admissionform.ukacollegiate.school-এ গিয়ে সন্তানের প্রয়োজনীয় তথ্য দিয়ে আবেদন জমা দেওয়া যায়। এছাড়া ওয়েবসাইটের যেকোনো পেজের "অনলাইনে ভর্তি আবেদন" বাটন ব্যবহার করতে পারেন।`,
    `Visit the official online admission portal admissionform.ukacollegiate.school and submit your child's details. You can also use the "Apply for admission online" button on any page of this website.`);
  Q(0, `ভর্তির জন্য কী কী কাগজপত্র লাগবে?`, `What documents are required for admission?`,
    `শিক্ষার্থীর জন্ম নিবন্ধন সনদ, পূর্ববর্তী শ্রেণির প্রগ্রেস কার্ড, পিতা-মাতার জাতীয় পরিচয়পত্র (এনআইডি) ও পাসপোর্ট সাইজের রঙিন ছবি। প্রযোজ্য ক্ষেত্রে পূর্ববর্তী স্কুলের ছাড়পত্র (TC) প্রয়োজন হতে পারে।`,
    `The student's birth registration certificate, previous class progress card, parents' National ID (NID) copies and passport-size colour photographs. A transfer certificate (TC) from the previous school may be required where applicable.`);
  Q(0, `ভর্তি পরীক্ষা বা সাক্ষাৎকার হয় কি?`, `Is there an admission test or interview?`,
    `হ্যাঁ। প্রাক-প্রাথমিকের জন্য শিশুতোষ সাক্ষাৎকার এবং ১ম থেকে ৯ম শ্রেণির জন্য মৌলিক মূল্যায়ন পরীক্ষা নেওয়া হয়। তারিখ ও সময় অফিস থেকে জানানো হয়।`,
    `Yes. A child-friendly interview is held for pre-primary, and a basic assessment test for Classes 1 to 9. The date and time are informed by the office.`);
  Q(0, `প্লে ও কেজিতে ভর্তির বয়স কত?`, `What is the age requirement for Play and KG?`,
    `প্রি-স্কুল (Play) এর জন্য ৩+ বছর, জুনিয়র কেজি (JKG) এর জন্য ৪+ বছর এবং সিনিয়র কেজি (SKG) এর জন্য ৫+ বছর।`,
    `Pre-School (Play) requires 3+ years, Junior KG (JKG) 4+ years, and Senior KG (SKG) 5+ years.`);
  Q(0, `১ম থেকে ৫ম শ্রেণিতে ভর্তির বয়স কত?`, `What is the age requirement for Classes 1 to 5?`,
    `১ম শ্রেণি ৬+, ২য় শ্রেণি ৭+, ৩য় শ্রেণি ৮+, ৪র্থ শ্রেণি ৯+ এবং ৫ম শ্রেণি ১০+ বছর।`,
    `Class 1: 6+, Class 2: 7+, Class 3: 8+, Class 4: 9+ and Class 5: 10+ years.`);
  Q(0, `৬ষ্ঠ থেকে ৯ম শ্রেণিতে ভর্তির বয়স কত?`, `What is the age requirement for Classes 6 to 9?`,
    `৬ষ্ঠ শ্রেণি ১১+, ৭ম শ্রেণি ১২+, ৮ম শ্রেণি ১৩+ এবং ৯ম শ্রেণি ১৪+ বছর।`,
    `Class 6: 11+, Class 7: 12+, Class 8: 13+ and Class 9: 14+ years.`);
  Q(0, `১০ম, ১১শ ও ১২শ শ্রেণি কি চালু আছে?`, `Are Classes 10, 11 and 12 available?`,
    `বর্তমানে ৯ম শ্রেণি পর্যন্ত পাঠদান চলছে। ১০ম, ১১শ ও ১২শ শ্রেণি পর্যায়ক্রমে চালু হবে।`,
    `Teaching currently runs up to Class 9. Classes 10, 11 and 12 will be introduced in phases.`);
  Q(0, `ছেলে ও মেয়ে উভয়ই কি ভর্তি হতে পারে?`, `Can both boys and girls be admitted?`,
    `হ্যাঁ। প্লে থেকে কেজি পর্যন্ত বালক-বালিকা একত্রে পড়ে। ১ম শ্রেণি থেকে ৯ম শ্রেণি পর্যন্ত বালক ও বালিকা সম্পূর্ণ পৃথক শাখা ও শ্রেণিকক্ষে পাঠদান করা হয়।`,
    `Yes. Boys and girls study together from Play to KG. From Class 1 to Class 9, boys and girls are taught in completely separate branches and classrooms.`);
  Q(0, `অফিস থেকে সরাসরি ভর্তি ফরম সংগ্রহ করা যাবে কি?`, `Can I collect the admission form directly from the office?`,
    `হ্যাঁ। বনশ্রী ক্যাম্পাস অফিস থেকে সরাসরি আবেদন ফরম ও প্রয়োজনীয় তথ্য সংগ্রহ করা যায়। অফিস শনিবার থেকে বৃহস্পতিবার সকাল ৮:০০ থেকে বিকাল ৪:০০ পর্যন্ত খোলা থাকে।`,
    `Yes. You can collect the application form and information directly from the Banasree campus office, which is open Saturday to Thursday, 8:00 AM to 4:00 PM.`);
  Q(0, `অন্য স্কুল থেকে এসে কি ভর্তি হওয়া যাবে?`, `Can a student from another school take admission?`,
    `হ্যাঁ। এ ক্ষেত্রে পূর্ববর্তী শ্রেণির প্রগ্রেস কার্ড এবং প্রযোজ্য ক্ষেত্রে পূর্ববর্তী স্কুলের ছাড়পত্র (TC) জমা দিতে হয়। ভর্তির পূর্বে মৌলিক মূল্যায়ন পরীক্ষা হয়।`,
    `Yes. The previous class progress card and, where applicable, a transfer certificate (TC) must be submitted. A basic assessment is held before admission.`);
  Q(0, `ভর্তি নিশ্চিত হওয়ার পর কী কী পাওয়া যায়?`, `What do students receive after admission is confirmed?`,
    `ফি পরিশোধের পর শিক্ষার্থী আইডি প্রদান করা হয়, বুকশপ থেকে পাঠ্যবই ও ডায়েরি সংগ্রহ করা যায় এবং ক্লাস রুটিন অনুযায়ী ক্লাসে যোগদান করা যায়।`,
    `After the fees are paid, a student ID is issued, textbooks and the diary can be collected from the bookshop, and the student joins class according to the routine.`);
  Q(0, `হিফয শাখায় ভর্তির আবেদন কীভাবে করব?`, `How do I apply for admission in the Hifz section?`,
    `হিফয শাখায় ভর্তির আবেদন অনলাইন ভর্তি ফরম বা বনশ্রী ক্যাম্পাস অফিসের মাধ্যমে করা যায়। আবাসিক ও অনাবাসিক—উভয় ব্যবস্থায় ভর্তি চলছে।`,
    `Applications for the Hifz section can be made through the online admission form or the Banasree campus office. Admission is open for both residential and day students.`);
  Q(0, `আসন সংখ্যা কি সীমিত? কখন যোগাযোগ করা ভালো?`, `Are seats limited? When should I get in touch?`,
    `হ্যাঁ, প্রতিটি শিক্ষাবর্ষে আসন সংখ্যা সীমিত। ক্যাম্পাস পরিদর্শন ও ভর্তি সংক্রান্ত তথ্যের জন্য যত দ্রুত সম্ভব হটলাইন বা হোয়াটসঅ্যাপে যোগাযোগ করুন।`,
    `Yes, seats are limited every academic year. For a campus visit and admission details, please contact the hotline or WhatsApp as early as possible.`);

  /* ===================== 1. FEES & SCHOLARSHIPS ===================== */
  Q(1, `নতুন শিক্ষার্থীর ভর্তির সময় মোট কত টাকা লাগে?`, `How much does a new student pay in total at admission?`,
    `নতুন শিক্ষার্থীর জন্য ভর্তি ফি ২০,০০০ টাকা এবং সেশন চার্জ ও সংস্থাপন ফি ১৪,০০০ টাকা—মোট এককালীন ৩৪,০০০ টাকা।`,
    `For a new student, the admission fee is BDT 20,000 and the session charge is BDT 14,000, making a total one-time payment of BDT 34,000.`);
  Q(1, `চলমান শিক্ষার্থীদের বার্ষিক সেশন চার্জ কত?`, `What is the annual session charge for continuing students?`,
    `চলমান শিক্ষার্থীদের জন্য এককালীন সেশন চার্জ ১৪,০০০ টাকা।`,
    `The session charge for continuing students is BDT 14,000.`);
  Q(1, `আবাসিক ভর্তির ক্ষেত্রে কি অতিরিক্ত ফি আছে?`, `Is there an extra fee for residential admission?`,
    `হ্যাঁ, আবাসিক ভর্তির ক্ষেত্রে অতিরিক্ত সংস্থাপন ফি ৫,০০০ টাকা যোগ হয়।`,
    `Yes, an additional establishment fee of BDT 5,000 is added for residential admission.`);
  Q(1, `শুধু হিফয স্কুলে ভর্তির ফি কত?`, `What is the admission fee for the Hifz school only?`,
    `শুধু হিফয স্কুলে ভর্তির ক্ষেত্রে এককালীন মাত্র ৫,০০০ টাকা ভর্তি ফি প্রযোজ্য।`,
    `For admission to the Hifz school only, a one-time admission fee of just BDT 5,000 applies.`);
  Q(1, `সাধারণ শাখার মাসিক টিউশন ফি কত?`, `What is the monthly tuition fee of the general section?`,
    `প্লে, কেজি ও প্রাথমিক স্তর (Play থেকে Class 5) এর জন্য মাসিক ২,৫০০ টাকা এবং মাধ্যমিক স্তর (Class 6 থেকে Class 9) এর জন্য মাসিক ৩,০০০ টাকা।`,
    `The monthly fee is BDT 2,500 for Play, KG and Primary (Play to Class 5), and BDT 3,000 for Secondary (Class 6 to Class 9).`);
  Q(1, `হিফয বিভাগের মাসিক ফি কত?`, `What are the monthly fees of the Hifz section?`,
    `নুরানি বিভাগ ১,৫০০ টাকা, নাযেরা বিভাগ ২,০০০ টাকা, সাফার আন নূর ২,৫০০ টাকা, পূর্ণাঙ্গ হিফয বিভাগ ৩,০০০ টাকা এবং তাখসিস বিভাগ ৫,০০০ টাকা (প্রতি মাসে)।`,
    `Nurani section BDT 1,500, Nazera section BDT 2,000, Safar an-Nur BDT 2,500, full Hifz section BDT 3,000, and Takhsis section BDT 5,000 (per month).`);
  Q(1, `মাসিক ফি কবে পরিশোধ করতে হয়?`, `When must the monthly fee be paid?`,
    `প্রতি মাসের ১ তারিখ থেকে ১০ তারিখের মধ্যে চলতি মাসের ফি পরিশোধ করতে হয়।`,
    `The fee for the current month must be paid between the 1st and the 10th of every month.`);
  Q(1, `নির্ধারিত তারিখের পর ফি দিলে কি জরিমানা আছে?`, `Is there a penalty for paying after the due date?`,
    `হ্যাঁ, নির্ধারিত তারিখের পর পরিশোধ করলে দৈনিক ৫০ টাকা হারে বিলম্ব জরিমানা প্রযোজ্য। এই অর্থ মানবকল্যাণ ও দরিদ্র-মেধাবী তহবিলে ব্যয় হয়।`,
    `Yes, paying after the due date attracts a late fee of BDT 50 per day. This amount is spent on the humanitarian and poor-meritorious students' fund.`);
  Q(1, `সেশন চার্জ কি কিস্তিতে দেওয়া যায়?`, `Can the session charge be paid in instalments?`,
    `হ্যাঁ, সেশন চার্জ সামার ও উইন্টার সেশনে ২ ভাগে ভাগ করে পরিশোধ করা যায়। চাইলে একসাথেও পরিশোধ করা যায়।`,
    `Yes, the session charge can be paid in 2 parts for the Summer and Winter sessions. It can also be paid in one go.`);
  Q(1, `ফি কোন কোন মাধ্যমে পরিশোধ করা যায়?`, `Through which channels can fees be paid?`,
    `সরাসরি স্কুলের হিসাব শাখা ছাড়াও ব্যাংক অ্যাকাউন্ট, বিকাশ, নগদ এবং স্কুলের নিজস্ব মোবাইল অ্যাপের মাধ্যমে ফি পরিশোধ করা যায়।`,
    `Besides the school accounts office, fees can be paid through a bank account, bKash, Nagad and the school's own mobile app.`);
  Q(1, `ভর্তিতে কোনো লুকানো চার্জ আছে কি?`, `Are there any hidden charges?`,
    `না। ইউকায় হিডেন চার্জমুক্ত স্বচ্ছ নীতি অনুসরণ করা হয়। বিজ্ঞানাগার, কম্পিউটার ল্যাব, প্লে-গ্রাউন্ড, প্রকাশনা ও প্রাথমিক চিকিৎসা সেবা সম্পূর্ণ ফ্রি।`,
    `No. UKA follows a transparent, hidden-charge-free policy. Science lab, computer lab, playground, publications and first-aid service are completely free.`);
  Q(1, `ইউকায় কী কী স্কলারশিপ বা ছাড়ের সুবিধা আছে?`, `What scholarships or discounts are available at UKA?`,
    `তিন ধরনের সুবিধা রয়েছে: (১) মেধাবী ও সুবিধাবঞ্চিত শিক্ষার্থীদের জন্য স্কলারশিপ, (২) একই পরিবারের একাধিক শিক্ষার্থীর জন্য সহোদর ছাড় (Sibling Discount), (৩) হিফযুল কুরআনে উল্লেখযোগ্য অংশ আত্মস্থকারীদের জন্য বিশেষ প্রণোদনা।`,
    `There are three kinds of benefits: (1) scholarships for meritorious and disadvantaged students, (2) a sibling discount when more than one child from the same family studies at UKA, and (3) a special incentive for students who have memorised a significant part of the Quran.`);
  Q(1, `স্কলারশিপ বা আর্থিক ছাড়ের জন্য কীভাবে আবেদন করব?`, `How do I apply for a scholarship or financial concession?`,
    `ভর্তি ফরম পূরণের সময় প্রয়োজনীয় তথ্য ও মেধার সনদপত্রসহ অধ্যক্ষ বরাবর লিখিত আবেদন করতে হয়।`,
    `At the time of filling in the admission form, submit a written application addressed to the Principal along with the necessary information and merit certificates.`);
  Q(1, `আবাসিক হোস্টেলের মাসিক ফি কত?`, `What is the monthly fee of the residential hostel?`,
    `বালক শাখার জন্য আবাসিক হোস্টেলের সর্বসাকুল্যে মাসিক প্যাকেজ ১৬,০০০ টাকা। এতে টিউশন ফি, খাবার, নাস্তা, প্রেপ ক্লাস, এসি ডরমিটরি সিট, মেডিকেল-খেলাধুলা ও ইউটিলিটি অন্তর্ভুক্ত।`,
    `For the boys' branch, the all-inclusive monthly residential hostel package is BDT 16,000. It covers tuition, meals, snacks, prep class, AC dormitory seat, medical and sports, and utilities.`);
  Q(1, `হোস্টেলের ১৬,০০০ টাকার খাতওয়ারি বিভাজন কী?`, `How is the BDT 16,000 hostel fee broken down?`,
    `একাডেমিক টিউশন ৩,০০০; পুষ্টিকর খাবার (৩ বেলা) ৪,০০০; পুষ্টিকর নাস্তা (২ বেলা) ১,৫০০; প্রেপ ক্লাস ২,০০০; হোস্টেল সিট ভাড়া (এসি ডরমিটরি) ৩,৫০০; মেডিকেল, খেলাধুলা ও শরীরচর্চা ১,০০০; ইউটিলিটি ও সার্বক্ষণিক সেবা ১,০০০ টাকা।`,
    `Academic tuition 3,000; nutritious meals (3 times) 4,000; nutritious snacks (2 times) 1,500; prep class 2,000; hostel seat rent (AC dormitory) 3,500; medical, sports and fitness 1,000; utilities and round-the-clock service 1,000 (all in BDT).`);

  /* ===================== 2. ACADEMICS ===================== */
  Q(2, `ইউকায় কোন শিক্ষাক্রম অনুসরণ করা হয়?`, `Which curriculum does UKA follow?`,
    `ইউকা বাংলাদেশ সরকারের জাতীয় শিক্ষাক্রম (National Curriculum) অনুসরণ করে এবং এর সাথে স্পোকেন ইংলিশ, কোরআনিক আরবি, আইসিটি ও নৈতিক শিক্ষা সমন্বিত করে।`,
    `UKA follows the National Curriculum of Bangladesh and integrates spoken English, Quranic Arabic, ICT and moral education with it.`);
  Q(2, `ইউকায় কোন কোন ভাষা শেখানো হয়?`, `Which languages are taught at UKA?`,
    `বাংলা, ইংরেজি ও কোরআনিক আরবি—এই তিন ভাষায় শোনা, বলা, পড়া ও লেখার দক্ষতা অর্জনে গুরুত্ব দেওয়া হয়।`,
    `Emphasis is placed on listening, speaking, reading and writing skills in three languages: Bangla, English and Quranic Arabic.`);
  Q(2, `প্রাইভেট টিউটর বা কোচিং কি প্রয়োজন হয়?`, `Do students need a private tutor or coaching?`,
    `না। ইউকার লক্ষ্য ক্লাসেই শতভাগ পড়া শেষ করা। স্কুলের নির্ধারিত ক্লাসের পর শিক্ষকদের তত্ত্বাবধানে প্রেপ ক্লাসে পড়া ও হোমওয়ার্ক সম্পন্ন করানো হয়, ফলে প্রাইভেট টিউটর বা কোচিংয়ের চাপ থাকে না।`,
    `No. UKA aims to complete 100% of the study in class. After regular classes, reading and homework are completed under teachers' supervision in prep classes, so there is no pressure for private tutors or coaching.`);
  Q(2, `মূল্যায়ন ও ফলাফল কীভাবে নির্ধারিত হয়?`, `How are assessment and results determined?`,
    `চূড়ান্ত ফলাফলে সেমিস্টার লিখিত পরীক্ষার ৮৫% এবং স্কুল-ভিত্তিক ধারাবাহিক মূল্যায়ন (SBA) এর ১৫% নম্বর যুক্ত হয়ে মোট ১০০% মূল্যায়ন করা হয়।`,
    `The final result combines 85% from the semester written examination and 15% from school-based continuous assessment (SBA), totalling 100%.`);
  Q(2, `ধারাবাহিক মূল্যায়ন (SBA) এ কী কী বিবেচনা করা হয়?`, `What is considered in continuous assessment (SBA)?`,
    `ক্লাসে নিয়মিত উপস্থিতি, ধারাবাহিক ক্লাস টেস্ট ও প্রতিদিনের পড়া, মাসিক প্রগ্রেস টেস্ট, মৌখিক/প্রেজেন্টেশন ও ভাইভা এবং ভাষা দক্ষতা, প্র্যাকটিক্যাল ও অ্যাসাইনমেন্ট।`,
    `Regular class attendance, continuous class tests and daily lessons, monthly progress tests, oral/presentation and viva, and language skills, practicals and assignments.`);
  Q(2, `অভিভাবক কীভাবে সন্তানের অগ্রগতি জানতে পারবেন?`, `How can parents follow their child's progress?`,
    `শিক্ষার্থীর নিয়মিত প্রগ্রেস রিপোর্ট অনলাইনে অভিভাবক পোর্টালে প্রকাশ করা হয় এবং প্রতি সেমিস্টারে শিক্ষক-অভিভাবক মতবিনিময় সভা অনুষ্ঠিত হয়।`,
    `Regular progress reports are published online on the parent portal, and a teacher-parent meeting is held every semester.`);
  Q(2, `ইউকার "১০টি অনন্য শিক্ষার ক্ষেত্র" কী কী?`, `What are UKA's "10 unique learning domains"?`,
    `ভাষা ও যোগাযোগ; গণিত ও যুক্তি; বিজ্ঞান ও প্রযুক্তি; ডিজিটাল প্রযুক্তি ও আইসিটি; পরিবেশ ও জলবায়ু; সমাজ ও বিশ্ব নাগরিকত্ব; জীবন ও জীবিকা; ধর্ম ও মূল্যবোধ; স্বাস্থ্য ও সুরক্ষা; শিল্প ও সংস্কৃতি।`,
    `Language & communication; mathematics & logic; science & technology; digital technology & ICT; environment & climate; society & global citizenship; life & livelihood; religion & values; health & safety; art & culture.`);
  Q(2, `ক্লাসরুমগুলো কেমন? সব ক্লাস কি এসি?`, `What are the classrooms like? Are all of them air-conditioned?`,
    `ক্যাম্পাসের শ্রেণিকক্ষ শতভাগ শীতাতপ নিয়ন্ত্রিত (১০০% এসি) এবং স্মার্টবোর্ড, মাল্টিমিডিয়া প্রজেকশন ও সিসিটিভি সুবিধাসম্পন্ন।`,
    `Classrooms are 100% air-conditioned and equipped with smartboards, multimedia projection and CCTV.`);
  Q(2, `বিজ্ঞান ল্যাবের ব্যবহারিক ক্লাস কখন থেকে শুরু হয়?`, `From which class do practical science lab classes begin?`,
    `৬ষ্ঠ শ্রেণি থেকে আধুনিক সায়েন্স ল্যাবে পদার্থ, রসায়ন ও জীববিজ্ঞানের ব্যবহারিক ক্লাস পরিচালিত হয়।`,
    `From Class 6, practical classes in physics, chemistry and biology are conducted in the modern science lab.`);
  Q(2, `কম্পিউটার ও আইসিটি শিক্ষা কীভাবে দেওয়া হয়?`, `How are computer and ICT education provided?`,
    `কম্পিউটার ল্যাবে কম্পিউটার লিটারেসি, টাইপিং, কোডিং ও প্রোগ্রামিংয়ের মৌলিক ধারণা এবং সাইবার সচেতনতা শেখানো হয়। ল্যাব ব্যবহারে আলাদা ফি নেই।`,
    `In the computer lab, students learn computer literacy, typing, basics of coding and programming, and cyber awareness. There is no separate lab fee.`);
  Q(2, `মাধ্যমিক স্তরে কোন কোন বিভাগ ও বিষয় রয়েছে?`, `Which streams and subjects are offered at the secondary level?`,
    `জাতীয় শিক্ষাক্রমের আলোকে বিজ্ঞান ও মানবিক বিভাগ। বাংলা, ইংরেজি, গণিত, পদার্থ-রসায়ন-জীববিজ্ঞান, তথ্য ও যোগাযোগ প্রযুক্তি, বাংলাদেশ ও বিশ্বপরিচয়, ইসলাম ও নৈতিক শিক্ষা এবং কৃষি/গার্হস্থ্য শিক্ষা রয়েছে।`,
    `Science and Humanities streams based on the National Curriculum, with Bangla, English, mathematics, physics-chemistry-biology, ICT, Bangladesh & Global Studies, Islam & moral education, and agriculture/home science.`);
  Q(2, `কোরআনিক আরবি কত শ্রেণি পর্যন্ত পড়ানো হয়?`, `Up to which class is Quranic Arabic taught?`,
    `৮ম শ্রেণি পর্যন্ত নূরানি তাজবীদ ও মৌলিক আরবি ব্যাকরণ বাধ্যতামূলকভাবে পড়ানো হয়, যাতে শিক্ষার্থীরা সালাত ও কুরআনের আয়াতের অর্থ বুঝতে পারে।`,
    `Nurani Tajweed and basic Arabic grammar are taught as compulsory subjects up to Class 8, so that students can understand the meaning of salah and Quranic verses.`);
  Q(2, `স্পোকেন ইংলিশ ও ভাষা ল্যাব কেমন?`, `What is the spoken English and language lab like?`,
    `ইউকা টেকনিক্যাল ইন্সটিটিউটের সহযোগিতায় শ্রেণিভিত্তিক স্পোকেন ইংলিশ, লিসেনিং ও প্রমিত উচ্চারণ অনুশীলন করানো হয়। ১ম শ্রেণি থেকেই ইংরেজি বলা ও শোনার নিবিড় চর্চা করা হয়।`,
    `With the cooperation of UKA Technical Institute, class-wise spoken English, listening and standard pronunciation practice is provided. Intensive speaking and listening practice begins from Class 1.`);
  Q(2, `"ড্রিম ডায়েরি" কী?`, `What is the "Dream Diary"?`,
    `ড্রিম ডায়েরি হলো প্রতিটি শিক্ষার্থীর আগ্রহ, দৈনিক অভ্যাস, আখলাক ও অগ্রগতি ট্র্যাক করার নিজস্ব ব্যবস্থা। এটি অভিভাবকের সাথে যৌথ পর্যালোচনা ও ক্যারিয়ার দিকনির্দেশনায় সহায়তা করে।`,
    `The Dream Diary is UKA's own system for tracking each student's interests, daily habits, character and progress. It supports joint review with parents and career guidance.`);
  Q(2, `শিক্ষার্থীদের নৈতিক ও ইসলামী শিক্ষা কীভাবে দেওয়া হয়?`, `How are moral and Islamic values taught?`,
    `কুরআন তিলাওয়াত, মাসনূন দু'আ, হাদিস পাঠ ও জামাতে সালাত আদায়ের নিয়মিত অনুশীলনের মাধ্যমে নৈতিক ও ইসলামী মূল্যবোধ গড়ে তোলা হয়।`,
    `Moral and Islamic values are built through regular practice of Quran recitation, masnoon duas, hadith study and offering salah in congregation.`);
  Q(2, `বালক ও বালিকা কি আলাদা ক্লাসে পড়ে?`, `Do boys and girls study in separate classes?`,
    `হ্যাঁ। ১ম থেকে ৯ম শ্রেণি পর্যন্ত বালক ও বালিকার জন্য সম্পূর্ণ পৃথক শ্রেণিকক্ষ, আলাদা ফ্লোর ও পৃথক শিক্ষক-তত্ত্বাবধায়ক দল রয়েছে।`,
    `Yes. From Class 1 to Class 9, boys and girls have completely separate classrooms, separate floors and dedicated teacher-supervisor teams.`);
  Q(2, `হাতের লেখা ও অনুশীলনের জন্য কী ব্যবস্থা আছে?`, `What arrangements exist for handwriting and practice?`,
    `হ্যান্ডরাইটিং ইমপ্রুভমেন্টের জন্য ইউকা পাবলিকেশনের নিজস্ব গবেষণাভিত্তিক অনুশীলন খাতা ব্যবহার করা হয়।`,
    `UKA Publications' own research-based practice workbooks are used for handwriting improvement.`);
  Q(2, `"মুখস্থনির্ভরতামুক্ত যোগ্যতাভিত্তিক পাঠদান" বলতে কী বোঝায়?`, `What does "competency-based, memorisation-free teaching" mean?`,
    `এর অর্থ হলো শিক্ষার্থী যেন ধারণা বুঝে শেখে—শুধু মুখস্থ করে নয়। ক্লাস টেস্ট, ভাইভা, প্র্যাকটিক্যাল ও প্রেজেন্টেশনের মাধ্যমে ধারণাগত স্পষ্টতা যাচাই করা হয়।`,
    `It means students learn by understanding concepts, not merely by rote. Conceptual clarity is checked through class tests, viva, practicals and presentations.`);

  /* ===================== 3. HIFZ ===================== */
  Q(3, `ইউকা হিফয স্কুলের বৈশিষ্ট্য কী?`, `What makes UKA Hifz School special?`,
    `এটি সাধারণ শিক্ষার সাথে কুরআন হিফযের সমন্বিত প্রতিষ্ঠান। সেমিস্টার সিস্টেমে চাপহীন ও বিজ্ঞানসম্মত পদ্ধতিতে হিফয করানো হয় এবং সম্পূর্ণ এসি পরিবেশে পাঠদান চলে।`,
    `It is an integrated institution that combines general education with Quran memorisation. Hifz is taught in a stress-free, scientific semester system in a fully air-conditioned environment.`);
  Q(3, `হিফয সম্পন্ন করতে কত সময় লাগে?`, `How long does it take to complete Hifz?`,
    `পূর্ণকালীন তাখসিস কোর্সে সর্বোচ্চ ২ থেকে ৩ বছরে হিফয সম্পন্ন করা সম্ভব। স্কুলের পড়ার সাথে সমন্বিত হিফয কোর্সে সাধারণ মেধার ক্ষেত্রে আনুমানিক ৪ থেকে ৬ বছর সময় লাগে।`,
    `In the full-time Takhsis course, Hifz can be completed in up to 2 to 3 years. In the Hifz course combined with school studies, it takes roughly 4 to 6 years for a student of average ability.`);
  Q(3, `হিফয স্কুলে কোন কোন বিভাগ রয়েছে?`, `Which departments exist in the Hifz school?`,
    `তিনটি প্রধান বিভাগ: (১) নুরানি ও নাযেরা বিভাগ, (২) সাফার আন নূর (আলোর সফর) এবং (৩) হিফয ও তাখসিস বিভাগ।`,
    `Three main departments: (1) Nurani and Nazera, (2) Safar an-Nur (Journey of Light), and (3) Hifz and Takhsis.`);
  Q(3, `নুরানি বিভাগের গ্রুপ এ, বি ও সি কী?`, `What are Groups A, B and C in the Nurani section?`,
    `মেধা ও গতি অনুযায়ী শিক্ষার্থীদের তিন গ্রুপে ভাগ করা হয়: গ্রুপ এ (প্রাথমিক—একদম গোড়া থেকে শুরু), গ্রুপ বি (মাঝারি—সাবলীল তিলাওয়াতের অনুশীলন) এবং গ্রুপ সি (উন্নত—দ্রুত নাযেরা শেষ করে হিফযে উন্নীত)।`,
    `Students are divided into three groups by ability and pace: Group A (beginners, starting from the basics), Group B (intermediate, practising fluent recitation) and Group C (advanced, finishing Nazera quickly and moving up to Hifz).`);
  Q(3, `সাফার আন নূর (আলোর সফর) কী?`, `What is Safar an-Nur (Journey of Light)?`,
    `এটি ৩ বছরের কোর্স, যেখানে সম্পূর্ণ কুরআন ১০ বার নাযেরা খতম, ১০টি বরকতময় সূরা, জীবনঘনিষ্ঠ ৪০ হাদিস ও অর্থসহ সালাত শেখানো হয়। যাদের পূর্ণ হাফেয হওয়া কষ্টসাধ্য, তাদের জন্য এটি উপযোগী।`,
    `It is a 3-year course covering 10 complete Nazera recitations of the Quran, 10 blessed surahs, 40 life-oriented hadith and salah with meaning. It suits students for whom becoming a full hafiz is difficult.`);
  Q(3, `তাখসিস বিভাগ কী?`, `What is the Takhsis department?`,
    `তাখসিস হলো পূর্ণকালীন বিশেষ হিফয কোর্স, যেখানে অতিরিক্ত একাডেমিক চাপ ছাড়াই ২-৩ বছরে হিফয সম্পন্ন করার লক্ষ্য থাকে। এতে বেসিক বাংলা, ইংরেজি ও গণিত, ৪০ হাদিস ও কুরআনিক আরবি ব্যাকরণও থাকে।`,
    `Takhsis is a full-time specialised Hifz course aiming to complete Hifz in 2-3 years without extra academic pressure. It also includes basic Bangla, English and mathematics, 40 hadith and Quranic Arabic grammar.`);
  Q(3, `হিফযের পাশাপাশি কি সাধারণ পড়াশোনা চলে?`, `Does general education continue alongside Hifz?`,
    `হ্যাঁ। প্লে থেকে ৯ম শ্রেণি পর্যন্ত বাংলা, ইংরেজি, গণিত, বিজ্ঞান ও কম্পিউটার সহ একাডেমিক পড়াশোনা অক্ষুণ্ণ রেখে হিফযের রুটিন সাজানো হয়, যাতে হিফয শেষে শিক্ষার্থী জেনারেল ক্লাসে পিছিয়ে না পড়ে।`,
    `Yes. From Play to Class 9, the Hifz routine is designed to keep academics (Bangla, English, mathematics, science and computer) intact, so that students do not fall behind in general classes after Hifz.`);
  Q(3, `হিফযের সাথে কুরআনের অর্থ কি শেখানো হয়?`, `Is the meaning of the Quran taught along with memorisation?`,
    `হ্যাঁ। মুখস্থ করার পাশাপাশি কুরআনের অর্থ, সংক্ষিপ্ত কুরআনিক শব্দার্থ ও জীবনঘনিষ্ঠ তাদাব্বুর শেখানো হয়, যাতে শিক্ষার্থী কুরআনের বার্তার সাথে আত্মিক সম্পর্ক গড়তে পারে।`,
    `Yes. Along with memorisation, the meaning of the Quran, brief Quranic vocabulary and practical tadabbur (reflection) are taught so that students build a spiritual connection with its message.`);
  Q(3, `হিফয স্কুলের ৫টি কোর্স ও সময়কাল কী?`, `What are the 5 courses of the Hifz school and their durations?`,
    `কোর্স ০১ নুরানি ও জেনারেল (আনুমানিক ৬-৯ মাস); কোর্স ০২ নাযেরা ও জেনারেল (৯-১২ মাস); কোর্স ০৩ হিফয ও জেনারেল (৪-৬ বছর); কোর্স ০৪ সাফার আন নূর (৩ বছর); কোর্স ০৫ নিবিড় বিশেষ হিফয বা তাখসিস (২-৩ বছর)।`,
    `Course 1 Nurani & General (about 6-9 months); Course 2 Nazera & General (9-12 months); Course 3 Hifz & General (4-6 years); Course 4 Safar an-Nur (3 years); Course 5 Intensive special Hifz or Takhsis (2-3 years).`);
  Q(3, `হিফয ক্যালকুলেটরে কীভাবে লক্ষ্যমাত্রা নির্ধারণ করা হয়?`, `How does the Hifz calculator set a target?`,
    `৯,০০০ লাইনের কুরআন মুখস্থের জন্য বছরে ২৬৫ কর্মদিবস ধরে হিসাব করা হয়। যেমন ৩ বছরের স্ট্যান্ডার্ড লক্ষ্যে মোট ৭৯৫ কর্মদিবস এবং প্রতিদিন গড়ে প্রায় ১২ লাইন (প্রায় ১ পৃষ্ঠা) হিফয করতে হয়। এটি একটি গড় হিসাব মাত্র।`,
    `The calculation is based on 9,000 lines of the Quran and 265 working days a year. For example, a standard 3-year target means 795 working days and about 12 lines (roughly 1 page) of new memorisation per day. This is only an average estimate.`);
  Q(3, `হিফয স্কুলে কি আবাসিক ও অনাবাসিক উভয় ব্যবস্থা আছে?`, `Does the Hifz school offer both residential and day options?`,
    `হ্যাঁ, আবাসিক ও অনাবাসিক (ডে-কেয়ার) উভয় ব্যবস্থাই রয়েছে। সুবিধাজনক সময়ে পাঠদানের জন্য মর্নিং শিফট ও ডে শিফট পরিচালিত হয়।`,
    `Yes, both residential and day-care options are available. Morning and day shifts run so that students can attend at a convenient time.`);
  Q(3, `হিফয স্কুলের ইউনিফর্ম কী?`, `What is the uniform of the Hifz school?`,
    `নুরানি, নাযেরা ও হিফয জেনারেল শাখায় সায়ান কালার শেরওয়ানি/পাঞ্জাবি, সাদা টুপি ও ডার্ক সায়ান কালার প্যান্ট/পাজামা। পূর্ণকালীন তাখসিস বিভাগে সাদা পাঞ্জাবি, সাদা পাজামা ও সাদা টুপি।`,
    `In the Nurani, Nazera and Hifz general sections: a cyan sherwani/panjabi, white cap and dark cyan pants/pyjamas. In the full-time Takhsis section: white panjabi, white pyjamas and white cap.`);
  Q(3, `হিফয শিক্ষকদের যোগ্যতা ও শিক্ষক-শিক্ষার্থী অনুপাত কেমন?`, `What are the qualifications of Hifz teachers, and what is the student ratio?`,
    `হিফয বিভাগ অভিজ্ঞ হাফেয শিক্ষকদের দ্বারা পরিচালিত। প্রতিটি শিক্ষকের অধীনে সর্বোচ্চ ১০-১২ জন শিক্ষার্থী থাকেন, যাতে সার্বক্ষণিক সরাসরি মাখরাজ পরীক্ষা করা সম্ভব হয়।`,
    `The Hifz section is run by experienced hafiz teachers. Each teacher has at most 10-12 students so that makhraj can be checked directly and continuously.`);
  Q(3, `হিফয শাখায় কি ছেলে ও মেয়ে উভয়ই পড়তে পারে?`, `Can both boys and girls study in the Hifz section?`,
    `হ্যাঁ। বালক ও বালিকা শিক্ষার্থীদের জন্য সম্পূর্ণ পৃথক শ্রেণিকক্ষ, আলাদা ওয়াশরুম ও ডেডিকেটেড শিক্ষক-শিক্ষিকা প্যানেল রয়েছে।`,
    `Yes. Boys and girls have completely separate classrooms, separate washrooms and dedicated teacher panels.`);
  Q(3, `হিফয শিক্ষার্থীর অগ্রগতি কীভাবে ট্র্যাক করা হয়?`, `How is a Hifz student's progress tracked?`,
    `ইউকা পাবলিকেশনের হিফয ডায়েরি ও প্রগ্রেস রিপোর্টে নতুন ছবক, সাত ছবক ও আমোখতা (রিভিশন) এর দৈনিক ও মাসিক ট্র্যাকিং করা হয়।`,
    `UKA Publications' Hifz diary and progress report track the new lesson, seven lessons and amokhta (revision) daily and monthly.`);

  /* ===================== 4. HOSTEL ===================== */
  Q(4, `ইউকা হোস্টেলের প্রধান সুবিধাগুলো কী?`, `What are the main facilities of the UKA hostel?`,
    `১০০% এসি ডরমিটরি, সার্বক্ষণিক হাউস মাস্টার তত্ত্বাবধান, ৩ বেলা পুষ্টিকর খাবার ও নাস্তা, সুপারভাইজড প্রেপ ক্লাস, সিসিটিভি নিরাপত্তা, প্লে-গ্রাউন্ড, কম্পিউটার ও ম্যাগাজিন পাঠ, অভিভাবকের সাথে ফোন/ভিডিও কল এবং ধর্মীয় অনুশাসন চর্চা—মোট ১২টি সুবিধা।`,
    `100% AC dormitory, round-the-clock house master supervision, nutritious meals and snacks, supervised prep classes, CCTV security, playground, computer and magazine reading, phone/video calls with parents, and religious discipline—12 facilities in total.`);
  Q(4, `হোস্টেলে খাবার ও স্বাস্থ্য সুরক্ষা কেমন?`, `What are the food and health arrangements in the hostel?`,
    `অভিজ্ঞ শেফ দ্বারা স্বাস্থ্যসম্মতভাবে ৩ বেলা পুষ্টিকর খাবার ও ২ বেলা হালকা নাস্তা পরিবেশন করা হয়। পানি বিশুদ্ধকরণ ফিল্টার এবং ডাক্তার অন-কল সুবিধা রয়েছে।`,
    `Nutritious meals three times a day and light snacks twice a day are served hygienically, prepared by experienced chefs. A water purification filter and a doctor on call are available.`);
  Q(4, `ইউকার ৪টি হাউস কী কী?`, `What are UKA's 4 houses?`,
    `বালক শাখায় শাহ মখদুম হাউস (লাল) ও খানজাহান আলী হাউস (হলুদ); বালিকা শাখায় রাবেয়া বসরী (রহ.) হাউস (সবুজ) ও বেগম রোকেয়া হাউস (আকাশি নীল)।`,
    `In the boys' branch: Shah Makhdum House (red) and Khan Jahan Ali House (yellow). In the girls' branch: Rabeya Basri (R.) House (green) and Begum Rokeya House (sky blue).`);
  Q(4, `হাউস ব্যবস্থার উদ্দেশ্য কী?`, `What is the purpose of the house system?`,
    `শিক্ষার্থীদের নেতৃত্ব গুণ, পারস্পরিক সহমর্মিতা, সৃজনশীল প্রতিযোগিতা ও চারিত্রিক শৃঙ্খলা বিকাশে বালক ও বালিকা শাখায় ৪টি হাউস পরিচালিত হয়। আবাসিক ও অনাবাসিক সকল শিক্ষার্থী কোনো না কোনো হাউসের অন্তর্ভুক্ত।`,
    `Four houses run in the boys' and girls' branches to develop leadership, mutual empathy, creative competition and character discipline. Both residential and day students belong to a house.`);
  Q(4, `"Champion House Trophy" কীভাবে নির্ধারিত হয়?`, `How is the "Champion House Trophy" decided?`,
    `শৃঙ্খলা, রুম ও হাউস পরিচ্ছন্নতা, অ্যাকাডেমিক ফলাফল, কো-কারিকুলার কার্যক্রম, বিতর্ক, কারাতে ও খেলাধুলায় অংশগ্রহণের ভিত্তিতে নিয়মিত পয়েন্ট যুক্ত হয়। শিক্ষাবর্ষের শেষে সর্বোচ্চ পয়েন্টধারী হাউসকে ট্রফি দেওয়া হয়।`,
    `Points are added regularly for discipline, room and house cleanliness, academic results, co-curricular activities, debate, karate and sports. At the end of the academic year, the house with the highest points receives the trophy.`);
  Q(4, `হোস্টেলে অভিভাবক কখন সন্তানের সাথে দেখা করতে পারেন?`, `When can parents meet their child at the hostel?`,
    `পাঠাভ্যাসে একাগ্রতা বজায় রাখতে প্রতি মাসের নির্ধারিত শুক্রবার সাক্ষাৎ অনুমোদিত। জরুরি প্রয়োজনে সংশ্লিষ্ট হাউস মাস্টার বা আবাসিক ইন-চার্জের বিশেষ পূর্বানুমতি লাগে।`,
    `To keep students focused on study, meetings are allowed on a designated Friday each month. In an emergency, prior special permission from the house master or residential in-charge is needed.`);
  Q(4, `হোস্টেলে থাকা সন্তানের সাথে ফোন বা ভিডিও কলে কথা বলা যায় কি?`, `Can parents talk to their child by phone or video call?`,
    `হ্যাঁ, নির্ধারিত সময়ে পিতা-মাতা ফোন ও ভিডিও কলে সন্তানের সাথে কথা বলতে পারেন।`,
    `Yes, parents can talk to their child by phone and video call at the scheduled times.`);
  Q(4, `গেট পাস ও ক্যাম্পাসের বাইরে যাওয়ার নিয়ম কী?`, `What are the rules for gate passes and leaving the campus?`,
    `সাময়িক ছুটির ক্ষেত্রে প্রাতিষ্ঠানিক 'গেট পাস' এবং বৈধ অভিভাবকের সরাসরি উপস্থিতি বাধ্যতামূলক। গেট পাস ছাড়া কোনো শিক্ষার্থীকে ক্যাম্পাসের বাইরে যেতে দেওয়া হয় না।`,
    `For temporary leave, an official 'gate pass' and the physical presence of a legal guardian are mandatory. No student is allowed to leave the campus without a gate pass.`);
  Q(4, `হোস্টেলের নিরাপত্তা ব্যবস্থা কেমন?`, `How is security arranged in the hostel?`,
    `সিসিটিভি ক্যামেরার মাধ্যমে ২৪ ঘণ্টা কেন্দ্রীয় মনিটরিং এবং কঠোর ৩-স্তরের গেট পাস ব্যবস্থা রয়েছে।`,
    `There is 24-hour central monitoring through CCTV cameras and a strict 3-level gate pass system.`);
  Q(4, `হোস্টেলে প্রেপ ক্লাস কী?`, `What is a prep class in the hostel?`,
    `ক্লাসের পড়া ক্লাসেই শতভাগ প্রস্তুত করতে শিক্ষকদের তত্ত্বাবধানে প্রিপারেটরি (প্রেপ) ক্লাস হয়। এতে গৃহশিক্ষক বা প্রাইভেট কোচিংয়ের প্রয়োজন হয় না।`,
    `Preparatory (prep) classes are held under teachers' supervision so that lessons are fully prepared in school. No home tutor or private coaching is needed.`);
  Q(4, `হোস্টেলে কেমন ধর্মীয় অনুশাসন ও চরিত্র গঠনের ব্যবস্থা আছে?`, `What religious discipline and character building exist in the hostel?`,
    `সালাত, মাসনূন দু'আ ও আদর্শিক অনুশাসন চর্চায় হাউস মাস্টারগণ সার্বক্ষণিক নজর রাখেন। উন্নত শিষ্টাচার, বড়দের প্রতি সম্মান ও মানবিক গুণাবলি গঠনেও বিশেষ পরিচর্যা করা হয়।`,
    `House masters closely supervise the practice of salah, masnoon duas and ideal discipline. Special care is also taken to build good manners, respect for elders and humane qualities.`);
  Q(4, `হোস্টেলের কক্ষ কেমন এবং বিনোদনের কী ব্যবস্থা আছে?`, `What are the hostel rooms like, and what recreation is provided?`,
    `কক্ষগুলো ১০০% শীতাতপ নিয়ন্ত্রিত ও পরিচ্ছন্ন, ব্যক্তিগত আরামদায়ক বেডিংসহ। বিনোদনের জন্য নিজস্ব প্লে-গ্রাউন্ডে ইনডোর-আউটডোর খেলাধুলা, কম্পিউটার, ম্যাগাজিন ও অনুমোদিত তথ্যচিত্র রয়েছে।`,
    `Rooms are 100% air-conditioned and clean with comfortable personal bedding. Recreation includes indoor and outdoor games on the playground, computers, magazines and approved documentaries.`);
  Q(4, `হোস্টেলে কি মেয়েরাও থাকতে পারে?`, `Can girls also stay in the hostel?`,
    `প্রকাশিত আবাসিক ফি কাঠামো বালক শাখার জন্য। বালিকা শাখার আবাসিক সুবিধা ও আসনের তথ্য জানতে অনুগ্রহ করে হেল্পলাইনে যোগাযোগ করুন।`,
    `The published residential fee structure is for the boys' branch. For details of residential facilities and seats for girls, please contact the helpline.`);

  /* ===================== 5. TRANSPORT ===================== */
  Q(5, `ইউকার কী কী ধরনের পরিবহন আছে?`, `What kinds of transport does UKA have?`,
    `শিক্ষার্থীদের নিয়মিত যাতায়াতের জন্য পরিবেশবান্ধব ই-বাস (E-Bus) রয়েছে। এছাড়া জাতীয় ইভেন্ট, প্রতিযোগিতা ও অফিসিয়াল কাজের জন্য একটি সুপরিসর প্রাতিষ্ঠানিক মাইক্রোবাস রয়েছে।`,
    `For students' daily travel there is an eco-friendly E-Bus. In addition, a spacious institutional microbus is used for national events, competitions and official work.`);
  Q(5, `স্কুল পরিবহন কোন কোন এলাকায় সার্ভিস দেয়?`, `Which areas does the school transport serve?`,
    `বনশ্রী (ব্লক এ থেকে এম), দক্ষিণ বনশ্রী, আফতাবনগর, রামপুরা ব্রিজ, খিলগাঁও (তিলপাপাড়া, গোড়ান), মালিবাগ ও শান্তিনগর এবং মধ্য ও দক্ষিণ বাড্ডা এলাকায় পরিবহন সার্ভিস রয়েছে।`,
    `Transport is available in Banasree (Blocks A to M), South Banasree, Aftabnagar, Rampura Bridge, Khilgaon (Tilpapara, Goran), Malibagh and Shantinagar, and Middle and South Badda.`);
  Q(5, `পরিবহনের মাসিক ভাড়া কীভাবে নির্ধারিত হয়?`, `How is the monthly transport fare calculated?`,
    `ই-বাসে প্রথম ১ কি.মি. দূরত্বের জন্য মাসিক ১,৫০০ টাকা এবং পরবর্তী প্রতি কি.মি. এর জন্য ৫০০ টাকা হারে অতিরিক্ত ভাড়া যুক্ত হয়।`,
    `On the E-Bus, the monthly fare is BDT 1,500 for the first 1 km, plus BDT 500 for every additional km.`);
  Q(5, `দূরত্ব অনুযায়ী মাসিক ভাড়ার উদাহরণ কী?`, `What are example monthly fares by distance?`,
    `১ কি.মি. = ১,৫০০; ২ কি.মি. = ২,০০০; ৩ কি.মি. = ২,৫০০; ৪ কি.মি. = ৩,০০০; ৫ কি.মি. = ৩,৫০০; ৬ কি.মি. = ৪,০০০ টাকা। ওয়েবসাইটের পরিবহন পেজে ক্যালকুলেটর রয়েছে।`,
    `1 km = BDT 1,500; 2 km = 2,000; 3 km = 2,500; 4 km = 3,000; 5 km = 3,500; 6 km = 4,000. A fare calculator is available on the website's transport page.`);
  Q(5, `ই-বাস প্রধানত কাদের জন্য?`, `Who is the E-Bus mainly for?`,
    `ক্যাম্পাস থেকে দুই কিলোমিটারের মধ্যে অবস্থানরত শিক্ষার্থীরা প্রধানত ই-বাসে নিরাপদে আসা-যাওয়া করে।`,
    `Students living within two kilometres of the campus mainly travel safely by the E-Bus.`);
  Q(5, `পরিবহন ভাড়া কখন ও কীভাবে পরিশোধ করতে হয়?`, `When and how is the transport fare paid?`,
    `মাসিক টিউশন ফি-র সাথে প্রতি মাসের ১ থেকে ১০ তারিখের মধ্যে অগ্রিম পরিশোধ করতে হয়। বিকাশ/নগদ বা স্কুল বুথের মাধ্যমে পরিশোধ করা যায়।`,
    `It is paid in advance along with the monthly tuition fee between the 1st and 10th of each month, via bKash/Nagad or the school booth.`);
  Q(5, `ছোট বাচ্চাদের নিরাপত্তার দায়িত্ব কার?`, `Who is responsible for the safety of young children on the bus?`,
    `প্রতিটি ট্রিপে চালকের পাশাপাশি আয়া ও বয় উপস্থিত থাকেন। তারা শিশুদের হাত ধরে গাড়িতে ওঠানো, নিরাপদে বসানো এবং ড্রপ পয়েন্টে অভিভাবকের হাতে পৌঁছে দেওয়ার দায়িত্ব পালন করেন।`,
    `An aya and a boy accompany the driver on every trip. They help children board by hand, seat them safely, and hand them over to the guardian at the drop point.`);
  Q(5, `পরিবহনে সুরক্ষার জন্য আর কী ব্যবস্থা আছে?`, `What other safety measures are there in transport?`,
    `জিপিএস ট্র্যাকিং, অভিজ্ঞ চালক ও সিটবেল্ট নিশ্চিতকরণ রয়েছে। অভিভাবক ছাড়া অন্য কারও হাতে শিক্ষার্থীকে হস্তান্তর করা হয় না।`,
    `GPS tracking, experienced drivers and seat-belt checks are in place. A student is never handed over to anyone other than the guardian.`);
  Q(5, `পরিবহন সেবার জন্য আবেদন কীভাবে করব?`, `How do I apply for the transport service?`,
    `৪ ধাপে: (১) ক্যাম্পাস অফিস থেকে পরিবহন আবেদন ফরম সংগ্রহ বা অনলাইনে আবেদন, (২) পিক-আপ পয়েন্ট নির্ধারণ, (৩) পরিবহন ইন-চার্জ কর্তৃক আসন ও সময়সূচি নিশ্চিতকরণ, (৪) পরিবহন ব্যাজ ও বাস আইডি কার্ড গ্রহণ এবং চালক-আয়ার ফোন নম্বর প্রাপ্তি।`,
    `In 4 steps: (1) collect the transport form from the campus office or apply online, (2) fix the pick-up point, (3) the transport in-charge confirms the seat and schedule, (4) receive the transport badge and bus ID card along with the driver's and aya's phone numbers.`);
  Q(5, `নির্ধারিত সময়ে গাড়িতে পৌঁছাতে না পারলে কী হবে?`, `What if a student cannot reach the vehicle on time?`,
    `অভিভাবক নির্দিষ্ট সময়ে নির্দিষ্ট স্থানে শিক্ষার্থীকে গাড়িতে তুলে দেবেন। পৌঁছাতে না পারলে চালককে আগেই জানাতে হবে; অন্যথায় শিক্ষার্থী গাড়িতে আসতে না পারলে কর্তৃপক্ষ দায়ী থাকবে না।`,
    `Guardians should put the student on the vehicle at the fixed time and place. If the student cannot reach it, the driver must be informed beforehand; otherwise the authority is not responsible.`);
  Q(5, `যান্ত্রিক ত্রুটিতে গাড়ি না চললে কী হয়?`, `What happens if the vehicle cannot run due to a mechanical fault?`,
    `কর্তৃপক্ষ আগেই অভিভাবককে অবহিত করবেন এবং ওই দিন অভিভাবক নিজ দায়িত্বে শিক্ষার্থীকে আনা-নেওয়া করবেন।`,
    `The authority will inform the guardian in advance, and on that day the guardian brings and takes the student at their own responsibility.`);
  Q(5, `প্রাতিষ্ঠানিক মাইক্রোবাস কী কাজে ব্যবহৃত হয়?`, `What is the institutional microbus used for?`,
    `জাতীয় বিভিন্ন ইভেন্ট ও প্রতিযোগিতায় শিক্ষার্থীদের নিয়ে যাওয়া, অফিসিয়াল কাজ এবং শিক্ষকদের বিভিন্ন প্রাতিষ্ঠানিক কাজে মাইক্রোবাসটি ব্যবহৃত হয়।`,
    `The microbus is used to take students to national events and competitions, for official work, and for teachers' institutional tasks.`);

  /* ===================== 6. CAMPUS ===================== */
  Q(6, `ক্যাম্পাস ভবনটি কেমন?`, `What is the campus building like?`,
    `বনশ্রীতে ইউকার নিজস্ব ১০ তলা আধুনিক স্থায়ী ক্যাম্পাস ভবন রয়েছে, যেখানে শ্রেণিকক্ষ, ল্যাব, লাইব্রেরি, ইবাদত হল ও অডিটোরিয়াম রয়েছে।`,
    `UKA has its own modern 10-storey permanent campus building in Banasree, with classrooms, labs, a library, a prayer hall and an auditorium.`);
  Q(6, `ক্যাম্পাসের প্রধান সুযোগ-সুবিধাগুলো কী?`, `What are the main campus facilities?`,
    `স্মার্ট ডিজিটাল ক্লাসরুম, বিজ্ঞানাগার, আইসিটি ও কম্পিউটার ল্যাব, লাইব্রেরি ও রিডিং কর্নার, কেন্দ্রীয় নামায হল ও ওজুখানা, ইনডোর স্পোর্টস ও কারাতে জোন, অডিটোরিয়াম এবং ক্যাফেটেরিয়া।`,
    `Smart digital classrooms, science laboratory, ICT and computer lab, library and reading corner, central prayer hall and wudu area, indoor sports and karate zone, auditorium and cafeteria.`);
  Q(6, `ক্যাম্পাসের নিরাপত্তা ব্যবস্থা কেমন?`, `How is campus security arranged?`,
    `প্রতিটি ক্লাসরুম, করিডোর ও গেট ২৪/৭ সিসিটিভি ক্যামেরায় কেন্দ্রীয়ভাবে মনিটর করা হয়। নিবন্ধিত অভিভাবক বা অনুমতি ছাড়া বহিরাগতের প্রবেশ নিষেধ।`,
    `Every classroom, corridor and gate is centrally monitored by 24/7 CCTV cameras. Outsiders are not allowed to enter without registration or permission.`);
  Q(6, `জরুরি চিকিৎসার কী ব্যবস্থা আছে?`, `What emergency medical arrangements exist?`,
    `ক্যাম্পাসে ফার্স্ট এইড কর্নার রয়েছে এবং জরুরি প্রয়োজনে নিকটস্থ হাসপাতালের সাথে সার্বক্ষণিক যোগাযোগ রাখা হয়। প্রাথমিক চিকিৎসা সেবা ফ্রি।`,
    `The campus has a first-aid corner and keeps constant contact with the nearest hospital for emergencies. First-aid service is free.`);
  Q(6, `লোডশেডিং হলে কি ক্লাস ব্যাহত হয়?`, `Are classes disrupted during load-shedding?`,
    `না। লোডশেডিংমুক্ত পাঠদানের জন্য ক্যাম্পাসে স্বয়ংক্রিয় পাওয়ার ব্যাকআপ জেনারেটর রয়েছে।`,
    `No. The campus has an automatic power-backup generator to keep teaching free from load-shedding.`);
  Q(6, `ক্যাম্পাসের খাবার ও পানির ব্যবস্থা কেমন?`, `What are the food and water arrangements on campus?`,
    `নিজস্ব পরিচ্ছন্ন ফুড জোন ও স্বাস্থ্যসম্মত ক্যাফেটেরিয়া রয়েছে। প্রতিটি ফ্লোরে আরও (RO) ফিল্টারের বিশুদ্ধ পানির স্টেশন আছে। বাইরের খোলা ও জাঙ্কফুড নিষিদ্ধ।`,
    `There is a clean food zone and a hygienic cafeteria. Every floor has a pure-water station with an RO filter. Outside open food and junk food are not allowed.`);
  Q(6, `ক্যাম্পাসে নামাযের ব্যবস্থা আছে কি?`, `Is there a prayer facility on campus?`,
    `হ্যাঁ, সুপ্রশস্ত কার্পেটেড নামায হল ও আধুনিক ওজুখানা রয়েছে, যেখানে জোহরের সালাত জামাতে আদায় ও মাসনূন দোয়া প্রশিক্ষণ হয়।`,
    `Yes, there is a spacious carpeted prayer hall and a modern wudu area where the Zuhr prayer is offered in congregation and masnoon dua training takes place.`);
  Q(6, `লাইব্রেরিতে কী কী বই আছে?`, `What books does the library hold?`,
    `কুরআনিক রেফারেন্স, ইসলামিক জীবনী, দেশি-বিদেশি শিশুতোষ সাহিত্য, অলিম্পিয়াড সহায়িকা ও রেফারেন্স গ্রন্থ। হিফয বিভাগের লাইব্রেরিতে তাফসির, হাদিস গ্রন্থ ও আরবি অভিধানও রয়েছে।`,
    `Quranic references, Islamic biographies, Bangladeshi and foreign children's literature, Olympiad guides and reference books. The Hifz section's library also has tafsir, hadith books and Arabic dictionaries.`);
  Q(6, `অডিটোরিয়ামে কী কী অনুষ্ঠান হয়?`, `What events are held in the auditorium?`,
    `বিতর্ক প্রতিযোগিতা, ক্বিরাত মাহফিল, বিজ্ঞান মেলা ও অভিভাবক সমাবেশের জন্য সাউন্ড-প্রুফ মাল্টিমিডিয়া হল রয়েছে।`,
    `A sound-proof multimedia hall is available for debate competitions, qirat gatherings, science fairs and parent assemblies.`);
  Q(6, `ইনডোর খেলাধুলার কী সুবিধা আছে?`, `What indoor sports facilities are available?`,
    `ইনডোর স্পোর্টস জোনে টেবিল টেনিস, দাবা, ইনডোর ফিটনেস কর্নার এবং কারাতে প্রশিক্ষণের ব্যবস্থা রয়েছে।`,
    `The indoor sports zone offers table tennis, chess, an indoor fitness corner and karate training.`);
  Q(6, `ক্যাম্পাসে আসা-যাওয়া কতটা সহজ?`, `How easy is it to reach the campus?`,
    `ক্যাম্পাস বনশ্রী মেইন এভিনিউয়ের কাছে। রামপুরা ব্রিজ, আফতাবনগর সংযোগ সড়ক বা খিলগাঁও হয়ে সরাসরি বনশ্রী মেইন এভিনিউ ধরে পৌঁছানো যায়। এছাড়া স্কুলের নিজস্ব পরিবহন সার্ভিস রয়েছে।`,
    `The campus is close to Banasree Main Avenue. You can reach it via Rampura Bridge, the Aftabnagar connecting road or Khilgaon, directly along Banasree Main Avenue. The school also has its own transport service.`);
  Q(6, `অভিভাবকরা কখন ক্যাম্পাস পরিদর্শনে আসতে পারেন?`, `When can parents visit the campus?`,
    `শনিবার থেকে বৃহস্পতিবার সকাল ৮:০০ থেকে বিকাল ৪:০০ পর্যন্ত অভিভাবকগণ ভর্তি ডেস্ক, ক্লাসরুম ও অবকাঠামো সরাসরি ঘুরে দেখতে পারেন।`,
    `Parents can visit the admission desk, classrooms and facilities from Saturday to Thursday, 8:00 AM to 4:00 PM.`);
  Q(6, `ক্যাম্পাস কি ধূমপানমুক্ত ও শৃঙ্খলাপরায়ণ?`, `Is the campus smoke-free and disciplined?`,
    `হ্যাঁ, ইউকা একটি শৃঙ্খলাপরায়ণ, মার্জিত ও ধূমপানমুক্ত সুরক্ষিত ক্যাম্পাস।`,
    `Yes, UKA is a disciplined, decent and smoke-free secure campus.`);

  /* ===================== 7. CO-CURRICULAR & PUBLICATIONS ===================== */
  Q(7, `ইউকা কারাতে ক্লাব কী?`, `What is the UKA Karate Club?`,
    `ইউকা কারাতে ক্লাব সার্টিফাইড ব্ল্যাক বেল্ট ইনস্ট্রাক্টরের তত্ত্বাবধানে শারীরিক সক্ষমতা, আত্মরক্ষা, শৃঙ্খলা ও আত্মবিশ্বাস গড়ে তোলার প্রশিক্ষণ দেয়।`,
    `The UKA Karate Club trains students in physical fitness, self-defence, discipline and confidence under certified black-belt instructors.`);
  Q(7, `কারাতে প্রশিক্ষণে কি ছেলে-মেয়ের জন্য আলাদা ব্যাচ আছে?`, `Are there separate karate batches for boys and girls?`,
    `হ্যাঁ। অভিজ্ঞ পুরুষ ও নারী ব্ল্যাক বেল্ট ইনস্ট্রাক্টরের তত্ত্বাবধানে বালক ও বালিকাদের জন্য সম্পূর্ণ পৃথক ও নিরাপদ ব্যাচ রয়েছে।`,
    `Yes. Completely separate and safe batches exist for boys and girls under experienced male and female black-belt instructors.`);
  Q(7, `কারাতেতে বেল্ট গ্রেডিং কীভাবে হয়?`, `How does belt grading work in karate?`,
    `ধাপে ধাপে হোয়াইট বেল্ট (সাদা), ইয়েলো বেল্ট (হলুদ), গ্রিন বেল্ট (সবুজ), ব্রাউন বেল্ট (বাদামি) এবং সর্বশেষ ব্ল্যাক বেল্ট অর্জন করা হয়।`,
    `Students progress step by step through White, Yellow, Green and Brown belts, and finally earn the Black Belt.`);
  Q(7, `কারাতে ক্লাবে কী কী কোর্স চলমান?`, `Which courses run in the karate club?`,
    `তিনটি কোর্স: (১) প্রাথমিক কারাতে প্রশিক্ষণ, (২) বেসিক কারাতে প্রশিক্ষণ (কাতা, ব্লক, কালার বেল্ট গ্রেডিং), (৩) সেলফ-ডিফেন্স প্রশিক্ষণ।`,
    `Three courses: (1) elementary karate training, (2) basic karate training (kata, blocks, colour-belt grading), (3) self-defence training.`);
  Q(7, `ইউকা কালচারাল একাডেমির বিভাগগুলো কী কী?`, `What are the departments of UKA Cultural Academy?`,
    `তিনটি প্রধান বিভাগ: (১) সংগীত বিভাগ, (২) আবৃত্তি ও উপস্থাপনা বিভাগ, (৩) চিত্রাঙ্কন ও ক্যালিগ্রাফি বিভাগ। প্রতিটিতে অভিজ্ঞ প্রশিক্ষকবৃন্দ রয়েছেন।`,
    `Three main departments: (1) music, (2) recitation and presentation, (3) drawing and calligraphy. Each has experienced trainers.`);
  Q(7, `কালচারাল একাডেমির শিক্ষার্থীরা কি টিভি বা মঞ্চে সুযোগ পায়?`, `Do Cultural Academy students get opportunities on TV or stage?`,
    `হ্যাঁ। একাডেমির উদ্যোগে নিয়মিত অডিও-ভিডিও গান নির্মাণ করা হয় এবং যোগ্য শিক্ষার্থীরা বিভিন্ন সাংস্কৃতিক অনুষ্ঠান ও টেলিভিশন চ্যানেলে অংশগ্রহণের সুযোগ পায়।`,
    `Yes. The academy regularly produces audio-video songs, and qualified students get opportunities to take part in cultural programmes and television channels.`);
  Q(7, `কালচারাল একাডেমিতে কীভাবে রেজিস্ট্রেশন করব?`, `How do I register at the Cultural Academy?`,
    `সংগীত, আবৃত্তি কিংবা ক্যালিগ্রাফি কোর্সে রেজিস্ট্রেশনের জন্য সরাসরি অফিসে যোগাযোগ করুন অথবা অনলাইনে আবেদন করুন।`,
    `To register for the music, recitation or calligraphy course, contact the office directly or apply online.`);
  Q(7, `ইউকা কি ব্রিটিশ কাউন্সিলের সাথে যুক্ত?`, `Is UKA associated with the British Council?`,
    `ইউকা ব্রিটিশ কাউন্সিলের অফিশিয়াল পার্টনার এবং অনুমোদিত কম্পিউটার-বেসড (CBT) IELTS টেস্ট কেন্দ্র হিসেবে স্বীকৃত।`,
    `UKA is an official partner of the British Council and is recognised as an approved computer-based (CBT) IELTS test centre.`);
  Q(7, `IELTS প্রস্তুতি কোন স্তর থেকে শুরু হয়?`, `From which level does IELTS preparation begin?`,
    `১ম শ্রেণি থেকেই লিসেনিং, রিডিং, স্পিকিং ও রাইটিংয়ে বিশেষ যত্ন নেওয়া হয় এবং মাধ্যমিক স্তরে ব্রিটিশ কাউন্সিল পার্টনারশিপে IELTS প্রস্তুতি পরিচালিত হয়।`,
    `Special attention is given to listening, reading, speaking and writing from Class 1, and IELTS preparation is conducted at the secondary level in partnership with the British Council.`);
  Q(7, `ইউকা পাবলিকেশন কী?`, `What is UKA Publications?`,
    `ইউকা পাবলিকেশন গবেষণা, অভিজ্ঞতা ও আধুনিক শিক্ষাবিজ্ঞানের সমন্বয়ে পাঠ্যবই, ইসলামি শিক্ষা সিরিজ, দক্ষতাভিত্তিক খাতা ও মূল্যায়ন ডায়েরি প্রকাশ করে। প্রতিটি প্রকাশনার জন্য পৃথক সম্পাদকীয় বোর্ড কাজ করে।`,
    `UKA Publications publishes textbooks, an Islamic education series, skill-based workbooks and assessment diaries, combining research, experience and modern pedagogy. A separate editorial board works on each publication.`);
  Q(7, `ইউকা পাবলিকেশনের উল্লেখযোগ্য বইগুলো কী কী?`, `Which are the notable books of UKA Publications?`,
    `ইউকা হাতেখড়ি (প্লে ও নার্সারি), কায়দা, নুরানি-নাযেরা-হিফযের মৌলিক বার্তা এবং ইসলামি শিক্ষা সিরিজের গ্রন্থসমূহ—যেমন আমপারা, অর্থ বুঝে সালাত পড়ি, জীবনঘনিষ্ঠ ৪০ হাদিস, দু'আ ও মাসায়েল এবং আল-কুরআনের সংক্ষিপ্ত অভিধান।`,
    `UKA Hatekhori (Play and Nursery), Qaida, the foundational message books for Nurani-Nazera-Hifz, and the Islamic education series, such as Amparah, Learning Salah with Meaning, 40 Life-oriented Hadith, Duas and Masail, and a concise Quran dictionary.`);
  Q(7, `দক্ষতাভিত্তিক অনুশীলন খাতা কী কী?`, `What skill-based practice workbooks are available?`,
    `লেখা শিখি, বর্ণ ও শব্দ অনুশীলন, বাক্য অনুশীলন, রাইটিং প্র্যাকটিস, গণিত অনুশীলন, আরবি অনুশীলন এবং ছোট-বড় সাইজের আর্ট ও ক্যালিগ্রাফি খাতা—মোট ৮টি। এছাড়া বাংলা, ইংরেজি ফোর-লাইন, আরবি, গণিত গ্রিড ইত্যাদি ৬ ধরনের সাধারণ খাতা রয়েছে।`,
    `There are 8 workbooks: Learn to Write, letter and word practice, sentence practice, writing practice, mathematics practice, Arabic practice, and small and large art and calligraphy notebooks. There are also 6 types of general notebooks, such as Bangla, English four-line, Arabic and mathematics grid.`);
  Q(7, `কী কী ডায়েরি ও প্রগ্রেস রিপোর্ট আছে?`, `Which diaries and progress reports are available?`,
    `কলেজিয়েট স্কুলের স্টুডেন্টস ডায়েরি, হিফয ডায়েরি (ছবক ট্র্যাকিং), নূরানী ডায়েরি (সাপ্তাহিক মূল্যায়ন) এবং নাযেরা ডায়েরি (তিলাওয়াত ট্র্যাকিং)।`,
    `The Students' Diary for the collegiate school, Hifz Diary (lesson tracking), Nurani Diary (weekly assessment) and Nazera Diary (recitation tracking).`);
  Q(7, `বই ও খাতা কোথা থেকে সংগ্রহ করব?`, `Where can I get the books and notebooks?`,
    `ক্যাম্পাসের বুকশপ থেকে পাঠ্যবই, ডায়েরি ও খাতা সংগ্রহ করা যায়। বুকশপ সম্পর্কিত তথ্যের জন্য হেল্পলাইনে যোগাযোগ করতে পারেন।`,
    `Textbooks, diaries and notebooks can be collected from the campus bookshop. For bookshop information, you may contact the helpline.`);

  /* ===================== 8. ABOUT & CONTACT ===================== */
  Q(8, `"ইউকা" নামের পূর্ণরূপ কী?`, `What is the full form of "UKA"?`,
    `ইউকা হলো আপডেটেড নলেজ একাডেমি (Updated Knowledge Academy)। প্রতিষ্ঠানের নাম ইউকা কলেজিয়েট স্কুল।`,
    `UKA stands for Updated Knowledge Academy. The institution is named UKA Collegiate School.`);
  Q(8, `ইউকার মূল স্লোগান কী?`, `What is UKA's core slogan?`,
    `"সঠিক জ্ঞান ও জীবনযাপন, সুখময় উভয় জীবন"—অর্থাৎ প্রকৃত জ্ঞান মানুষকে ইহকালীন সফল নাগরিক ও পরকালীন জবাবদিহিতাসম্পন্ন সৎ মানুষ হিসেবে গড়ে তোলে।`,
    `"Right knowledge and right living, a happy life in both worlds"—meaning that true knowledge shapes a person into a successful citizen in this world and an honest person accountable in the hereafter.`);
  Q(8, `ইউকার ভিশন কী?`, `What is UKA's vision?`,
    `কুরআন-সুন্নাহর জ্ঞানে আলোকিত হয়ে আধুনিক বিজ্ঞান, প্রযুক্তি ও আন্তর্জাতিক ভাষায় পারদর্শী, দেশপ্রেমিক সুনাগরিক হিসেবে একটি দক্ষ ও আলোকিত ভবিষ্যৎ প্রজন্ম গড়ে তোলা।`,
    `To build a skilled and enlightened future generation—patriotic citizens illuminated by the knowledge of the Quran and Sunnah and proficient in modern science, technology and international languages.`);
  Q(8, `ইউকার মিশন কী?`, `What is UKA's mission?`,
    `মুখস্থনির্ভরতামুক্ত যোগ্যতাভিত্তিক পাঠদান, এসি ক্লাসরুমে নিবিড় শিক্ষক তত্ত্বাবধান এবং একাডেমিক পড়ার পাশাপাশি শিশুর বুদ্ধিবৃত্তিক ও চারিত্রিক বিকাশের মাধ্যমে দক্ষ ও নৈতিকতাসম্পন্ন মানুষ গঠন।`,
    `To build skilled and ethical people through competency-based teaching free from rote learning, close teacher supervision in air-conditioned classrooms, and intellectual and moral development alongside academics.`);
  Q(8, `ইউকা বাংলা ভার্সনে কেন পাঠদান করে?`, `Why does UKA teach in the Bangla version?`,
    `মাতৃভাষায় যেকোনো ধারণা শিশুর মস্তিষ্কে সবচেয়ে গভীরভাবে বসে—এই বিশ্বাস থেকে। পাশাপাশি আন্তর্জাতিক ইংরেজি দক্ষতা (ব্রিটিশ কাউন্সিল পার্টনারশিপে) এবং কোরআনিক আরবি ও তাজবীদ শেখানো হয়।`,
    `Because concepts settle most deeply in a child's mind in the mother tongue. Alongside this, international English skills (in partnership with the British Council) and Quranic Arabic and Tajweed are taught.`);
  Q(8, `ইউকার প্রতিষ্ঠাতা ও সভাপতি কে?`, `Who is the Founder and Chairman of UKA?`,
    `প্রফেসর ডা. মো. মতিয়ার রহমান (MBBS (DMC), FRCS (Glasgow)) ইউকার প্রতিষ্ঠাতা ও সভাপতি, গভর্নিং বডি।`,
    `Professor Dr. Md. Matiar Rahman (MBBS (DMC), FRCS (Glasgow)) is the Founder and Chairman of the Governing Body.`);
  Q(8, `ইউকা কলেজিয়েট স্কুলের অধ্যক্ষ কে?`, `Who is the Principal of UKA Collegiate School?`,
    `সহকারী অধ্যাপক মো. মুহসীন ইউকা কলেজিয়েট স্কুলের অধ্যক্ষ। তাঁর বাণী ওয়েবসাইটের "অধ্যক্ষের বাণী" পেজে পড়তে পারেন।`,
    `Assistant Professor Md. Mohsin is the Principal of UKA Collegiate School. His message can be read on the "Principal's Message" page of the website.`);
  Q(8, `ইউকার শিক্ষা উপদেষ্টা কে?`, `Who is UKA's Education Advisor?`,
    `ব্রিগেডিয়ার জেনারেল (এলপিআর) মোহাম্মদ জাবের হোসেন (পিএইচডি, পোস্ট ডক) ইউকার শিক্ষা উপদেষ্টা।`,
    `Brigadier General (LPR) Mohammed Zaber Hossain (PhD, Post Doc) is UKA's Education Advisor.`);
  Q(8, `শিক্ষকদের তালিকা কোথায় দেখব?`, `Where can I see the list of teachers?`,
    `ওয়েবসাইটের "শিক্ষক ও উপদেষ্টা প্যানেল" পেজে সভাপতি, অধ্যক্ষ, উপদেষ্টা এবং সহকারী ও প্রাক-প্রাথমিক শিক্ষকদের ছবি ও পদবিসহ তালিকা রয়েছে।`,
    `The "Teachers & Advisors Panel" page lists the chairman, principal, advisor, and assistant and pre-primary teachers with their photos and designations.`);
  Q(8, `ইউকার হটলাইন ও হোয়াটসঅ্যাপ নম্বর কী?`, `What are UKA's hotline and WhatsApp numbers?`,
    `প্রধান হটলাইন: ০১৪০৭০৬৩৪৩০। হোয়াটসঅ্যাপ ও বিকল্প নম্বর: ০১৭৪৮৫৮০৫৮১ (+৮৮০১৭৪৮৫৮০৫৮১)।`,
    `Main hotline: 01407063430. WhatsApp and alternative number: 01748580581 (+8801748580581).`);
  Q(8, `অফিস ও হেল্পডেস্ক কখন খোলা থাকে?`, `When are the office and helpdesk open?`,
    `ক্যাম্পাস ও হেল্পডেস্ক শনিবার থেকে বৃহস্পতিবার, সকাল ৮:০০ থেকে বিকাল ৪:০০ পর্যন্ত খোলা থাকে। হোয়াটসঅ্যাপে যেকোনো সময় মেসেজ পাঠানো যায়।`,
    `The campus and helpdesk are open Saturday to Thursday, 8:00 AM to 4:00 PM. You can send a WhatsApp message at any time.`);
  Q(8, `হোয়াটসঅ্যাপে সরাসরি প্রশ্ন পাঠানোর সহজ উপায় আছে কি?`, `Is there an easy way to send a question directly on WhatsApp?`,
    `হ্যাঁ। যোগাযোগ পেজে বিষয়, নাম, মোবাইল নম্বর, আগ্রহের শ্রেণি/শাখা ও বার্তা লিখে এক ক্লিকে সরাসরি হোয়াটসঅ্যাপে পাঠানো যায়।`,
    `Yes. On the Contact page, enter the topic, name, mobile number, preferred class/branch and your message, and send it directly to WhatsApp in one click.`);
  Q(8, `নোটিশ ও বিজ্ঞপ্তি কোথায় পাব?`, `Where can I find notices and announcements?`,
    `ওয়েবসাইটের "ডিজিটাল নোটিশ বোর্ড" পেজে ভর্তি, পরীক্ষা, হোস্টেল, পরিবহন ও প্রতিযোগিতা সংক্রান্ত অফিসিয়াল নোটিশ প্রকাশ করা হয়।`,
    `Official notices on admission, examinations, hostel, transport and competitions are published on the "Digital Notice Board" page of the website.`);
  Q(8, `বনশ্রী, রামপুরা ও আফতাবনগরে একটি ভালো স্কুল খুঁজছি—ইউকা কেন বিবেচনা করব?`, `I am looking for a good school in Banasree, Rampura or Aftabnagar—why consider UKA?`,
    `ইউকা বনশ্রীতে অবস্থিত একটি আধুনিক শিক্ষাপ্রতিষ্ঠান, যেখানে জাতীয় শিক্ষাক্রমের সাথে স্পোকেন ইংলিশ, কোরআনিক আরবি, ১০০% এসি শ্রেণিকক্ষ, পৃথক বালক-বালিকা শাখা, কোচিংমুক্ত প্রেপ ক্লাস, সিসিটিভি নিরাপত্তা এবং রামপুরা, আফতাবনগর, খিলগাঁও ও বাড্ডা রুটে নিজস্ব পরিবহন রয়েছে। সরাসরি ক্যাম্পাস দেখে সিদ্ধান্ত নেওয়ার জন্য আপনাকে স্বাগত।`,
    `UKA is a modern institution in Banasree that combines the national curriculum with spoken English, Quranic Arabic, 100% air-conditioned classrooms, separate boys' and girls' branches, coaching-free prep classes, CCTV security, and its own transport on the Rampura, Aftabnagar, Khilgaon and Badda routes. You are welcome to visit the campus and decide for yourself.`);
  Q(8, `খিলগাঁও, বাড্ডা বা মালিবাগ থেকে কি ইউকায় পড়ানো সম্ভব?`, `Is it possible to study at UKA from Khilgaon, Badda or Malibagh?`,
    `হ্যাঁ। খিলগাঁও (তিলপাপাড়া, গোড়ান), মধ্য ও দক্ষিণ বাড্ডা, মালিবাগ ও শান্তিনগর এলাকায় স্কুলের পরিবহন সার্ভিস রয়েছে। রুটভিত্তিক ভাড়া জানতে পরিবহন পেজের ক্যালকুলেটর দেখুন।`,
    `Yes. School transport serves Khilgaon (Tilpapara, Goran), Middle and South Badda, and Malibagh and Shantinagar. See the calculator on the transport page for route-wise fares.`);

  return { cats: cats, items: items };
});
