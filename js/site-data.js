/**
 * UKA Collegiate School - CMS Data Store & Live Sync Engine
 * Allows full in-browser content management, localStorage persistence,
 * JSON backup export/import, and dynamic DOM injection across all pages.
 */

(function (window) {
  'use strict';

  const STORAGE_KEY = 'uka_site_cms_data';

  const DEFAULT_SITE_DATA = {
    homeWings: {
      hifz: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Male_Student_Study_Desk.jpg',
      cbt: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      cultural: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Hero_Nasheed_Choir.jpg',
      karate: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Academy_Kata_Practice.png'
    },
    homeHouses: {
      shah_makhdum: {
        title: 'শাহ মখদুম হাউস',
        branch: 'বালক শাখা',
        colorName: 'লাল (Red)',
        badgeClass: 'bg-red-500',
        colorClass: 'from-rose-500 to-red-600',
        borderClass: 'border-red-200',
        activeColorClass: 'house-active-red',
        bgGlow: 'from-red-500/20 to-transparent',
        motto: 'বীরত্ব, শৃঙ্খলা ও জ্ঞানচর্চা',
        fields: 'বিতর্ক, আবৃত্তি, পরিচ্ছন্নতা ও খেলাধুলা',
        supervision: 'ডেডিকেটেড হাউস টিউটর ও মাস্টার',
        discipline: 'নিয়মিত মার্চপাস্ট ও আচরণবিধি স্কোরিং',
        quoteBadge: 'বীরত্ব ও নৈতিকতায় অগ্রগামী',
        imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
        imageCaption: 'টিমওয়ার্ক ও যৌথ বিতর্ক অনুশীলন সেশন',
        desc: 'হযরত শাহ মখদুম (রহ.)-এর অনুপ্রেরণায় শিক্ষার্থীদের ন্যায়পরায়ণতা, চারিত্রিক দৃঢ়তা ও মানবিক সেবামূলক কার্যক্রমে যুক্ত করার হাউস।'
      },
      khan_jahan: {
        title: 'খানজাহান আলী হাউস',
        branch: 'বালক শাখা',
        colorName: 'হলুদ (Yellow)',
        badgeClass: 'bg-amber-500',
        colorClass: 'from-amber-400 to-amber-600',
        borderClass: 'border-amber-200',
        activeColorClass: 'house-active-amber',
        bgGlow: 'from-amber-500/20 to-transparent',
        motto: 'উন্নয়ন, দূরদর্শিতা ও নেতৃত্ব',
        fields: 'বিজ্ঞান অলিম্পিয়াড, গণিত মেলা ও আইসিটি উদ্ভাবন',
        supervision: 'ডেডিকেটেড হাউস টিউটর ও মাস্টার',
        discipline: 'বিজ্ঞানসম্মত প্রজেক্ট ও শৃঙ্খলা টিম',
        quoteBadge: 'দূরদর্শী উন্নয়ন ও প্রজ্ঞার নেতৃত্ব',
        imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
        imageCaption: 'বিজ্ঞান ল্যাব ও আধুনিক কম্পিউটার ল্যাব',
        desc: 'ঐতিহাসিক রূপকার ও শিক্ষানুরাগী হযরত খানজাহান আলী (রহ.)-এর স্মরণে নেতৃত্ব ও সামাজিক দায়িত্ববোধ তৈরির হাউস।'
      },
      rabeya_bosri: {
        title: 'রাবেয়া বসরী হাউস',
        branch: 'বালিকা শাখা',
        colorName: 'লাল (Red)',
        badgeClass: 'bg-rose-500',
        colorClass: 'from-rose-500 to-pink-600',
        borderClass: 'border-rose-200',
        activeColorClass: 'house-active-rose',
        bgGlow: 'from-rose-500/20 to-transparent',
        motto: 'পবিত্রতা, সাধনা ও মেধার বিকাশ',
        fields: 'কুরআন তিলাওয়াত, ক্যালিগ্রাফি ও সৃজনশীল রচনা',
        supervision: 'সিনিয়র ফিমেল হাউস টিউটর ও কাউন্সিলর',
        discipline: 'শালীনতা, শিষ্টাচার ও নৈতিক পয়েন্ট ব্যবস্থা',
        quoteBadge: 'আদর্শ সাধনা ও মেধার অনন্য বিকাশ',
        imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
        imageCaption: 'নৈতিক পাঠদান ও ক্যালিগ্রাফি ক্লাস',
        desc: 'ইসলামী ঐতিহ্যের অনন্য সাধক হযরত রাবেয়া বসরীর স্মরণে ছাত্রীদের আদর্শ চরিত্র, বিনয় ও উচ্চ শিক্ষায় উদ্বুদ্ধ করার হাউস।'
      },
      begum_rokeya: {
        title: 'বেগম রোকেয়া হাউস',
        branch: 'বালিকা শাখা',
        colorName: 'হলুদ (Yellow)',
        badgeClass: 'bg-yellow-500',
        colorClass: 'from-amber-400 to-yellow-600',
        borderClass: 'border-yellow-200',
        activeColorClass: 'house-active-yellow',
        bgGlow: 'from-yellow-500/20 to-transparent',
        motto: 'নারী শিক্ষা, আত্মবিশ্বাস ও প্রজ্ঞা',
        fields: 'ইংরেজি বিতর্ক, পাবলিক স্পিকিং ও বিজ্ঞান মেলা',
        supervision: 'সিনিয়র ফিমেল হাউস টিউটর ও কাউন্সিলর',
        discipline: 'নেতৃত্ব চর্চা ও বাচনিক আত্মবিশ্বাস গঠন',
        quoteBadge: 'সাহসী নারী শিক্ষা ও আত্মবিশ্বাসী প্রজ্ঞা',
        imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        imageCaption: 'পাবলিক স্পিকিং ও প্রেজেন্টেশন ওয়ার্কশপ',
        desc: 'উপমহাদেশের নারী জাগরণের অগ্রদূত বেগম রোকেয়ার আদর্শে বিজ্ঞান, সাহিত্য ও স্বাবলম্বী মানুষ হিসেবে ছাত্রীদের প্রস্তুতকরণের হাউস।'
      }
    },
    transport: {
      "hero": {
            "badge": "পরিবেশবান্ধব ই-বাস ও মাইক্রোবাস ব্যবস্থা",
            "title": "ইউকা কলেজিয়েট স্কুল — আধুনিক ও নিরাপদ পরিবহন ব্যবস্থা",
            "subTitle": "শিক্ষার্থীদের নিরাপদ ও আরামদায়ক যাতায়াতে পরিচালিত হচ্ছে পরিবেশবান্ধব আধুনিক ই-বাস (E-Bus) ও বিশেষ প্রাতিষ্ঠানিক মাইক্রোবাস সার্ভিস। নির্দিষ্ট সময় ও পয়েন্টে চালক, আয়া ও বয়দের সহায়তায় নিবিড় তত্ত্বাবধানে শিক্ষার্থীদের আনা-নেওয়া সম্পন্ন হয়।",
            "heroImage": "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=80",
            "helpline": "+৮৮০ ১৭০০-০০০০০০"
      },
      "fareRules": {
            "baseKm": "১ কি.মি.",
            "baseFee": "১,৫০০/- টাকা",
            "perKmAdd": "৫০০/- টাকা",
            "paymentTime": "প্রতি মাসের ১ থেকে ১০ তারিখের মধ্যে অগ্রিম প্রদেয়"
      },
      "vehicles": [
        {
          "id": "v_ebus",
          "name": "পরিবেশবান্ধব ই-বাস (E-Bus)",
          "serviceTag": "E-Bus Service",
          "badge": "২ কি.মি. জোন",
          "image": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
          "description": "প্রতিষ্ঠানের শিক্ষার্থীদের নিরাপদ ও নিয়মিত যাতায়াত সেবা প্রদানের জন্য ইউকা স্কুলে পরিবেশবান্ধব ই-বাস (E-Bus)-এর সুব্যবস্থা রয়েছে। দুই কিলোমিটারের মধ্যে অবস্থানরত শিক্ষার্থীরা প্রধানত এই ই-বাসে নিরাপদে আসা-যাওয়া করবে।",
          "highlight": "পরিচ্ছন্ন, শব্দহীন ও পরিবেশবান্ধব নিরাপদ যাতায়াত",
          "tagColor": "cyan"
        },
        {
          "id": "v_microbus",
          "name": "প্রাতিষ্ঠানিক মাইক্রোবাস (Microbus)",
          "serviceTag": "School Microbus",
          "badge": "বিশেষ কার্যক্রম",
          "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/transport/UKA_Campus_School_Microbus_Van.jpg",
          "description": "ইউকা কলেজিয়েট স্কুলে একটি সুপরিসর মাইক্রোবাসও রয়েছে। যার মাধ্যমে স্কুলের বিভিন্ন কার্যক্রম পরিচালিত হয়। যেমন— জাতীয় বিভিন্ন ইভেন্ট ও প্রতিযোগিতায় শিক্ষার্থীদের নিয়ে যাওয়া, অফিশিয়াল কাজ এবং শিক্ষকদের বিভিন্ন প্রাতিষ্ঠানিক কাজে এ মাইক্রোবাস সার্বক্ষণিক ব্যবহৃত হয়।",
          "highlight": "জাতীয় ইভেন্ট, প্রতিযোগিতা ও শিক্ষক-কর্মকর্তা পরিবহন",
          "tagColor": "amber"
        }
      ],
      "distanceFares": [
            {
                  "km": "১ কি.মি. পর্যন্ত",
                  "area": "ক্যাম্পাসের নিকটবর্তী ও অভ্যন্তরীণ বনশ্রী ব্লক",
                  "fee": "৳ ১,৫০০ /মাস"
            },
            {
                  "km": "২ কি.মি. পর্যন্ত",
                  "area": "সমগ্র বনশ্রী ব্লক ও আফতাবনগর প্রবেশদ্বার",
                  "fee": "৳ ২,০০০ /মাস"
            },
            {
                  "km": "৩ কি.মি. পর্যন্ত",
                  "area": "আফতাবনগর মেইন ও রামপুরা ব্রিজ / উলন এলাকা",
                  "fee": "৳ ২,৫০০ /মাস"
            },
            {
                  "km": "৪ কি.মি. পর্যন্ত",
                  "area": "খিলগাঁও, গোড়ান ও ওয়াপদা রোড এলাকা",
                  "fee": "৳ ৩,০০০ /মাস"
            },
            {
                  "km": "৫ কি.মি. পর্যন্ত",
                  "area": "মধ্য বাড্ডা, দক্ষিণ বাড্ডা ও প্রগতি সরণি",
                  "fee": "৳ ৩,৫০০ /মাস"
            },
            {
                  "km": "৬ কি.মি. পর্যন্ত",
                  "area": "মালিবাগ, শান্তিনগর ও স্টাফ কোয়ার্টার সংযোগ",
                  "fee": "৳ ৪,০০০ /মাস"
            }
      ]
    },
    hostel: {
      hero: {
        badge: 'আদর্শিক আবাসিক পরিবেশ · নিবিড় পারিবারিক স্নেহ ও অনুশাসন',
        title: 'ইউকা কলেজিয়েট স্কুল — আধুনিক আবাসিক হোস্টেল ও ৪টি হাউস ব্যবস্থা',
        subTitle: 'গৃহশিক্ষক ও প্রাইভেট কোচিং নির্ভরতামুক্ত স্বাবলম্বী শিক্ষার্থী গঠনে ইউকা কলেজিয়েট স্কুলের আবাসিক হোস্টেল এক অনন্য মডেল। দূরবর্তী ও সুশৃঙ্খল পাঠাভ্যাস প্রত্যাশী শিক্ষার্থীদের জন্য রয়েছে সম্পূর্ণ শীতাতপ নিয়ন্ত্রিত ডরমিটরি, সার্বক্ষণিক নৈতিক গুণসম্পন্ন হাউস মাস্টারদের প্রত্যক্ষ তত্ত্বাবধান, পুষ্টিকর খাবার এবং ক্লাসেই শতভাগ পড়া শেষ করার সুনির্দিষ্ট প্রেপ রুটিন।',
        heroImage: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Poriskar_Abason_Dormitory.png'
      },
      houses: {
        shahMakhdum: {
          name: 'শাহ মখদুম হাউস',
          branch: 'বালক শাখা (House-1)',
          colorName: 'রক্তিম লাল (Red)',
          slogan: 'শৃঙ্খলা, সাহস ও আপসহীন নিয়মানুবর্তিতা',
          desc: 'শৃঙ্খলা, অটল ন্যায়নীতি ও শারীরিক সক্ষমতার অনুপ্রেরণা। ইনডোর-আউটডোর স্পোর্টস, অ্যাথলেটিক্স ও শৃঙ্খলায় সর্বোচ্চ অবস্থান অর্জনে নিবেদিত।',
          image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
        },
        khanJahanAli: {
          name: 'খানজাহান আলী হাউস',
          branch: 'বালক শাখা (House-2)',
          colorName: 'সোনালী হলুদ (Yellow)',
          slogan: 'সত্যবাদিতা, আত্মত্যাগ ও অবিচল নিষ্ঠা',
          desc: 'সত্যবাদিতা, আত্মত্যাগ এবং সহমর্মিতার মূল প্রেরণায় পরিচালিত। শিক্ষার্থীদের নৈতিক চরিত্র গঠন ও মানবকল্যাণমূলক দায়িত্বশীলতায় অগ্রগামী।',
          image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
        },
        rabeyaBasri: {
          name: 'রাবেয়া বসরী (রহ.) হাউস',
          branch: 'বালিকা শাখা (House-1)',
          colorName: 'মরু সবুজ (Green)',
          slogan: 'বিনম্রতা, তাকওয়া ও চারিত্রিক পবিত্রতা',
          desc: 'বিনয়, নৈতিক চরিত্র ও শুদ্ধ জীবনবিধান অনুসরণের অঙ্গীকার। সহমর্মিতা, শিষ্টাচার ও ইসলামী জীবনাচরণে অগ্রণী হাউস।',
          image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80'
        },
        begumRokeya: {
          name: 'বেগম রোকেয়া হাউস',
          branch: 'বালিকা শাখা (House-2)',
          colorName: 'আকাশি নীল (Cyan/Blue)',
          slogan: 'নারীশিক্ষা, প্রজ্ঞা ও সৃজনশীল আত্মবিশ্বাস',
          desc: 'মেধা বিকাশ, সাহিত্য, বিতর্ক, ক্যালিগ্রাফি ও সাংস্কৃতিক কার্যক্রমে নেতৃত্ব প্রদানকারী। আধুনিক জ্ঞান ও সৃজনশীলতায় পারদর্শী।',
          image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80'
        }
      },
      trophy: {
        title: 'বার্ষিক "Champion House Trophy" ও মূল্যায়ন প্রক্রিয়া',
        desc: 'আবাসিক ও অনাবাসিক সকল হাউসের শিক্ষার্থীদের শৃঙ্খলা, পরিচ্ছন্নতা (Room & House Cleanliness), অ্যাকাডেমিক ফলাফল, কো-কারিকুলার কার্যক্রম, বিতর্ক, কারাতে ও খেলাধুলায় অংশগ্রহণের ওপর ভিত্তি করে নিয়মিত পয়েন্ট যুক্ত হয়। শিক্ষাবর্ষের শেষে সর্বোচ্চ পয়েন্ট অর্জনকারী হাউসকে সম্মানজনক "Champion House Trophy" প্রদান করা হয়।'
      },
      features: [
        {
                "num": "০১",
                "title": "মনোরম শিক্ষাবান্ধব পরিবেশ",
                "desc": "কোলাহলমুক্ত, পর্যাপ্ত আলো-বাতাসযুক্ত সুপরিসর আবাসিক ক্যাম্পাস।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Monorom_Shikkhar_Poribesh.png"
        },
        {
                "num": "০২",
                "title": "নৈতিকমানসম্পন্ন দক্ষ হাউস মাস্টার",
                "desc": "অভিজ্ঞ ও আদর্শিক শিক্ষকবৃন্দের সার্বক্ষণিক নিবিড় অভিভাবকত্ব।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_House_Master_Guidance.jpg"
        },
        {
                "num": "০৩",
                "title": "স্বাস্থ্যসম্মত সুষম খাবার ও নাস্তা",
                "desc": "তাজা উপাদান দিয়ে রান্না করা ৩ বেলা পুষ্টিকর মূল আহার ও সান্ধ্য নাস্তা।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Susom_Khabar_O_Nasta_Dining.jpg"
        },
        {
                "num": "০৪",
                "title": "সুপারভাইজড প্রেপ ক্লাস",
                "desc": "ক্লাসের পড়া ক্লাসেই শতভাগ প্রস্তুত করতে প্রিপারেটরি (প্রেপ) ক্লাসের ব্যবস্থা।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Supervised_Prep_Class.png"
        },
        {
                "num": "০৫",
                "title": "নির্মল চিত্তবিনোদন ও প্লে-গ্রাউন্ড",
                "desc": "সুস্থধারার নির্দোষ চিত্তবিনোদন, নিজস্ব প্লে-গ্রাউন্ডে ইনডোর ও আউটডোর খেলাধুলা।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Sports_Playground_Race.jpg"
        },
        {
                "num": "০৬",
                "title": "সিসি ক্যামেরা ও সার্বিক নিরাপত্তা",
                "desc": "সরাসরি ও সার্বক্ষণিক সিসিটিভি ক্যামেরার মাধ্যমে কেন্দ্রীয় মনিটরিং ব্যবস্থা।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/campus/UKA_Campus_CCTV_Surveillance_Security.jpeg"
        },
        {
                "num": "০৭",
                "title": "উন্নতমানের পরিষ্কার আবাসন",
                "desc": "পরিবেশবান্ধব ই-বাস পরিচ্ছন্ন কামরা ও ব্যক্তিগত আরামদায়ক বেডিং।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Poriskar_Abason_Dormitory.png"
        },
        {
                "num": "০৮",
                "title": "ত্রিভাষিক পরিবেশ ও ভাষা চর্চা",
                "desc": "শুদ্ধ বাংলা, ইংরেজি ও আরবিতে প্রাত্যহিক মার্জিত কথোপকথন অনুশীলন।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Trilingual_Language_Learning_Banner.png"
        },
        {
                "num": "০৯",
                "title": "কম্পিউটার ও ম্যাগাজিন পাঠ",
                "desc": "ডিজিটাল সাক্ষরতা, ম্যাগাজিন, পত্রিকা ও অনুমোদিত তথ্যচিত্র উপভোগ।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Computer_Lab_Reading.jpg"
        },
        {
                "num": "১০",
                "title": "অভিভাবক যোগাযোগ ও ভিডিও কল",
                "desc": "নির্ধারিত সময়ে পিতা-মাতার সাথে সাক্ষাৎ, ফোন ও ভিডিও কলে কথা বলার সুযোগ।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Student_Video_Call_Parents.png"
        },
        {
                "num": "১১",
                "title": "আচার-আচরণে স্পেশাল কেয়ার",
                "desc": "উন্নত শিষ্টাচার, বড়দের প্রতি সম্মান ও মানবিক গুণাবলী গঠনে বিশেষ পরিচর্যা।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hostel/UKA_Hostel_Special_Care_Guidance.jpg"
        },
        {
                "num": "১২",
                "title": "ধর্মীয় অনুশাসন ও চরিত্র গঠন",
                "desc": "সালাত, মাসনূন দু'আ ও আদর্শিক অনুশাসন চর্চায় হাউস মাস্টারগণের সার্বক্ষণিক নজরদারি।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/campus/UKA_Campus_Central_Prayer_Hall.jpg"
        }
]
    },
    academics: {
      hero: {
        badge: 'জাতীয় শিক্ষাক্রম ২০২৭ ও সমন্বিত আন্তর্জাতিক রূপরেখা',
        title: 'আপডেটেড নলেজ একাডেমি — জাতীয় শিক্ষাক্রম ও সমন্বিত পাঠদান রূপরেখা',
        subTitle: 'মুখস্থনির্ভরতামুক্ত যোগ্যতাভিত্তিক পাঠদান, বাংলা-ইংরেজি ও কোরআনিক আরবি—এই তিন ভাষার সমন্বিত চর্চা, আধুনিক স্পোকেন ইংলিশ ল্যাব ও ব্রিটিশ কাউন্সিল IELTS পার্টনারশিপ এবং প্রতিটি শিক্ষার্থীর মেধা ও নৈতিকতার পরিপূর্ণ বিকাশ।',
        heroImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80'
      },
      stages: {
        preprimary: {
          title: 'প্রাক-প্রাথমিক পর্যায়',
          subtitle: 'প্রাথমিক প্রস্তুতি স্তর (বয়স ৩+ থেকে ৫+)',
          desc: 'আনন্দময় পরিবেশে খেলাধুলার মাধ্যমে শিশুর বুদ্ধিবৃত্তিক বিকাশ, ফনিক্স, হ্যান্ডরাইটিং ও নূরানি প্রাথমিক তাজবীদ।',
          image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80'
        },
        primary: {
          title: 'প্রাথমিক শাখা (১ম — ৫ম)',
          subtitle: 'ফাউন্ডেশন স্তর (বয়স ৬+ থেকে ১০+)',
          desc: 'জাতীয় শিক্ষাক্রমের সাথে আধুনিক স্পোকেন ইংলিশ ও নূরানি কুরআন শিক্ষার সফল সমন্বয়। ক্লাসেই শতভাগ পড়া শেষ। বালক ও বালিকা সম্পূর্ণ পৃথক শাখা।',
          image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80'
        },
        secondary: {
          title: 'মাধ্যমিক ও কলেজ উইং',
          subtitle: 'উচ্চতর স্তর (বয়স ১১+ থেকে ১৪+)',
          desc: 'বিজ্ঞান ও মানবিক বিভাগে আন্তর্জাতিক মানের বিজ্ঞানাগার, গণিত অলিম্পিয়াড চর্চা এবং প্রমিত ইংরেজি ভাষা দক্ষতা। বালক ও বালিকা সম্পূর্ণ পৃথক শাখা।',
          image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80'
        }
      },
      cocurricular: {
        scienceIct: {
          title: 'আইসিটি ও বিজ্ঞানাগার',
          desc: 'কম্পিউটার শিক্ষা, ডিজিটাল দক্ষতা অর্জন ও আধুনিক সায়েন্স ল্যাবে হাতে-কলমে বিজ্ঞানের গবেষণা ও পরীক্ষা-নিরীক্ষা।',
          image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80'
        },
        cultural: {
          title: 'ইউকা কালচারাল একাডেমি',
          desc: 'বাচনিক শিল্প, ইসলামিক ক্যালিগ্রাফি, শুদ্ধ উচ্চারণ, হামদ-নাত ও জাতীয় দিবস উপলক্ষে সাহিত্য অনুষ্ঠান।',
          image: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Hero_Nasheed_Choir.jpg'
        },
        karate: {
          title: 'ইউকা কারাতে ক্লাব',
          desc: 'সার্টিফাইড ব্ল্যাক বেল্ট ইনস্ট্রাক্টরের তত্ত্বাবধানে আত্মরক্ষা, শারীরিক সুস্থতা ও শৃঙ্খলাবোধের নিবিড় প্রশিক্ষণ।',
          image: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Students_Practicing_in_Formation.png'
        },
        houses: {
          title: '৪টি হাউস ও নেতৃত্ব ব্যবস্থা',
          desc: 'শাহ মখদুম, খানজাহান আলী, রাবেয়া বসরী ও বেগম রোকেয়া হাউস—শৃঙ্খলা, নেতৃত্ব, পরিচ্ছন্নতা ও বার্ষিক ক্রীড়া প্রতিযোগিতা।',
          image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80'
        }
      }
    },
    general: {
      schoolName: 'আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল',
      shortName: 'ইউকা কলেজিয়েট স্কুল',
      motto: 'সঠিক জ্ঞান ও জীবনযাপন, সুখময় উভয় জীবন',
      noticeTicker: 'শিক্ষাবর্ষ ২০২৭: প্লে-কেজি থেকে ৯ম শ্রেণি এবং ইউকা হিফয স্কুলে সরাসরি ও পরীক্ষার মাধ্যমে ভর্তি চলছে!',
      helplinePhone: '01407063430',
      helplinePhoneAlt: '01748580581',
      email: 'info@ukaschool.edu.bd',
      campusAddress: 'বাড়ি: ১২, রোড: এভিনিউ-৮, ব্লক: এম, বনশ্রী, ঢাকা, বাংলাদেশ, ১২১৯',
      campusBuildingImage: 'school-building.webp',
      campusPageFullImage: 'assets/campus-building-showcase.webp',
      admissionFormUrl: 'https://admissionform.ukacollegiate.school/',
      facebookUrl: 'https://www.facebook.com/ukabd.info',
      youtubeUrl: 'https://www.youtube.com/@ukatv9418',
      whatsappNumber: '+8801407063430'
    },
    homeAdmissionBanner: {
      badge: 'শিক্ষাবর্ষ ২০২৭ সরাসরি ভর্তি চলছে',
      title: 'ইউকা কলেজিয়েট স্কুলে নতুন শিক্ষাবর্ষে সরাসরি ভর্তি চলছে!',
      desc: 'প্লে-কেজি থেকে ৯ম শ্রেণি এবং ইউকা হিফযুল কুরআন শাখায় নতুন শিক্ষাবর্ষে ভর্তি চলছে। নৈতিক চরিত্র গঠন, সম্পূর্ণ শীতাতপ নিয়ন্ত্রিত আধুনিক শ্রেণিকক্ষ ও প্রাইভেট-মুক্ত সমন্বিত শিক্ষাব্যবস্থায় আপনার সন্তানের ভবিষ্যৎ গড়ুন।',
      imageUrl: 'assets/campus-building-showcase.webp',
      sessionBadge: 'ভর্তি সেশন ২০২৭',
      overlayText: 'সীমিত আসনে সরাসরি ভর্তি গ্রহণ করা হচ্ছে',
      buttonText: 'অনলাইন ভর্তি ফর্ম পূরণ করুন',
      formUrl: 'https://admissionform.ukacollegiate.school/'
    },
    // Per-page image overrides: { 'index.html': { '<original-src>': { src: '...', hidden: false } } }
    pageImages: {},
    themeSong: {
      title: 'ইউকা থিম সঙ্গীত',
      lyricist: 'এএইচএম সাজ্জাদ হোসাইন',
      composer: 'এএইচএম সাজ্জাদ হোসাইন',
      // Default sample audio stream / fallback mp3
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    },
    hero: {
      tag1: 'ব্রিটিশ কাউন্সিল অনুমোদিত পরীক্ষার কেন্দ্র',
      tag2: 'বনশ্রীতে অবস্থিত সুপরিসর মনোরম ক্যাম্পাস',
      titleLine1: 'আপডেটেড নলেজ একাডেমি',
      titleLine2: '(ইউকা) কলেজিয়েট স্কুল',
      subTitle: 'একটি গবেষণাভিত্তিক যুগোপযোগী সমন্বিত শিক্ষা প্রতিষ্ঠান। সাধারণ শিক্ষার পাশাপাশি ব্রিটিশ কাউন্সিল পার্টনারশিপে ইংরেজি ও আন্তর্জাতিক মানের কোরআনিক শিক্ষা।'
    },
    gallery: [
      {
        id: 'photo-1',
        title: 'স্মার্ট ডিজিটাল শ্রেণিকক্ষ ও মাল্টিমিডিয়া পাঠদান',
        category: 'ক্লাসরুম',
        badge: '১০০% এসি ক্লাসরুম',
        desc: 'স্মার্ট টিভি, ইন্টারেক্টিভ বোর্ড ও প্রজেকশন সম্বলিত বিশ্বমানের শীতাতপ নিয়ন্ত্রিত শ্রেণিকক্ষ।',
        imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'photo-2',
        title: 'ব্যবহারিক বিজ্ঞান ও রোবটিক্স ল্যাব',
        category: 'ল্যাব',
        badge: 'মডার্ন সায়েন্স ল্যাব',
        desc: '৬ষ্ঠ শ্রেণি থেকেই সায়েন্স ও আইসিটি ল্যাবে হাতে-কলমে আধুনিক বিজ্ঞান ও প্রযুক্তি শিক্ষা।',
        imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'photo-3',
        title: 'কোরআনিক নূরানি পাঠশালা ও হিফযুল কুরআন',
        category: 'হিফয',
        badge: 'ইউকা হিফয বিভাগ',
        desc: 'অভিজ্ঞ হাফেয শিক্ষকদের নিবিড় সান্নিধ্যে সাধারণ একাডেমিক শিক্ষার সাথে আন্তর্জাতিক মানের হিফয।',
        imageUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'photo-4',
        title: 'সেন্ট্রাল লাইব্রেরি ও ইসলামিক রিডিং লাউঞ্জ',
        category: 'ক্যাম্পাস',
        badge: 'সমৃদ্ধ পাঠাগার',
        desc: 'কুরআনের তাফসির, হাদিস গ্রন্থ, বিজ্ঞান ও সাহিত্যের সহস্রাধিক বইয়ে সমৃদ্ধ শান্ত নিরিবিলি পাঠকক্ষ।',
        imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'photo-5',
        title: 'অডিটোরিয়াম, বিতর্ক ও সাংস্কৃতিক আয়োজন',
        category: 'অনুষ্ঠান',
        badge: 'সাংস্কৃতিক মঞ্চ',
        desc: 'জাতীয় দিবস উদযাপন, ক্বিরাত প্রতিযোগিতা, বিতর্ক ও বার্ষিক পুরস্কার বিতরণী অনুষ্ঠানের আধুনিক হল।',
        imageUrl: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/campus/UKA_Campus_Auditorium_Hall.jpg'
      },
      {
        id: 'photo-6',
        title: 'ইনডোর স্পোর্টস ও কারাতে প্রশিক্ষণ এরিনা',
        category: 'খেলাধুলা',
        badge: 'আত্মরক্ষা ও ফিটনেস',
        desc: 'শারীরিক ফিটনেস, টেবিল টেনিস, দাবা এবং ব্ল্যাকবেল্ট কোচের অধীনে পেশাদার কারাতে প্রশিক্ষণ।',
        imageUrl: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/campus/UKA_Campus_Indoor_Sports_Carrom.png'
      },
      {
        id: 'photo-7',
        title: 'দৈনিক জামাতে সালাত ও চরিত্র গঠন চর্চা',
        category: 'হিফয',
        badge: 'সালাত ও ইবাদত হল',
        desc: 'সুপরিসর শীতাতপ নিয়ন্ত্রিত সালাত হলে অর্থ বুঝে জামাতে সালাত আদায় ও সুন্নাহসম্মত আদব অনুশীলন।',
        imageUrl: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/campus/UKA_Campus_Central_Prayer_Hall.jpg'
      },
      {
        id: 'photo-8',
        title: 'নিরাপদ স্কুল পরিবহন ও নিজস্ব এসি ভ্যান বহর',
        category: 'ক্যাম্পাস',
        badge: 'জিপিএস ট্র্যাকিং বাস',
        desc: 'বনশ্রী, রামপুরা, আফতাবনগর ও খিলগাঁও রুটে শিক্ষার্থীদের জন্য নির্ভরযোগ্য ও সুরক্ষিত পরিবহন ব্যবস্থা।',
        imageUrl: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/campus/UKA_Campus_School_Microbus_Van.jpg'
      },
      {
        id: 'photo-9',
        title: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ও হাউস চ্যাম্পিয়নশিপ',
        category: 'খেলাধুলা',
        badge: 'বার্ষিক স্পোর্টস ডে',
        desc: '৪টি হাউসের মধ্যে সুশৃঙ্খল মার্চপাস্ট, ট্র্যাক অ্যান্ড ফিল্ড ও রোমাঞ্চকর ক্রীড়া উৎসব।',
        imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'photo-10',
        title: 'বিজ্ঞান মেলা ও খুদে উদ্ভাবকদের প্রজেক্ট প্রদর্শনী',
        category: 'অনুষ্ঠান',
        badge: 'বিজ্ঞান ও উদ্ভাবন',
        desc: 'শিক্ষার্থীদের নির্মিত উদ্ভাবনী সায়েন্স প্রজেক্ট, রোবটিক্স মডেল ও পরিবেশবান্ধব প্রযুক্তি প্রদর্শনী।',
        imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'
      }
    ],
    pillars: [
      {
        id: 'pillar-1',
        number: '০১',
        num: '01',
        title: 'বিশিষ্ট শিক্ষাবিদ ও দক্ষ ব্যবস্থাপনা',
        badge: 'জাতীয় অধ্যাপক ও গবেষক কমিটি',
        desc: 'জাতীয় অধ্যাপক, গবেষক ও খ্যাতিমান শিক্ষাবিদদের দিকনির্দেশনায় পরিচালিত ম্যানেজিং কমিটি এবং নিয়মিত আধুনিক পেডাগোজি প্রশিক্ষণপ্রাপ্ত দক্ষ শিক্ষক মণ্ডলী। মুখস্থনির্ভরতা নয়, বরং বোঝাপড়া ও শিশুর মনস্তাত্ত্বিক বিকাশে নিবেদিতপ্রাণ শিক্ষক প্যানেল।',
        imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'জাতীয় অধ্যাপক ও গবেষকদের সরাসরি একাডেমিক মনিটরিং',
          'আধুনিক শিখন ও শিশু মনস্তত্ত্বের নিয়মিত শিক্ষক প্রশিক্ষণ'
        ]
      },
      {
        id: 'pillar-2',
        number: '০২',
        num: '02',
        title: '১০০% এসি ও মাল্টিমিডিয়া শ্রেণিকক্ষ',
        badge: 'স্মার্ট বোর্ড ও শীতাতপ নিয়ন্ত্রণ',
        desc: 'সম্পূর্ণ ক্যাম্পাসে সার্বক্ষণিক শীতাতপ নিয়ন্ত্রণ, স্মার্ট টিভি, প্রজেকশন এবং অডিও-ভিজ্যুয়াল প্রযুক্তির মাধ্যমে প্রতিটি পাঠ আনন্দদায়কভাবে উপস্থাপন। ধুলাবালিমুক্ত, স্বাস্থ্যকর ও আরামদায়ক ক্যাম্পাস পরিবেশ শিশুদের ক্লাসে মনোযোগী রাখে।',
        imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'পরিবেশবান্ধব ই-বাস আধুনিক ধুলাবালিমুক্ত ক্লাসরুম',
          'স্মার্ট ইন্টারঅ্যাক্টিভ ডিজিটাল ডিসপ্লে ও মাল্টিমিডিয়া লেকচার'
        ]
      },
      {
        id: 'pillar-3',
        number: '০৩',
        num: '03',
        title: 'বালক-বালিকা সম্পূর্ণ পৃথক শাখা',
        badge: 'পর্দা, মার্জিত পরিবেশ ও সুরক্ষা',
        desc: '১ম থেকে ৯ম শ্রেণিতে পর্দা, মার্জিত পরিবেশ ও সুরক্ষার জন্য ছাত্র ও ছাত্রীদের সম্পূর্ণ পৃথক ক্লাসরুম ও আলাদা ফ্লোর ব্যবস্থাপনা। প্রতিটি শাখার জন্য নিবেদিতপ্রাণ শিক্ষক ও পরিচ্ছন্ন নারী-পুরুষ তত্ত্বাবধায়ক দল নিয়োজিত।',
        imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'ছেলে ও মেয়েদের জন্য সম্পূর্ণ পৃথক ফ্লোর ও ক্লাসরুম',
          'শৈশব থেকেই শালীনতা, শৃঙ্খলা ও নিরাপদ পারিবারিক অনুশাসন'
        ]
      },
      {
        id: 'pillar-4',
        number: '০৪',
        num: '04',
        title: 'কোচিং ও প্রাইভেট মুক্ত প্রেপ ক্লাস',
        badge: 'হোমওয়ার্ক স্কুলে সম্পন্নকরণ',
        desc: 'স্কুলের নির্ধারিত ক্লাসের পরেই শিক্ষকদের তত্ত্বাবধানে পড়া মুখস্থ ও হোমওয়ার্ক সম্পন্ন করানোর ব্যবস্থা, যাতে বাসায় প্রাইভেট টিউটরের কোনো বাড়তি চাপ বা অভিভাবকদের উদ্বেগ না থাকে। শিক্ষার্থী বাসায় গিয়ে পরিবারকে নির্ভার সময় দিতে পারে।',
        imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'স্কুলেই বিষয়ভিত্তিক শিক্ষকদের সরাসরি তত্ত্বাবধানে প্রেপ ক্লাস',
          'বাসায় অতিরিক্ত প্রাইভেট টিউটর ও হোমওয়ার্কের বোঝা নেই'
        ]
      },
      {
        id: 'pillar-5',
        number: '০৫',
        num: '05',
        title: 'ব্রিটিশ কাউন্সিল IELTS ও স্পোকেন ল্যাব',
        badge: 'অনুমোদিত CBT টেস্ট কেন্দ্র',
        desc: 'ব্রিটিশ কাউন্সিলের অফিশিয়াল পার্টনার হিসেবে স্বীকৃত কম্পিউটার-বেসড পরীক্ষা কেন্দ্র এবং আন্তর্জাতিক স্পোকেন ও লিসেনিং ল্যাব। ১ম শ্রেণি থেকেই শুদ্ধ উচ্চারণে ইংরেজি বলা ও শোনার নিবিড় অনুশীলন করানো হয়।',
        imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'ব্রিটিশ কাউন্সিল অনুমোদিত আধুনিক IELTS ও কম্পিউটার টেস্ট ভেন্যু',
          'শোনা ও বলার (Listening & Speaking) প্রাতিষ্ঠানিক ল্যাব সুবিধা'
        ]
      },
      {
        id: 'pillar-6',
        number: '০৬',
        num: '06',
        title: 'সায়েন্স ল্যাব ও আধুনিক আইসিটি ল্যাব',
        badge: 'ব্যবহারিক বিজ্ঞান ও আইসিটি',
        desc: '৬ষ্ঠ শ্রেণি থেকেই আধুনিক ল্যাবরেটরিতে রসায়ন, পদার্থ ও জীববিজ্ঞানের বাস্তব পরীক্ষা-নিরীক্ষা। সাথে রয়েছে আধুনিক কম্পিউটার শিক্ষা, টাইপিং ও বিজ্ঞান প্রজেক্ট তৈরির হাতে-কলমে প্রশিক্ষণ, যা শিশুর উদ্ভাবনী চিন্তাশক্তিকে শাণিত করে।',
        imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'বিজ্ঞান শিক্ষার আধুনিক ইকুইপমেন্ট সম্বলিত স্থায়ী ল্যাবরেটরি',
          'প্রাথমিক স্তর থেকেই ব্যবহারিক বিজ্ঞান, আইসিটি ও সায়েন্স ফেয়ার প্রজেক্ট'
        ]
      },
      {
        id: 'pillar-7',
        number: '০৭',
        num: '07',
        title: 'চাপহীন ও বিজ্ঞানসম্মত হিফয বিভাগ',
        badge: 'জেনারেল শিক্ষার সাথে হিফযুল কুরআন',
        desc: 'একই ভবনে সম্পূর্ণ পৃথক শাখায় পরিচালিত নূরানি, নাযেরা, সাফার আন নূর ও তাখসিস বিভাগ। সুশৃঙ্খল ও চাপহীন কারিকুলামে সাধারণ পড়াশোনার কোনো ক্ষতি ছাড়াই মাত্র ২-৩ বছরে সম্পূর্ণ কুরআন হিফয সম্পন্নকরণ।',
        imageUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'সহীহ তাজবীদ, মাখরাজ ও অর্থ বুঝে কুরআন তিলাওয়াতের পরিবেশ',
          'আবাসিক ও অনাবাসিক উভয় ক্যাটাগরিতে নিবিড় উস্তাদ তত্ত্বাবধান'
        ]
      },
      {
        id: 'pillar-8',
        number: '০৮',
        num: '08',
        title: 'ড্রিম ডায়েরি ও নিয়মিত মূল্যায়ন',
        badge: '১ম শ্রেণি থেকেই ক্যারিয়ার ট্র্যাক',
        desc: 'প্রতিটি শিক্ষার্থীর আগ্রহ, মেধা, দৈনিক অভ্যাসের অগ্রগতি, আখলাক ও পারফরম্যান্স মূল্যায়নে নিজস্ব ড্রিম ডায়েরি ট্র্যাকিং সিস্টেম। ‘নিজের কাজ নিজে করি’ দর্শনে আত্মমর্যাদাশীল ও স্বাবলম্বী নাগরিক তৈরি করা হয়।',
        imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'দৈনন্দিন অভ্যাস, শৃঙ্খলা ও নৈতিক কাজের সাপ্তাহিক ট্র্যাকিং',
          'অভিভাবকের সাথে যৌথ পর্যালোচনা ও ক্যারিয়ার দিকনির্দেশনা'
        ]
      },
      {
        id: 'pillar-9',
        number: '০৯',
        num: '09',
        title: '৪টি হাউস নেতৃত্ব ও কো-কারিকুলার',
        badge: 'সুস্থ প্রতিযোগিতা ও চ্যাম্পিয়ন ট্রফি',
        desc: 'শাহ মখদুম, খানজাহান আলী, রাবেয়া বসরী ও বেগম রোকেয়া হাউস—বিতর্ক, ক্যালিগ্রাফি, আবৃত্তি, শৃঙ্খলা, ক্রীড়া ও বাৎসরিক চ্যাম্পিয়ন হাউস ট্রফি প্রতিযোগিতা। শিক্ষার্থীদের মাঝে নেতৃত্ব, সহমর্মিতা ও দলগত ঐক্য গঠন।',
        imageUrl: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          '৪টি হাউস ভিত্তিক টিম লিডারশিপ ও সাপ্তাহিক বিতর্ক অনুশীলন',
          'বাৎসরিক স্পোর্টস, কারাতে ও অল-রাউন্ডার চ্যাম্পিয়ন ট্রফি'
        ]
      },
      {
        id: 'pillar-10',
        number: '১০',
        num: '10',
        title: 'শিক্ষার্থী-শিক্ষক-অভিভাবক ত্রিমাত্রিক সেতুবন্ধন',
        badge: 'মুক্ত প্রশ্ন ও নিবিড় পর্যবেক্ষণ',
        desc: 'ইউকা বিশ্বাস করে প্রতিটি শিশুর প্রশ্ন করার জন্মগত অধিকার রয়েছে। ক্লাসে মুক্তভাবে প্রশ্ন করে দ্বিধাদ্বন্দ্ব দূর করার সংস্কৃতি এবং অভিভাবকের সার্বক্ষণিক মতামত নিয়ে যৌথ সহযোগিতার মাধ্যমে শিশুকে পরিপূর্ণ মানুষ হিসেবে গড়ে তোলা হয়।',
        imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80',
        highlights: [
          'শ্রেণিকক্ষে দ্বিধাহীনভাবে শিক্ষককে প্রশ্ন করার পূর্ণ স্বাধীনতা',
          'নিয়মিত প্যারেন্টস-টিচার মিটিং (PTM) ও অনলাইন পোর্টাল ফিডব্যাক'
        ]
      }
    ],
    principalVideo: {
      badge: 'ভিডিও তথ্যচিত্র ও প্রেক্ষাপট',
      title: 'ইউকা কলেজিয়েট স্কুল প্রতিষ্ঠার প্রেক্ষাপট: অধ্যক্ষ মহোদয়ের বক্তব্য',
      subtitle: 'আধুনিক বিজ্ঞান ও কুরআন-সুন্নাহর অনন্য সমন্বয়ে যুগোপযোগী ভবিষ্যৎ নেতৃত্ব গড়ার মূল রূপরেখা ও আদর্শিক পথচলা।',
      speakerName: '',
      speakerDesignation: '',
      youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      description: '',
      highlights: []
    },
    faculty: [
      {
            "id": "chairman-1",
            "category": "chairman",
            "categoryName": "প্রতিষ্ঠাতা ও সভাপতি",
            "name": "প্রফেসর ডা. মো. মতিয়ার রহমান",
            "nameEn": "Professor Dr. Md. Matiar Rahman",
            "designation": "প্রতিষ্ঠাতা ও সভাপতি, গভর্নিং বডি",
            "designationEn": "Founder & Chairman, Governing Body",
            "degrees": "MBBS (DMC), FRCS (Glasgow)",
            "degreesEn": "MBBS (DMC), FRCS (Glasgow)",
            "subject": "গবেষক, শিক্ষাবিদ ও প্রতিষ্ঠাতা",
            "subjectEn": "Researcher, Academician & Founder",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/Chairman%20sir.jpg",
            "specialty": "শিক্ষা জাতির মেরুদণ্ড। আর জ্ঞান হচ্ছে ব্যক্তি ও জাতির মর্যাদার প্রতীক। নৈতিকতা ও দক্ষতাসম্পন্ন দেশপ্রেমিক মানুষ তৈরি করাই ইউকার মূল উদ্দেশ্য।",
            "specialtyEn": "True education harmonizes worldly and moral values to build honest, patriotic human beings.",
            "tags": [
                  "প্রতিষ্ঠাতা ও সভাপতি",
                  "গবেষক ও শিক্ষাবিদ",
                  "FRCS (Glasgow)",
                  "ইউকা গভর্নিং বডি"
            ],
            "tagsEn": [
                  "Founder & Chairman",
                  "Researcher & Academician",
                  "FRCS (Glasgow)",
                  "UKA Governing Body"
            ]
      },
      {
            "id": "principal-1",
            "category": "principal",
            "categoryName": "অধ্যক্ষ মহোদয়",
            "name": "সহকারী অধ্যাপক মো. মুহসীন",
            "nameEn": "Assistant Professor Md. Mohsin",
            "designation": "অধ্যক্ষ, ইউকা কলেজিয়েট স্কুল",
            "designationEn": "Principal, UKA Collegiate School",
            "degrees": "এম.এ, বি.এড, সহকারী অধ্যাপক",
            "degreesEn": "M.A, B.Ed, Assistant Professor",
            "subject": "অধ্যক্ষ দপ্তর ও অ্যাকাডেমিক প্রশাসন",
            "subjectEn": "Office of the Principal & Academic Administration",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/school%20picture/Principal%20page/principal%20sir%20picture.png",
            "specialty": "আমরা বিশ্বাস করি, যে শিক্ষা মানুষকে আল্লাহসচেতন, নৈতিকতা ও মানবকল্যাণের চেতনায় উদ্বুদ্ধ করে, সেই শিক্ষাই প্রকৃত শিক্ষা।",
            "specialtyEn": "We believe that education inspiring consciousness of Allah, morality and welfare is true education.",
            "tags": [
                  "অধ্যক্ষ",
                  "সহকারী অধ্যাপক",
                  "ইউকা কলেজিয়েট স্কুল",
                  "শিক্ষা প্রশাসন"
            ],
            "tagsEn": [
                  "Principal",
                  "Assistant Professor",
                  "UKA Collegiate School",
                  "Academic Administration"
            ]
      },
      {
            "id": "advisor-1",
            "category": "advisor",
            "categoryName": "শিক্ষা উপদেষ্টা",
            "name": "ব্রিগেডিয়ার জেনারেল (এলপিআর) মোহাম্মদ জাবের হোসেন",
            "nameEn": "Brigadier General (LPR) Mohammed Zaber Hossain, PhD, Post Doc",
            "designation": "শিক্ষা উপদেষ্টা, ইউকা কলেজিয়েট স্কুল",
            "designationEn": "Education Advisor, UKA Collegiate School",
            "degrees": "পিএইচডি, পোস্ট ডক",
            "degreesEn": "PhD, Post Doc",
            "subject": "জাতীয় শিক্ষাক্রম ও প্রশিক্ষণ উপদেষ্টা",
            "subjectEn": "National Curriculum & Training Advisor",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/Teacher%20apnnel/accademic%20advisor%20zaber%20sir.jpg",
            "specialty": "আধুনিক যুগোপযোগী শিক্ষাপদ্ধতি ও সুশৃঙ্খল পরিবেশের মাধ্যমে শিশুদের মেধা ও মননের পরিপূর্ণ বিকাশ সাধনই আমাদের লক্ষ্য।",
            "specialtyEn": "Nurturing children's intellect and character through disciplined modern pedagogy.",
            "tags": [
                  "শিক্ষা উপদেষ্টা",
                  "পিএইচডি",
                  "পোস্ট ডক",
                  "কুরআন রিসার্চ ফাউন্ডেশন"
            ],
            "tagsEn": [
                  "Education Advisor",
                  "PhD",
                  "Post Doc",
                  "Quran Research Foundation"
            ]
      },
      {
            "id": "teacher-1",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Afsara Nisa",
            "nameEn": "Afsara Nisa",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/afsara-nisa.jpg"
      },
      {
            "id": "teacher-2",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Mahmuda Sharmin Akhi",
            "nameEn": "Mahmuda Sharmin Akhi",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/mahmuda-sharmin-akhi.jpg"
      },
      {
            "id": "teacher-3",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Anika Ibnat Raisa",
            "nameEn": "Anika Ibnat Raisa",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/anika-ibnat-raisa.jpg"
      },
      {
            "id": "teacher-4",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Ashrafun Nahar",
            "nameEn": "Ashrafun Nahar",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/ashrafun-nahar.jpg"
      },
      {
            "id": "teacher-5",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Aysha Akter Eti",
            "nameEn": "Aysha Akter Eti",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/aysha-akter-eti.jpg"
      },
      {
            "id": "teacher-6",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Aysha Akon Sarna",
            "nameEn": "Aysha Akon Sarna",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/aysha-akon-sarna.jpg"
      },
      {
            "id": "teacher-7",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Md. Biplob Miah",
            "nameEn": "Md. Biplob Miah",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/md-biplob-miah.jpg"
      },
      {
            "id": "teacher-8",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Fateha Bhuiyan",
            "nameEn": "Fateha Bhuiyan",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/fateha-bhuiyan.jpg"
      },
      {
            "id": "teacher-9",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Faika Jahan Fansa",
            "nameEn": "Faika Jahan Fansa",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/faika-jahan-fansa.jpg"
      },
      {
            "id": "teacher-10",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Engr. Habibur Rahman",
            "nameEn": "Engr. Habibur Rahman",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/habibur-rahman.jpg"
      },
      {
            "id": "teacher-11",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Halimatus Sadia",
            "nameEn": "Halimatus Sadia",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/halimatus-sadia.jpg"
      },
      {
            "id": "teacher-12",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Ahsan Habib Emroj",
            "nameEn": "Ahsan Habib Emroj",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/ahsan-habib-emroj.jpg"
      },
      {
            "id": "teacher-13",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Jafrin Sultana Rifa",
            "nameEn": "Jafrin Sultana Rifa",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/jafrin-sultana-rifa.jpg"
      },
      {
            "id": "teacher-14",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Md. Jahangir Kabir",
            "nameEn": "Md. Jahangir Kabir",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/md-jahangir-kabir.jpg"
      },
      {
            "id": "teacher-15",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Zahid Amin",
            "nameEn": "Zahid Amin",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/zahid-amin.jpg"
      },
      {
            "id": "teacher-16",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Jannatul Ferdose",
            "nameEn": "Jannatul Ferdose",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/jannatul-ferdose.jpg"
      },
      {
            "id": "teacher-17",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Thasina Khan Liza",
            "nameEn": "Thasina Khan Liza",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/thasina-khan-liza.jpg"
      },
      {
            "id": "teacher-18",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Maliha Binte Masum",
            "nameEn": "Maliha Binte Masum",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/maliha-binte-masum.jpg"
      },
      {
            "id": "teacher-19",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Mir Mohiuddin (Munna)",
            "nameEn": "Mir Mohiuddin (Munna)",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/mir-mohiuddin-munna.jpg"
      },
      {
            "id": "teacher-20",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Momina Akhter (Suborna)",
            "nameEn": "Momina Akhter (Suborna)",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/momina-akhter-suborna.jpg"
      },
      {
            "id": "teacher-21",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Md. Monsur Ali",
            "nameEn": "Md. Monsur Ali",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/md-monsur-ali.jpg"
      },
      {
            "id": "teacher-22",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Most. Taslima Begum",
            "nameEn": "Most. Taslima Begum",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/most-taslima-begum.jpg"
      },
      {
            "id": "teacher-23",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Mustafizur Rahman",
            "nameEn": "Mustafizur Rahman",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/mustafizur-rahman.jpg"
      },
      {
            "id": "teacher-24",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Nuree Tabassum Shifa",
            "nameEn": "Nuree Tabassum Shifa",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/nuree-tabassum-shifa.jpg"
      },
      {
            "id": "teacher-25",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Nilufa Hossain (Munni)",
            "nameEn": "Nilufa Hossain (Munni)",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/nilufa-hossain-munni.jpg"
      },
      {
            "id": "teacher-26",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Nourin Islam (Nila)",
            "nameEn": "Nourin Islam (Nila)",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/nourin-islam-nila.jpg"
      },
      {
            "id": "teacher-27",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Tamim Mohammad Papon",
            "nameEn": "Tamim Mohammad Papon",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/tamim-mohammad-papon.jpg"
      },
      {
            "id": "teacher-28",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Rabeya Akter",
            "nameEn": "Rabeya Akter",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/rabeya-akter.jpg"
      },
      {
            "id": "teacher-29",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Sabiha Jahan",
            "nameEn": "Sabiha Jahan",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/sabiha-jahan.jpg"
      },
      {
            "id": "teacher-30",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Mst. Shajida Akter",
            "nameEn": "Mst. Shajida Akter",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/mst-shajida-akter.jpg"
      },
      {
            "id": "teacher-31",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Salma Sultana Hasi",
            "nameEn": "Salma Sultana Hasi",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/salma-sultana-hasi.jpg"
      },
      {
            "id": "teacher-32",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Salma Akter Shantona",
            "nameEn": "Salma Akter Shantona",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/salma-akter-shantona.jpg"
      },
      {
            "id": "teacher-33",
            "category": "pre_primary_guide",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষার্থী গাইড",
            "name": "Salma Begum",
            "nameEn": "Salma Begum",
            "designation": "Pre-primary Student Guide",
            "designationEn": "Pre-primary Student Guide",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/salma-begum.jpg"
      },
      {
            "id": "teacher-34",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Samia Islam",
            "nameEn": "Samia Islam",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/samia-islam.jpg"
      },
      {
            "id": "teacher-35",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Sanjana Sultana Torongo",
            "nameEn": "Sanjana Sultana Torongo",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/sanjana-sultana-torongo.jpg"
      },
      {
            "id": "teacher-36",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Sanjeda Ahsan Sara",
            "nameEn": "Sanjeda Ahsan Sara",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/sanjeda-ahsan-sara.jpg"
      },
      {
            "id": "teacher-37",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Sayeda Muhsina Tamanna",
            "nameEn": "Sayeda Muhsina Tamanna",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/sayeda-muhsina-tamanna.jpg"
      },
      {
            "id": "teacher-38",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Salim Shaikh",
            "nameEn": "Salim Shaikh",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/salim-shaikh.jpg"
      },
      {
            "id": "teacher-39",
            "category": "pre_primary",
            "categoryName": "প্রাক-প্রাথমিক শিক্ষক",
            "name": "Mst. Shaba Khatun",
            "nameEn": "Mst. Shaba Khatun",
            "designation": "Pre-primary Teacher",
            "designationEn": "Pre-primary Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/mst-shaba-khatun.jpg"
      },
      {
            "id": "teacher-40",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Shafayet Ullah",
            "nameEn": "Shafayet Ullah",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/shafayet-ullah.jpg"
      },
      {
            "id": "teacher-41",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Toukir Ahmmed",
            "nameEn": "Toukir Ahmmed",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/toukir-ahmmed.jpg"
      },
      {
            "id": "teacher-42",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Abu Abdullah Jahangir",
            "nameEn": "Abu Abdullah Jahangir",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/abu-abdullah-jahangir.jpg"
      },
      {
            "id": "teacher-43",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Abdul Mannan",
            "nameEn": "Abdul Mannan",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/abdul-mannan.jpg"
      },
      {
            "id": "teacher-44",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Moin Uddin Borhan",
            "nameEn": "Moin Uddin Borhan",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/moin-uddin-borhan.jpg"
      },
      {
            "id": "teacher-45",
            "category": "assistant_teacher",
            "categoryName": "সহকারী শিক্ষক",
            "name": "Reba Akter (Mumu)",
            "nameEn": "Reba Akter (Mumu)",
            "designation": "Assistant Teacher",
            "designationEn": "Assistant Teacher",
            "imageUrl": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/teachers/reba-akter-mumu.jpg"
      }
],
    leadership: {
      chairman: {
        name: 'প্রফেসর ডা. মো. মতিয়ার রহমান',
        designation: 'প্রতিষ্ঠাতা ও সভাপতি',
        degrees: 'MBBS (DMC), FRCS (Glasgow)',
        bioSubtitle: 'গবেষক, শিক্ষাবিদ, বিশেষজ্ঞ সার্জন | প্রতিষ্ঠাতা ও সভাপতি',
        imageUrl: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/leadership/UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg',
        quote: '“শিক্ষা জাতির মেরুদণ্ড। আর জ্ঞান হচ্ছে ব্যক্তি ও জাতির মর্যাদার প্রতীক। অর্থাৎ যে ব্যক্তি বা জাতি যত বেশি জ্ঞানী, সে ব্যক্তি বা জাতি তত বেশি মর্যাদাসম্পন্ন ও শক্তিধর। শুধু জ্ঞানের শক্তি দিয়েই সবকিছু জয় করা যায়, অন্য কোনো শক্তি দিয়ে নয়।”',
        speech: 'শিক্ষা জাতির মেরুদণ্ড। আর জ্ঞান হচ্ছে ব্যক্তি ও জাতির মর্যাদার প্রতীক। অর্থাৎ যে ব্যক্তি বা জাতি যত বেশি জ্ঞানী, সে ব্যক্তি বা জাতি তত বেশি মর্যাদাসম্পন্ন ও শক্তিধর। মানবজাতির মর্যাদা অন্য সকল সৃষ্টিগত জাতির চেয়ে বেশি হওয়ার কারণ হলো— জ্ঞান। শুধু জ্ঞানের শক্তি দিয়েই সবকিছু জয় করা যায়, অন্য কোনো শক্তি দিয়ে নয়।\n\nমানুষ সৃষ্টির উদ্দেশ্য হলো— মানুষ মানুষের কল্যাণে কাজ করবে। মহান স্রষ্টা সকল মানুষকে জন্মগতভাবেই ভালো-মন্দ, ন্যায়-অন্যায় বোঝার ক্ষমতা দিয়েছেন। আর শিক্ষার উদ্দেশ্য ধর্মীয় গ্রন্থ, বিভিন্ন জ্ঞান-বিজ্ঞান, ঐতিহাসিক সত্য ঘটনা ও সত্য উদাহরণ ইত্যাদি তথ্যের মাধ্যমে জন্মগতভাবে পাওয়া জ্ঞানের শক্তিকে (বোধশক্তি) আরও উৎকর্ষিত করা। এজন্য প্রকৃত মানুষ হতে হলে একই সাথে বৈষয়িক ও ধর্মীয় জ্ঞানার্জন আবশ্যক।\n\nআমাদের দেশে শিক্ষিত মানুষের সংখ্যা কম নয়, কিন্তু প্রকৃত মানুষের সংখ্যা খুবই নগণ্য। প্রকৃত মানুষ তৈরির মূল শক্তি হলো নির্ভুল জ্ঞান। আর নির্ভুল জ্ঞানার্জনের সবচেয়ে বেশি কার্যকরী ব্যবস্থা হচ্ছে সঠিক শিক্ষাব্যবস্থা। পদ্ধতিগতভাবে আমাদের শিক্ষাব্যবস্থা দিন দিন উন্নত হচ্ছে। নতুন নতুন শিক্ষানীতি ও কারিকুলাম হচ্ছে, কিন্তু একটি জায়গায় আমাদের দুর্বলতা থেকেই যাচ্ছে, তা হলো শিক্ষার্থীদের নৈতিক উন্নয়ন এবং প্রকৃত মানুষ তৈরির একটি পূর্ণাঙ্গ মডেল ও যুগোপযোগী কর্মমুখী পাঠ্যক্রম।\n\nদেশের প্রচলিত ধর্মীয় ও সাধারণ উভয় শিক্ষাব্যবস্থাতেই অপূর্ণতা রয়েছে। ইসলামী শিক্ষাব্যবস্থা আধুনিক জ্ঞান-বিজ্ঞান, তথ্য-প্রযুক্তি এবং অন্যান্য বৈষয়িক দিক থেকে অনেক পিছিয়ে। ঠিক তেমনি সাধারণ শিক্ষাও সঠিক ধর্মীয় বিষয় থেকে অনেক পিছিয়ে। দুই ধারার শিক্ষিত মানুষই বঞ্চিত হচ্ছে কাঙ্ক্ষিত ও কর্মমুখী সঠিক শিক্ষা থেকে। সবচেয়ে বেশি উদ্বেগের বিষয় হচ্ছে— উভয় শিক্ষাতেই কিছু মৌলিক ভুল শিক্ষার কারণে মানুষের জন্মগত জ্ঞান অবদমিত হয় এবং অপূর্ণাঙ্গ থেকে যায়। ফলে প্রকৃত মানুষ হয়ে গড়ে ওঠা বাধাগ্রস্ত হয়ে পড়ে এবং মানুষ সৃষ্টির উদ্দেশ্য ব্যাহত হয়। তাই সমন্বিত এবং নির্ভুল শিক্ষাই পারে প্রকৃত মানুষ তৈরি করতে। এই অভীষ্ট লক্ষ্য অর্জনে আমাদের সন্তানদের সঠিক শিক্ষা দেওয়ার কোনো বিকল্প নেই।\n\nমুখস্থনির্ভর শিক্ষা থেকে বেরিয়ে আসার জন্য সরকার বিভিন্ন পদক্ষেপ গ্রহণ করেছে। এসবিএ, সৃজনশীল পদ্ধতিতে পরীক্ষা, যোগ্যতাভিত্তিক কারিকুলাম ইত্যাদি এর অন্যতম। এ জন্য পর্যাপ্ত শিক্ষক প্রশিক্ষণ কার্যক্রমও চলমান রয়েছে। কিন্তু আমাদের শিক্ষকদের অনেকেই বিষয়গুলো প্রয়োগ করতে পারছেন না এবং আমাদের সন্তানরাও মুখস্থ নির্ভরতা থেকে বের হতে পারছে না। ফলে এসডিজি-৪ বাস্তবায়ন বাধাগ্রস্ত হচ্ছে।\n\nপ্রাতিষ্ঠানিক শিক্ষাকে পূর্ণতা দেওয়া ও মানসম্মত করার লক্ষ্য নিয়ে আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল প্রতিষ্ঠালাভ করেছে। জাতীয় শিক্ষাক্রম অনুসরণ করে মূল্যবোধ ও নৈতিকতা উৎকর্ষের লক্ষ্যে অন্যান্য সকল বিষয়ের পাশাপাশি প্রি-স্কুল থেকে মুসলিম শিক্ষার্থীর জন্য কুরআন-সুন্নাহ এবং অন্যান্য ধর্মের শিক্ষার্থীকে স্ব স্ব ধর্মের মৌলিক জ্ঞান শিক্ষার ব্যবস্থা রাখা হয়েছে। প্রতিষ্ঠানটিতে প্রথম শ্রেণি থেকেই সকল শিক্ষার্থীর জন্য বিজ্ঞান শিক্ষা এবং মাতৃভাষায় বিশেষ পারদর্শিতার পাশাপাশি ইংরেজি ও আরবি ভাষা শিক্ষার প্রতি বিশেষ গুরুত্বারোপ করা হয়েছে— যাতে করে শিক্ষার্থীরা বাস্তব জীবনে তিন ভাষার সাবলীল ব্যবহার করতে পারে। এছাড়া ইউকা কলেজিয়েট স্কুলের তত্ত্বাবধানে শিক্ষার গুণগত মান রক্ষার জন্য আদর্শ ও দক্ষ শিক্ষক তৈরি এবং তাদের প্রশিক্ষণের জন্য ব্যাপক পরিকল্পনা গ্রহণ করা হয়েছে।\n\nআমাদের দেশে বিভিন্ন ধরনের শিক্ষা প্রতিষ্ঠান থাকার পরও ইউকার এ ব্যতিক্রমী যুগোপযোগী উদ্যোগ শিক্ষাক্ষেত্রে একটি নতুন সম্ভাবনার দিগন্ত উন্মোচন করেছে বলে আমি মনে করি। নৈতিকতা ও দক্ষতাসম্পন্ন দেশপ্রেমিক মানুষ তৈরি করা ইউকার মূল উদ্দেশ্য। এ উদ্দেশ্য বাস্তবায়ন এবং প্রিয় সন্তানদের সুন্দর ভবিষ্যৎ গঠনে সকলের গঠনমূলক পরামর্শ ও সার্বিক সহযোগিতা প্রত্যাশা করছি।'
      },
      principal: {
        name: 'সহকারী অধ্যাপক মো. মুহসীন',
        designation: 'অধ্যক্ষ, ইউকা কলেজিয়েট স্কুল',
        degrees: '',
        bioSubtitle: 'অধ্যক্ষ, ইউকা কলেজিয়েট স্কুল',
        imageUrl: 'https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/leadership/UKA_Principal_Assistant_Professor_Md_Mohsin.jpg',
        quote: '“আমরা বিশ্বাস করি, যে শিক্ষা মানুষকে আল্লাহসচেতন, নৈতিকতা ও মানবকল্যাণের চেতনায় উদ্বুদ্ধ করে, সেই শিক্ষাই প্রকৃত শিক্ষা। তাই একাডেমিক উৎকর্ষের পাশাপাশি চরিত্র গঠন, শৃঙ্খলা, আদব-আখলাক এবং নেতৃত্বের গুণাবলি বিকাশেও আমরা সমান গুরুত্ব দিয়ে থাকি।”',
        speech: 'আলহামদুলিল্লাহ। মহান আল্লাহ তা\'আলার অশেষ রহমত ও করুণায় ইউকা কলেজিয়েট স্কুল জ্ঞান, নৈতিকতা ও ইসলামী মূল্যবোধভিত্তিক শিক্ষার এক অনন্য বাতিঘর হিসেবে এগিয়ে চলেছে। প্রতিষ্ঠার পর থেকেই আমাদের লক্ষ্য— শিক্ষার্থীদের এমনভাবে গড়ে তোলা, যেন তারা কুরআন-সুন্নাহর আদর্শে আলোকিত হয়ে আধুনিক জ্ঞান-বিজ্ঞানে সমৃদ্ধ, সুশিক্ষিত, মানবিক ও দেশপ্রেমিক নাগরিক হিসেবে আত্মপ্রকাশ করতে পারে।\n\nআমাদের প্রতিষ্ঠানের অন্যতম বৈশিষ্ট্য হলো— জেনারেল শিক্ষার পাশাপাশি হিফযুল কুরআনের সুব্যবস্থা। আমরা বিশ্বাস করি, যে শিক্ষা মানুষকে আল্লাহসচেতন, নৈতিকতা ও মানবকল্যাণের চেতনায় উদ্বুদ্ধ করে, সেই শিক্ষাই প্রকৃত শিক্ষা। তাই একাডেমিক উৎকর্ষের পাশাপাশি চরিত্র গঠন, শৃঙ্খলা, আদব-আখলাক এবং নেতৃত্বের গুণাবলি বিকাশেও আমরা সমান গুরুত্ব দিয়ে থাকি।\n\nইউকা কলেজিয়েট স্কুল গতানুগতিক ধারার বাইরে একটি ব্যতিক্রমধর্মী শিক্ষাপ্রতিষ্ঠান। এর শিক্ষাপদ্ধতি আধুনিক ও ডিজিটাল। বর্তমানে আমাদের সন্তানদের শিক্ষাদানের ক্ষেত্রে দুটি বিষয় সবচেয়ে গুরুত্বপূর্ণ— শিক্ষাদানের ক্ষেত্রে সর্বাধুনিক ব্যবস্থাপনা এবং নির্ভুল বিজ্ঞানসম্মত শিক্ষার পরিবেশ ও সরঞ্জাম। আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল অত্যন্ত গুরুত্বের সাথে বিষয়টি বিবেচনা করে প্রয়োজনীয় ব্যবস্থা গ্রহণ করেছে।\n\nঅত্যন্ত আনন্দের সাথে জানাচ্ছি যে, ২০২৬ সেশন থেকে আমাদের মাধ্যমিক শাখায় আন্তঃহাউজ কার্যক্রম চালু হয়েছে। এই কার্যক্রম শিক্ষার্থীদের মাঝে সুস্থ প্রতিযোগিতা, নেতৃত্ব, দলগত চেতনা, আত্মবিশ্বাস এবং সৃজনশীলতা বিকাশে গুরুত্বপূর্ণ ভূমিকা রাখবে বলে আমরা আশাবাদী। পড়াশোনার পাশাপাশি সহশিক্ষা কার্যক্রমে অংশগ্রহণের মাধ্যমে শিক্ষার্থীরা নিজেদের বহুমাত্রিক প্রতিভা বিকাশের সুযোগ পাবে।\n\nইউকা-এর আরেকটি গুরুত্বপূর্ণ সংযোজন হলো ইউকা হিফয স্কুল। হিফয স্কুলের কার্যক্রম একই ভবনে সম্পূর্ণ আলাদাভাবে পরিচালিত হয়। সন্তানের উজ্জ্বল ভবিষ্যৎ নিয়ে সব বাবা-মায়ের স্বপ্নই থাকে আকাশছোঁয়া। সেই স্বপ্নের পূর্ণতা পায় তখনই, যখন পার্থিব সাফল্যের পাশাপাশি শিশুর হৃদয়ে মহান রবের কালামের নূর প্রজ্বলিত হয়। ইউকা হিফয স্কুল কেবল একটি শিক্ষা প্রতিষ্ঠান নয়, এটি আধুনিক জেনারেল শিক্ষার সাথে পবিত্র কুরআনের জ্ঞানের এক অনন্য সেতুবন্ধন। আমরা বিশ্বাস করি— কুরআন শিক্ষা কোনো প্রতিযোগিতার নাম নয়, বরং একটি ভালোবাসার পথচলা। একাডেমিক পড়াশোনার পাশাপাশি কুরআন তিলাওয়াত ও হিফয যেন শিক্ষার্থীর জন্য আনন্দের হয়, সেই চিন্তা থেকেই আমাদের এই সুশৃঙ্খল ও চাপহীন কারিকুলাম সাজানো হয়েছে। শিক্ষা ক্ষেত্রে ইউকার যে সমস্ত পরিকল্পনা রয়েছে তা যথাযথ বাস্তবায়ন করা গেলে প্রতিটি শিক্ষার্থী দক্ষ ও নৈতিকতাসম্পন্ন দেশপ্রেমিক সুনাগরিক হিসেবে গড়ে উঠবে, ইনশাআল্লাহ।\n\nআমরা দৃঢ়ভাবে বিশ্বাস করি, একটি আদর্শ শিক্ষা প্রতিষ্ঠান কেবল পরীক্ষার ফলাফল দিয়েই মূল্যায়িত হয় না, বরং একজন শিক্ষার্থীর চরিত্র, মূল্যবোধ, দায়িত্ববোধ এবং সমাজে ইতিবাচক অবদান রাখার মানসিকতাই তার প্রকৃত পরিচয় বহন করে। সেই লক্ষ্যকে সামনে রেখেই আমাদের সকল শিক্ষক, অভিভাবক ও সংশ্লিষ্টদের সম্মিলিত প্রচেষ্টা অব্যাহত রয়েছে।\n\nপ্রশিক্ষিত, দক্ষ ও নৈতিকতাসম্পন্ন শিক্ষকই পারেন শিক্ষার্থীদের সঠিক শিক্ষা দিতে। একটি প্রতিষ্ঠানের সকল ব্যবস্থাপনা যথাযথ থাকলেও দক্ষ ও নৈতিকতাসম্পন্ন শিক্ষক না হলে শিক্ষার্থীদের সঠিক শিক্ষাদান করা সম্ভব হয় না। ইউকা শিক্ষকদের যথাযথ ভূমিকা নিশ্চিত করার জন্য নিয়মিত শিক্ষক প্রশিক্ষণ ও মানোন্নয়নের প্রয়োজনীয় কার্যকর পদক্ষেপ গ্রহণ করেছে। প্রত্যেক শিক্ষক যাতে শিক্ষার্থীদের সার্বিক অবস্থা বিবেচনা করে তার মান উন্নয়নে যথাযথ ব্যবস্থা নিতে পারেন সেদিকে বিশেষ গুরুত্বারোপ করা হয়েছে। আমি আন্তরিকভাবে ধন্যবাদ জানাই আমাদের সম্মানিত শিক্ষকবৃন্দ, অভিভাবকমণ্ডলী এবং শুভানুধ্যায়ীদের, যাদের আন্তরিক সহযোগিতা ও দু\'আর ফলে প্রতিষ্ঠানটি ক্রমাগত সাফল্যের পথে এগিয়ে যাচ্ছে।\n\nমহান আল্লাহ তা\'আলার নিকট দু\'আ করি, তিনি যেন ইউকা কলেজিয়েট স্কুলকে দ্বীন ও দুনিয়ার কল্যাণমুখী আদর্শ শিক্ষা প্রতিষ্ঠান হিসেবে কবুল করেন এবং আমাদের সকল প্রচেষ্টাকে কবুল করে নেন। আমীন!'
      }
    },
    notices: [
      {
        id: "notice_1",
        title: "২০২৭ শিক্ষাবর্ষে প্লে থেকে ৯ম শ্রেণি ও হিফয শাখায় সরাসরি ভর্তি বিজ্ঞপ্তি",
        category: "ভর্তি",
        categoryColor: "emerald",
        date: "২৫ নভেম্বর, ২০২৬",
        publishedAt: "2026-11-25",
        isPinned: true,
        isUrgent: true,
        fileUrl: "assets/notices/admission-notice-2027.pdf",
        fileType: "PDF",
        fileSize: "১.৮ MB",
        summary: "আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুলে ২০২৭ শিক্ষাবর্ষে প্লে থেকে ৯ম শ্রেণি এবং ডে ও আবাসিক হিফয শাখায় সরাসরি ভর্তি ও বৃত্তির আবেদন গ্রহণ চলছে। সীমিত আসনে দ্রুত আবেদন সম্পন্ন করার আহ্বান জানানো যাচ্ছে।",
        content: "আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল বনশ্রী ক্যাম্পাসে ২০২৭ শিক্ষাবর্ষে প্লে, নার্সারি, কেজি থেকে ৯ম শ্রেণি এবং হিফযুল কুরআন বিভাগে সরাসরি ও পরীক্ষার মাধ্যমে ভর্তি কার্যক্রম শুরু হয়েছে। অভিভাবকগণ সরাসরি ক্যাম্পাস অফিস থেকে অথবা অনলাইনে নির্ধারিত আবেদন ফরম পূরণ করে জমা দিতে পারবেন। মেধার ভিত্তিতে বিশেষ স্কলারশিপ ও টিউশন ফি মওকুফের সুবিধা রয়েছে।",
        views: 1240,
        downloads: 485
      },
      {
        id: "notice_2",
        title: "শিক্ষার্থীদের জন্য আধুনিক ই-বাস (E-Bus) ও মাইক্রোবাস পরিবহন সার্ভিস নিবন্ধন",
        category: "পরিবহন",
        categoryColor: "cyan",
        date: "২০ নভেম্বর, ২০২৬",
        publishedAt: "2026-11-20",
        isPinned: true,
        isUrgent: false,
        fileUrl: "assets/notices/transport-registration-guideline.pdf",
        fileType: "PDF",
        fileSize: "১.২ MB",
        summary: "বনশ্রী ও সংলগ্ন ৭টি প্রধান রুট জোনে শিক্ষার্থীদের নিরাপদ ও পরিবেশবান্ধব যাতায়াতের জন্য ই-বাস ও মাইক্রোবাস সার্ভিসের নতুন সেশনের আসন বরাদ্দ শুরু হয়েছে।",
        content: "প্রতিষ্ঠানের শিক্ষার্থীদের নিরাপদ ও নিয়মিত যাতায়াত সেবা প্রদানের জন্য ইউকা স্কুলে পরিবেশবান্ধব ই-বাস (E-Bus)-এর সুব্যবস্থা রয়েছে। দুই কিলোমিটারের মধ্যে অবস্থানরত শিক্ষার্থীরা প্রধানত এই ই-বাসে নিরাপদে আসা-যাওয়া করবে। এছাড়া অন্যান্য দূরবর্তী রুটে মাইক্রোবাসের আসন সংরক্ষণের জন্য পরিবহন অফিসে যোগাযোগ করতে অনুরোধ করা যাচ্ছে।",
        views: 890,
        downloads: 312
      },
      {
        id: "notice_3",
        title: "১ম ত্রৈমাসিক ও ধারাবাহিক SBA মূল্যায়ন পরীক্ষা সময়সূচি ২০২৬-২৭",
        category: "পরীক্ষা",
        categoryColor: "rose",
        date: "১৫ নভেম্বর, ২০২৬",
        publishedAt: "2026-11-15",
        isPinned: false,
        isUrgent: false,
        fileUrl: "assets/notices/sba-exam-routine.pdf",
        fileType: "PDF",
        fileSize: "২.১ MB",
        summary: "নতুন জাতীয় শিক্ষাক্রম রূপরেখা অনুযায়ী প্রাথমিক ও মাধ্যমিক স্তরের শিক্ষার্থীদের ১ম ত্রৈমাসিক শিখনকালীন ও সামষ্টিক ধারাবাহিক SBA মূল্যায়ন পরীক্ষার পূর্ণাঙ্গ রুটিন প্রকাশিত হয়েছে।",
        content: "ইউকা কলেজিয়েট স্কুলের সকল সম্মানিত অভিভাবক ও শিক্ষার্থীদের অবগতির জন্য জানানো যাচ্ছে যে, ২০২৬-২৭ শিক্ষাবর্ষের ১ম ত্রৈমাসিক ধারাবাহিক মূল্যায়ন ও ক্লাস টেস্ট আগামী মাস থেকে অনুষ্ঠিত হবে। রুটিন অনুযায়ী বিষয়ভিত্তিক প্রস্তুতি গ্রহণের জন্য অনুরোধ করা যাচ্ছে।",
        views: 1560,
        downloads: 720
      },
      {
        id: "notice_4",
        title: "৪টি হাউসের আন্তঃহাউজ বিতর্ক, কেরাত ও সাংস্কৃতিক প্রতিযোগিতা ২০২৬",
        category: "সহশিক্ষা",
        categoryColor: "amber",
        date: "১০ নভেম্বর, ২০২৬",
        publishedAt: "2026-11-10",
        isPinned: false,
        isUrgent: false,
        fileUrl: "assets/notices/inter-house-competition-guideline.pdf",
        fileType: "PDF",
        fileSize: "১.৫ MB",
        summary: "হযরত শাহ মাখদুম, খান জাহান আলী, রাবেয়া বসরী ও বেগম রোকেয়া হাউসের শিক্ষার্থীদের অংশগ্রহণে বার্ষিক আন্তঃহাউজ সাংস্কৃতিক ও মেধা যাচাই প্রতিযোগিতা।",
        content: "শিক্ষার্থীদের মেধা, নেতৃত্ব, সৃজনশীলতা ও দলগত চেতনা বিকাশের লক্ষ্যে ইউকা কলেজিয়েট স্কুলে আন্তঃহাউজ বিতর্ক, কোরআন তিলাওয়াত, ইংরেজি উপস্থিত বক্তৃতা ও ক্যালিগ্রাফি প্রতিযোগিতা অনুষ্ঠিত হবে। হাউস মাস্টারগণের মাধ্যমে আগ্রহীদের নাম তালিকাভুক্ত করতে বলা হয়েছে।",
        views: 670,
        downloads: 195
      },
      {
        id: "notice_5",
        title: "আবাসিক হোস্টেল ও ডে-কেয়ার সুপারভাইজড প্রেপ ক্লাসের সময়সূচি",
        category: "হোস্টেল",
        categoryColor: "indigo",
        date: "০৫ নভেম্বর, ২০২৬",
        publishedAt: "2026-11-05",
        isPinned: false,
        isUrgent: false,
        fileUrl: "assets/notices/hostel-prep-class-schedule.pdf",
        fileType: "PDF",
        fileSize: "১.১ MB",
        summary: "হোস্টেল শিক্ষার্থীদের সার্বক্ষণিক নিবিড় অভিভাবকত্ব ও সান্ধ্যকালীন সুপারভাইজড প্রেপ ক্লাসের সময়সূচি ও দিকনির্দেশনা।",
        content: "হোস্টেলে অবস্থানরত শিক্ষার্থীদের প্রাত্যহিক রুটিন, প্রেপ ক্লাস, নামাজ ও নাস্তার নতুন সময়সূচি প্রণয়ন করা হয়েছে। হাউস মাস্টারগণ সার্বক্ষণিক উপস্থিত থেকে পড়ালেখা তত্ত্বাবধান করবেন।",
        views: 540,
        downloads: 140
      },
      {
        id: "notice_6",
        title: "ব্রিটিশ কাউন্সিল পার্টনারশিপে স্পোকেন ইংলিশ ল্যাব ও নিয়মিত আন্তর্জাতিক মক টেস্ট",
        category: "একাডেমিক",
        categoryColor: "cyan",
        date: "০১ নভেম্বর, ২০২৬",
        publishedAt: "2026-11-01",
        isPinned: false,
        isUrgent: false,
        fileUrl: "assets/notices/spoken-english-lab-schedule.pdf",
        fileType: "PDF",
        fileSize: "৯৫০ KB",
        summary: "ইউকা শিক্ষার্থীদের শুদ্ধ ইংরেজি উচ্চারণ, ফ্লুয়েন্সি ও আন্তর্জাতিক মানদণ্ডে দক্ষতা অর্জনে স্পোকেন ল্যাব শিডিউল।",
        content: "ইউকা কলেজিয়েট স্কুলের আধুনিক স্পোকেন ইংলিশ ল্যাবে অভিজ্ঞ প্রশিক্ষক ও ডিজিটাল কনটেন্টের মাধ্যমে ভাষা চর্চার বিশেষ ক্লাস শুরু হচ্ছে। বিস্তারিত সময়সূচি সংযুক্ত ফাইলে দ্রষ্টব্য।",
        views: 820,
        downloads: 280
      }
    ],
    wings: {
        "hifz": {
            "hero": {
                "badge": "আধুনিক ও ব্যতিক্রমধর্মী হিফয পাঠ্যক্রম",
                "title": "ইউকা হিফয স্কুল — সাধারণ শিক্ষার সাথে পবিত্র কুরআনের জ্ঞানের অপূর্ব মেলবন্ধন",
                "subTitle": "মুসলিম হিসেবে সন্তানের উজ্জ্বল ভবিষ্যতের পাশাপাশি হৃদয়ে মহান রবের কালামের নূর প্রজ্বলিত করতে ইউকা হিফয স্কুল একটি ব্যতিক্রমধর্মী আধুনিক প্রতিষ্ঠান। গতানুগতিক পদ্ধতির বাইরে উন্নত ও বিজ্ঞানসম্মত পদ্ধতিতে সেমিস্টারভিত্তিক নির্ধারিত সময়ে হিফয সম্পন্ন করার ব্যবস্থা।",
                "heroImage": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Male_Student_Study_Desk.jpg",
                "helpline": "+৮৮০ ১৭০০-০০০০০০"
            },
            "departments": [
                {
                    "id": "dept-nurani",
                    "name": "নুরানি ও নাযেরা বিভাগ",
                    "desc": "তাজবীদসহ কুরআন তিলাওয়াতের সঠিক ও শুদ্ধ ভিত্তি গড়ে দেয়। গ্রুপ এ, বি ও সি ভিত্তিক পৃথক শ্রেণিবিন্যাস।",
                    "icon": "quran"
                },
                {
                    "id": "dept-safar",
                    "name": "সাফার আন নূর (আলোর সফর)",
                    "desc": "সাধারণ শিক্ষার পাশাপাশি কুরআনের মৌলিক জ্ঞান, বাছাইকৃত ১০টি সুরা ও জীবনঘনিষ্ঠ আমলকে জীবনে জীবন্ত করে তোলে।",
                    "icon": "book"
                },
                {
                    "id": "dept-takhsees",
                    "name": "হিফয ও তাখসিস বিভাগ",
                    "desc": "শিক্ষার্থীর পূর্ণাঙ্গ হাফেয হওয়ার স্বপ্নকে ধৈর্য, সুশৃঙ্খল রুটিন ও নিয়মিত অনুশীলনের মাধ্যমে বাস্তবে রূপ দেয়।",
                    "icon": "star"
                }
            ],
            "courses": [
                {
                    "id": "course-nurani-gen",
                    "title": "নুরানি ও জেনারেল",
                    "duration": "৬ থেকে ৯ মাস (নিয়মিত)",
                    "desc": "আধুনিক জেনারেল শিক্ষার পাশাপাশি একই সাথে নুরানি পাঠ্যক্রম। কায়দা থেকে শুরু করে কুরআন নাযেরা, ৪০ হাদিস, দোআ ও মাসায়েল এবং জেনারেল বিষয়সমূহ।",
                    "badge": "প্রাথমিক ভিত্তি"
                },
                {
                    "id": "course-nazera-gen",
                    "title": "নাযেরা ও জেনারেল",
                    "duration": "৯ থেকে ১২ মাস (নিয়মিত)",
                    "desc": "কুরআন মাজীদ দেখে দেখে তাজবীদসহ বিশুদ্ধ তিলাওয়াত সম্পন্ন করা। হিফয শুরু করার জন্য প্রয়োজনীয় উচ্চমানের নাযেরা যোগ্যতা অর্জন করাই এর মূল লক্ষ্য।",
                    "badge": "হিফয প্রস্তুতি"
                },
                {
                    "id": "course-hifz-gen",
                    "title": "হিফয ও জেনারেল",
                    "duration": "৪ থেকে ৬ বছর (সমন্বিত)",
                    "desc": "একাডেমিক জেনারেল শিক্ষার সাথে পূর্ণ কুরআন মাজীদ নির্ভুলভাবে হিফয সম্পন্ন করা। কোনো অতিরিক্ত চাপ ছাড়াই স্বাভাবিকভাবে এগিয়ে যাওয়া।",
                    "badge": "সমন্বিত হিফয"
                },
                {
                    "id": "course-safar-noor",
                    "title": "সাফার আন নূর (৩ বছরের লক্ষ্যমাত্রা)",
                    "duration": "৩ বছর (বাছাইকৃত সুরা)",
                    "desc": "সম্পূর্ণ কুরআন নাযেরা ১০ বার তিলাওয়াত, সুরা ইয়াসিন, আর রহমান, ওয়াকিয়া, মুলক, ফাতহ, মুযযামমিল, আয়াতুল কুরসি, হাশরের শেষ ৩ আয়াত ও ৩০তম পারা মুখস্থ।",
                    "badge": "আলোর সফর"
                },
                {
                    "id": "course-takhsees",
                    "title": "পূর্ণকালীন বিশেষ হিফয (তাখসিস)",
                    "duration": "২ থেকে ৩ বছর",
                    "desc": "সম্পূর্ণভাবে হাফেয হওয়ার লক্ষ্যে নিবেদিত পূর্ণকালীন কোর্স। অতিরিক্ত একাডেমিক চাপ না থাকায় তুলনামূলক দ্রুত ও মানসম্মতভাবে হিফয সম্পন্ন হয়।",
                    "badge": "নিবিড় কোর্স"
                }
            ],
            "plans": [
                {
                    "year": 1,
                    "days": "২৬৫ দিন",
                    "lines": "৩৪ লাইন",
                    "desc": "অত্যন্ত নিবিড় ও দ্রুতগতির কারিকুলাম, নিয়মিত ক্লাসে উপস্থিত শিক্ষার্থীদের জন্য বিশেষ প্রোগ্রাম।"
                },
                {
                    "year": 2,
                    "days": "৫৩০ দিন",
                    "lines": "১৭ লাইন",
                    "desc": "সাধারণ মেধার শিক্ষার্থীদের জন্য সবচেয়ে আদর্শ ও ভারসাম্যপূর্ণ সময়সীমা।"
                },
                {
                    "year": 3,
                    "days": "৭৯৫ দিন",
                    "lines": "১২ লাইন",
                    "desc": "স্কুল একাডেমিক পড়াশোনার পাশাপাশি কোনো চাপ ছাড়াই সম্পন্ন করার উপযুক্ত রুটিন।"
                },
                {
                    "year": 4,
                    "days": "১০৬০ দিন",
                    "lines": "৯ লাইন",
                    "desc": "ধীরে ধীরে তাজবীদ ও শুদ্ধ উচ্চারণ সহকারে হিফয আয়ত্ত করার স্বাচ্ছন্দ্যময় গতি।"
                },
                {
                    "year": 5,
                    "days": "১৩২৫ দিন",
                    "lines": "৭ লাইন",
                    "desc": "প্রাইমারি ও মাধ্যমিক ক্লাসের পড়ার সাথে স্বাভাবিকভাবে প্রতিদিন কুরআন হিফয।"
                },
                {
                    "year": 6,
                    "days": "১৫৯০ দিন",
                    "lines": "৬ লাইন",
                    "desc": "প্রতিদিন অল্প সবকের মাধ্যমে দীর্ঘমেয়াদে মানসম্মতভাবে সম্পূর্ণ কুরআন সংরক্ষণ।"
                }
            ],
            "learningStages": [
                {
                    "title": "প্রাথমিক পর্যায় (ভিত্তি তৈরি)",
                    "desc": "শুরুতে প্রতিদিন ২, ৪ বা ৬ লাইন মুখস্থ করাই বড় সাফল্য। মূল লক্ষ্য থাকে শুদ্ধ উচ্চারণ, মাখরাজ ও হিফযের বুনিয়াদি দক্ষতা তৈরি করা।"
                },
                {
                    "title": "মধ্যবর্তী পর্যায় (অভ্যাস তৈরি)",
                    "desc": "নিয়মিত অনুশীলনে স্মরণশক্তি বৃদ্ধি পায়। শিক্ষার্থী অনায়াসে ১০-১৫ লাইন পর্যন্ত সবক দেওয়ার সক্ষমতা অর্জন করে।"
                },
                {
                    "title": "উন্নত পর্যায় (দক্ষতা অর্জন)",
                    "desc": "মস্তিষ্ক দ্রুত তথ্য ধারণ করতে পারে। তখন শিক্ষার্থী অনায়াসে ৩০, ৪০ এমনকি ৬০ লাইন পর্যন্ত সবক দিতে সক্ষম হয়।"
                }
            ],
            "uniform": {
                "general": "নির্ধারিত ডিজাইনের সায়ান কালার শেরওয়ানি/পাঞ্জাবি (আরামদায়ক ফিটিংস), সুতোয় বুনানো সাদা টুপি, ডার্ক সায়ান প্যান্ট/পাজামা।",
                "takhsees": "সাদা পাঞ্জাবি, সাদা পাজামা, সাদা টুপি।"
            },
            "gallery": [
                {
                    "id": "hifz-gal-1",
                    "tag": "সালাত ও চরিত্র গঠন",
                    "title": "জামাতে সালাত ও প্রাত্যহিক ইসলামী অনুশাসন",
                    "desc": "প্রতি ওয়াক্তের নামাজে সময়ানুবর্তিতা, বিনম্র জামাত চর্চা ও সুন্নাহসম্মত জীবনাচরণ গঠন।",
                    "img": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Congregational_Prayer_Jamaat.jpg"
                },
                {
                    "id": "hifz-gal-2",
                    "tag": "হিফয ও নাযেরা পাঠ",
                    "title": "পোশাক ও শৃঙ্খলায় আদর্শ শিক্ষার্থী গঠন",
                    "desc": "ইউকা নির্ধারিত ড্রেসকোড ও পরিচ্ছন্ন পরিবেশে নিবিড় পাঠচর্চায় আত্মনিবেদিত ছাত্রবৃন্দ।",
                    "img": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Male_Student_Study_Desk.jpg"
                },
                {
                    "id": "hifz-gal-3",
                    "tag": "বালিকা হিফয শাখা",
                    "title": "শিক্ষিকার নিবিড় তত্ত্বাবধানে শ্রেণিকক্ষ পাঠদান",
                    "desc": "পর্দাপূর্ণ ও সুশৃঙ্খল পরিবেশে নারী শিক্ষিকাদের সরাসরি নির্দেশনায় পাঠ প্রস্তুতি ও হিফয তিলাওয়াত।",
                    "img": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Girls_Classroom_Teacher_Supervision.jpg"
                },
                {
                    "id": "hifz-gal-4",
                    "tag": "মূল্যায়ন ও পরীক্ষা",
                    "title": "সাপ্তাহিক ও মাসিক প্রগ্রেস মূল্যায়ন সেশন",
                    "desc": "প্রতিটি শিক্ষার্থীর তাজবীদ শুদ্ধতা ও সবক অগ্রগতির ধারাবাহিক রেকর্ড সংরক্ষণ ও পর্যবেক্ষণ।",
                    "img": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Girls_Section_Evaluation_Exam.jpg"
                },
                {
                    "id": "hifz-gal-5",
                    "tag": "উপদেষ্টা ও শিক্ষক",
                    "title": "শিক্ষক-শিক্ষার্থী পারস্পরিক মতবিনিময় ও দিকনির্দেশনা",
                    "desc": "অভিজ্ঞ হিফযুল কুরআন উস্তায ও উস্তাযাদের সার্বক্ষণিক দিকনির্দেশনা ও স্নেহপূর্ণ পাঠদান।",
                    "img": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Teachers_Mentoring_Assembly.jpg"
                },
                {
                    "id": "hifz-gal-6",
                    "tag": "বালক হিফয শাখা",
                    "title": "তাজবীদ ও নির্ভুল হরফ লেখার বুনিয়াদি চর্চা",
                    "desc": "শুধু মুখস্থ নয়, বরং নির্ভুলভাবে কুরআন লিখন ও আত্মস্থ করার সমন্বিত কৌশল।",
                    "img": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/hifz/UKA_Hifz_Male_Student_Writing_Practice.jpg"
                }
            ]
        },
        "cultural": {
            "hero": {
                "badge": "“এসো সংস্কৃতির ছোঁয়ায়”",
                "title": "ইউকা কালচারাল একাডেমি — মেধার বিকাশে সুস্থ ও আদর্শিক শিল্প-সংস্কৃতি",
                "slogan": "এসো সংস্কৃতির ছোঁয়ায়",
                "subTitle": "সুস্থ, সৃজনশীল ও মূল্যবোধনির্ভর সংস্কৃতিচর্চার মাধ্যমে নতুন প্রজন্মের প্রতিভা বিকাশে নিরলস কাজ করছে ইউকা কালচারাল একাডেমি। ইতোমধ্যে একাডেমির উদ্যোগে অসংখ্য মৌলিক গান, কবিতা এবং চিত্রকর্ম নির্মিত হয়েছে।",
                "heroImage": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Hero_Nasheed_Choir.jpg",
                "helpline": "01407063430"
            },
            "departments": [
                {
                    "id": "dept-music",
                    "name": "১. সংগীত বিভাগ",
                    "desc": "দেশাত্মবোধক, ইসলামী, লোকসংগীত, আধুনিক ও মৌলিক গানের ওপর তাত্ত্বিক ও ব্যবহারিক প্রশিক্ষণ। কণ্ঠের সঠিক পরিচর্যা, তাল-লয়, সুরের শুদ্ধতা ও মঞ্চ পরিবেশনা। অডিও-ভিডিও গান নির্মাণ এবং বিভিন্ন টেলিভিশন চ্যানেলে অংশগ্রহণের সুযোগ।",
                    "course": "কোর্স: সংগীত কোর্স (৬ মাস / ১ বছর)",
                    "icon": "music",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Music_Nasheed_Choir.jpg"
                },
                {
                    "id": "dept-recitation",
                    "name": "২. আবৃত্তি ও উপস্থাপনা বিভাগ",
                    "desc": "উচ্চারণের শুদ্ধতা, কণ্ঠস্বরের নিয়ন্ত্রণ, বাচনভঙ্গি, মঞ্চ উপস্থাপনা, সংবাদ পাঠ, সঞ্চালনা, বক্তৃতা এবং যোগাযোগ দক্ষতা উন্নয়নের বিশেষায়িত প্রশিক্ষণ। বিভিন্ন টেলিভিশন অনুষ্ঠান ও জাতীয় প্রতিযোগিতায় অংশগ্রহণের প্রস্তুতি।",
                    "course": "কোর্স: আবৃত্তি ও উপস্থাপনা (৬ মাস / ১ বছর)",
                    "icon": "mic",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_English_Extempore_Speech.jpg"
                },
                {
                    "id": "dept-art-calligraphy",
                    "name": "৩. চিত্রাঙ্কন ও ক্যালিগ্রাফি বিভাগ",
                    "desc": "পেনসিল স্কেচ, জলরং, প্যাস্টেল, অ্যাক্রেলিক ও স্থিরচিত্র। সাথে বাংলা, আরবি ও ইংরেজি ক্যালিগ্রাফির নান্দনিক রীতি, অক্ষরের সৌন্দর্য, ডিজাইন কম্পোজিশন ও ইসলামি অলংকরণ।",
                    "course": "কোর্স: চিত্রাঙ্কন ও ক্যালিগ্রাফি (৬ মাস / ১ বছর)",
                    "icon": "palette",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Arabic_Calligraphy_Art.jpg"
                }
            ],
            "courses": [
                {
                    "name": "সংগীত কোর্স",
                    "duration": "৬ মাস / ১ বছর",
                    "target": "সুর, তাল, উচ্চারণ ও মঞ্চ পরিবেশনা"
                },
                {
                    "name": "আবৃত্তি ও উপস্থাপনা কোর্স",
                    "duration": "৬ মাস / ১ বছর",
                    "target": "বাচনভঙ্গি, সংবাদ পাঠ ও বিতর্ক"
                },
                {
                    "name": "চিত্রাঙ্কন ও ক্যালিগ্রাফি কোর্স",
                    "duration": "৬ মাস / ১ বছর",
                    "target": "স্কেচ, রং ও ত্রিমাত্রিক ক্যালিগ্রাফি"
                }
            ],
            "stage": {
                "badge": "জাতীয় প্ল্যাটফর্ম",
                "title": "টেলিভিশন চ্যানেল, প্রদর্শনী ও জাতীয় প্রতিযোগিতায় অংশগ্রহণ",
                "desc": "ইউকা কালচারাল একাডেমির শিক্ষার্থীদের শুধু একাডেমির চার দেয়ালের মধ্যে আবদ্ধ রাখা হয় না। তাদের প্রতিভাকে দেশব্যাপী ছড়িয়ে দিতে নিয়মিতভাবে বিভিন্ন টেলিভিশন অনুষ্ঠান, বিশেষ সাংস্কৃতিক মঞ্চ ও চিত্র প্রদর্শনীতে অংশ নেওয়ার প্ল্যাটফর্ম তৈরি করা হয়।",
                "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Television_GTV_Broadcast.jpg"
            },
            "gallery": [
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Hero_Nasheed_Choir.jpg",
                    "title": "মৌলিক নাশিদ ও সংগীত কয়্যার",
                    "badge": "হামদ-নাত ও নাশিদ"
                },
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Recitation_Cadet_Mic.jpg",
                    "title": "মঞ্চে বাচনভঙ্গি ও শুদ্ধ আবৃত্তি চর্চা",
                    "badge": "আবৃত্তি ও সঞ্চালনা"
                },
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Arabic_Calligraphy_Art.jpg",
                    "title": "ইসলামিক ক্যালিগ্রাফি ও চারুকলা",
                    "badge": "চারুকলা ও ক্যালিগ্রাফি"
                },
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/cultural/UKA_Cultural_Academy_Qirat_Nasheed_Solo.jpg",
                    "title": "জাতীয় দিবস ও সাংস্কৃতিক পরিবেশনা",
                    "badge": "একক পরিবেশনা"
                }
            ],
            "videos": [
                {
                    "id": "vid-1",
                    "title": "সংগীত প্রশিক্ষণ — দেশাত্মবোধক, ইসলামী ও মৌলিক গান",
                    "subtitle": "কণ্ঠের সঠিক পরিচর্যা, তাল-লয়, সুরের শুদ্ধতা ও মঞ্চ পরিবেশনা",
                    "badge": "সংগীত বিভাগ",
                    "url": "https://www.youtube.com/watch?v=M7lc1UVf-VE"
                },
                {
                    "id": "vid-2",
                    "title": "আবৃত্তি ও উপস্থাপনা কর্মশালা — শুদ্ধ বাচনভঙ্গি ও সঞ্চালনা",
                    "subtitle": "উচ্চারণের শুদ্ধতা, কণ্ঠস্বরের নিয়ন্ত্রণ ও যোগাযোগ দক্ষতা উন্নয়ন",
                    "badge": "আবৃত্তি ও উপস্থাপনা",
                    "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                },
                {
                    "id": "vid-3",
                    "title": "চিত্রাঙ্কন ও ক্যালিগ্রাফি প্রদর্শনী — সৃজনশীল শিল্পকর্ম",
                    "subtitle": "পেন্সিল স্কেচ, জলরং এবং বাংলা, আরবি ও ইংরেজি ক্যালিগ্রাফির নান্দনিক রীতি",
                    "badge": "চিত্রাঙ্কন ও ক্যালিগ্রাফি",
                    "url": "https://www.youtube.com/watch?v=L_LUpnjgPso"
                },
                {
                    "id": "vid-4",
                    "title": "জাতীয় মঞ্চ ও টেলিভিশন চ্যানেলে শিক্ষার্থীদের পরিবেশনা",
                    "subtitle": "দেশের বিভিন্ন সাংস্কৃতিক অনুষ্ঠান, বিতর্ক ও বিশেষ মঞ্চে অংশগ্রহণ",
                    "badge": "মঞ্চ ও মিডিয়া প্ল্যাটফর্ম",
                    "url": "https://www.youtube.com/watch?v=ZbZSe6N_BXs"
                }
            ]
        },
        
        "karate": {
            "hero": {
                "badge": "আত্মরক্ষায়-শৃঙ্খলায়-আত্মবিশ্বাসে",
                "title": "ইউকা কারাতে ক্লাব — শারীরিক সক্ষমতা, মানসিক দৃঢ়তা ও আত্মরক্ষার শিক্ষা",
                "slogan": "আত্মরক্ষায়-শৃঙ্খলায়-আত্মবিশ্বাসে",
                "subTitle": "কারাতে শুধু একটি মার্শাল আর্ট নয়, এটি একটি জীবনদর্শন। নিয়মিত কারাতে প্রশিক্ষণের মাধ্যমে একজন শিক্ষার্থী শারীরিকভাবে সুস্থ, মানসিকভাবে দৃঢ়, আত্মবিশ্বাসী, শৃঙ্খলাবদ্ধ এবং আত্মরক্ষায় সক্ষম হয়ে উঠতে পারে। বালক ও বালিকাদের জন্য রয়েছে সম্পূর্ণ পৃথক ব্যাচ।",
                "heroImage": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Academy_Kata_Practice.png",
                "helpline": "+৮৮০ ১৭০০-০০০০০০"
            },
            "batches": {
                "boys": {
                    "title": "১. বালকদের জন্য পৃথক ব্যাচ",
                    "badge": "পুরুষ ব্ল্যাক বেল্ট ইনস্ট্রাক্টর",
                    "desc": "অভিজ্ঞ পুরুষ ব্ল্যাক বেল্ট ট্রেনারের সার্বক্ষণিক নিবিড় তত্ত্বাবধানে শারীরিক শক্তি, ক্ষিপ্রতা, সহনশীলতা ও কাতা-কুমিতে অনুশীলনের সুশৃঙ্খল প্রশিক্ষণ।",
                    "features": "সহনশীলতা, পেশিশক্তি বৃদ্ধি ও নিয়মিত বেল্ট গ্রেডিং পরীক্ষা",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Students_Practicing_in_Formation.png"
                },
                "girls": {
                    "title": "২. বালিকাদের জন্য পৃথক ব্যাচ",
                    "badge": "নিরাপদ ও শালীন সেলফ-ডিফেন্স",
                    "desc": "নারী শিক্ষার্থীদের জন্য নিরাপদ, শালীন ও স্বাচ্ছন্দ্যপূর্ণ পরিবেশে বাস্তব জীবনে অপ্রত্যাশিত বিপদ মোকাবিলা ও বাস্তবমুখী সেলফ-ডিফেন্স প্রশিক্ষণ।",
                    "features": "তাৎক্ষণিক আত্মরক্ষা কৌশল ও মানসিক আত্মবিশ্বাস বৃদ্ধি",
                    "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80"
                }
            },
            "goals": [
                { "title": "শারীরিক শক্তি ও ফিটনেস বৃদ্ধি", "desc": "স্ট্যামিনা, ফ্লেক্সিবিলিটি ও সামগ্রিক শারীরিক সহনশীলতা বৃদ্ধি।" },
                { "title": "আত্মরক্ষার দক্ষতা অর্জন", "desc": "বাস্তব জীবনের অনাকাঙ্ক্ষিত পরিস্থিতি সফলভাবে মোকাবিলার কৌশল।" },
                { "title": "মনোযোগ ও মানসিক দৃঢ়তা বৃদ্ধি", "desc": "একাগ্রতা, মানসিক স্থৈর্য ও যেকোনো পরিস্থিতিতে শান্ত থাকার অভ্যাস।" },
                { "title": "আত্মনিয়ন্ত্রণ ও শৃঙ্খলা গড়ে তোলা", "desc": "আবেগ নিয়ন্ত্রণ, নিয়মনিষ্ঠা ও চারিত্রিক শৃঙ্খলাবোধ সৃষ্টি।" },
                { "title": "আত্মবিশ্বাস বৃদ্ধি", "desc": "যেকোনো চ্যালেঞ্জ আত্মবিশ্বাসের সাথে দৃঢ়ভাবে মোকাবিলার মানসিকতা।" },
                { "title": "নেতৃত্ব ও দায়িত্ববোধ তৈরি করা", "desc": "সহমর্মিতা, দায়িত্বশীলতা ও ইতিবাচক নেতৃত্বদানের মানসিক প্রস্তুতি।" }
            ],
            "courses": [
                {
                    "name": "প্রাথমিক কারাতে প্রশিক্ষণ",
                    "badge": "কোর্স ০১",
                    "desc": "শারীরিক ফিটনেস, ব্যালান্স, মৌলিক অবস্থান (Stance), প্রাথমিক পাঞ্চ, কিক এবং ওয়ার্ম-আপ শরীরচর্চা।"
                },
                {
                    "name": "বেসিক কারাতে প্রশিক্ষণ",
                    "badge": "কোর্স ০২",
                    "desc": "ব্লক, কাউন্টার স্ট্রাইক, কাতা (Kata) ফর্ম অনুশীলন, ট্যাকটিকাল ফুটওয়ার্ক এবং কালার বেল্ট গ্রেডিং পরীক্ষা।"
                },
                {
                    "name": "সেলফ-ডিফেন্স প্রশিক্ষণ",
                    "badge": "কোর্স ০৩",
                    "desc": "বাস্তব জীবনের অপ্রত্যাশিত বিপদ ও তাৎক্ষণিক আক্রমণের মুখে শান্ত থেকে কার্যকর আত্মরক্ষার বাস্তব প্রয়োগ।"
                }
            ],
            "pillars": [
                {
                    "title": "Kata (কাতা)",
                    "badge": "স্তম্ভ ০১",
                    "desc": "ধারাবাহিক আত্মরক্ষা ও আক্রমণের সুশৃঙ্খল শারীরিক ফর্ম ও নিখুঁত শৈল্পিক ভঙ্গি।"
                },
                {
                    "title": "Kumite (কুমিতে)",
                    "badge": "স্তম্ভ ০২",
                    "desc": "নিয়ন্ত্রিত স্পারিং ও প্রতিপক্ষের আক্রমণ সফলভাবে প্রতিহত করার বাস্তব কৌশল।"
                },
                {
                    "title": "Physical Fitness",
                    "badge": "স্তম্ভ ০৩",
                    "desc": "সহনশীলতা, স্ট্যামিনা, পেশিশক্তি ও শারীরিক ক্ষিপ্রতা বৃদ্ধির সুনির্দিষ্ট ওয়ার্কআউট।"
                },
                {
                    "title": "Competition Discipline",
                    "badge": "স্তম্ভ ০৪",
                    "desc": "নিয়মানুবর্তিতা, আত্মনিয়ন্ত্রণ, প্রতিপক্ষের প্রতি সম্মান ও খেলার আন্তর্জাতিক নিয়মকানুন।"
                }
            ],
            "videos": [
                {
                    "url": "https://www.youtube.com/embed/M7lc1UVf-VE?rel=0&modestbranding=1",
                    "title": "কাতা ও মৌলিক শারীরিক স্ট্যান্স প্রশিক্ষণ",
                    "subtitle": "সুশৃঙ্খল ভঙ্গি ও ধারাবাহিক কাতা অনুশীলনের প্রামাণ্য প্রদর্শনী",
                    "badge": "ভিডিও ০১ · কাতা ফর্ম"
                },
                {
                    "url": "https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1",
                    "title": "বাস্তবমুখী সেলফ-ডিফেন্স ও কুমিতে টেকনিক",
                    "subtitle": "নিয়ন্ত্রিত স্পারিং ও আত্মরক্ষার তাৎক্ষণিক কলাকৌশল",
                    "badge": "ভিডিও ০২ · সেলফ-ডিফেন্স"
                }
            ],
            "gallery": [
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Academy_Kata_Practice.png",
                    "title": "কাতা ফর্ম ও নিখুঁত শারীরিক শৈলী",
                    "subtitle": "অভিজ্ঞ প্রশিক্ষকের নির্দেশনায় সুশৃঙ্খল কাতা ও পাঞ্চ অনুশীলন।"
                },
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Academy_Sparring_Stance.png",
                    "title": "কুমিতে ও প্রতিযোগিতামূলক স্পারিং",
                    "subtitle": "কারাতে একাডেমি শীতো-রিউ আন্তর্জাতিক মানসম্মত স্পারিং ড্রিল।"
                },
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Students_in_Formation.png",
                    "title": "সুশৃঙ্খল শারীরিক গঠন ও একাগ্রতা",
                    "subtitle": "লাইন ড্রিল ও পারফেক্ট সাইড-পাঞ্চ অনুশীলনে একাগ্রতা ও শৃঙ্খলা।"
                },
                {
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/karate/Karate_Students_Practicing_in_Formation.png",
                    "title": "দলগত কাতা ও আত্মরক্ষা কৌশল",
                    "subtitle": "সকল শিক্ষার্থীর সমন্বিত মুভমেন্ট ও পেশিশক্তির ধারাবাহিক চর্চা।"
                }
            ]
        },
        "publication": {
            "hero": {
                "badge": "আধুনিক মানসম্মত সমন্বিত শিক্ষাক্রম",
                "title": "ইউকা পাবলিকেশন — গবেষণাভিত্তিক পাঠ্যবই, ইসলামিক সিরিজ ও দক্ষতাভিত্তিক খাতা",
                "slogan": "আধুনিক মানসম্মত সমন্বিত শিক্ষাক্রম",
                "subTitle": "মানসম্মত শিক্ষা নিশ্চিত করার লক্ষ্যে ইউকা পাবলিকেশন গবেষণা, অভিজ্ঞতা এবং আধুনিক শিক্ষাবিজ্ঞানের সমন্বয়ে শিক্ষার্থী-কেন্দ্রিক শিক্ষা উপকরণ প্রকাশ করে আসছে। প্রতিটি প্রকাশনার পেছনে অভিজ্ঞ শিক্ষক, গবেষক, ভাষাবিদ ও শিশুমনস্তত্ত্ব বিশেষজ্ঞদের সমন্বয়ে গঠিত পৃথক সম্পাদকীয় বোর্ড কাজ করে।",
                "heroImage": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Hatekhori.png",
                "helpline": "+৮৮০ ১৭০০-০০০০০০"
            },
            "featuredBooks": [
                {
                    "id": "book-1",
                    "title": "ইউকা হাতেখড়ি",
                    "level": "প্লে ও নার্সারি স্তর",
                    "category": "গবেষণাভিত্তিক পাঠ্যবই",
                    "badge": "পাঠ্যবই ০১",
                    "desc": "ভাষার প্রাথমিক পরিচয়, ছবি দেখে শেখা ও শিশুদের আনন্দময় হাতেখড়ির আকর্ষণীয় বিন্যাস।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Hatekhori.png"
                },
                {
                    "id": "book-2",
                    "title": "কায়দা",
                    "level": "নুরানি ও নাযেরা স্তর",
                    "category": "গবেষণাভিত্তিক পাঠ্যবই",
                    "badge": "পাঠ্যবই ০২",
                    "desc": "সহজ নুরানি কায়দা, তাজবিদ ও শুদ্ধ উচ্চারণে পবিত্র কুরআন তিলাওয়াত শিক্ষার বুনিয়াদ।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_6_copy.png"
                },
                {
                    "id": "book-3",
                    "title": "মৌলিক বার্তা",
                    "level": "নুরানি, নাযেরা ও হিফয",
                    "category": "গবেষণাভিত্তিক পাঠ্যবই",
                    "badge": "পাঠ্যবই ০৩",
                    "desc": "হিফয ও নুরানি শিক্ষার্থীদের জন্য জীবনঘনিষ্ঠ মৌলিক দ্বীনি শিক্ষা, শিষ্টাচার ও পাঠ পরিকল্পনা।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_4_copy.png"
                },
                {
                    "id": "book-4",
                    "title": "ইউকা হিফয স্কুল প্রসপেক্টাস ও সিলেবাস",
                    "level": "নুরানি, নাযেরা, হিফয ও জেনারেল",
                    "category": "গবেষণাভিত্তিক পাঠ্যবই",
                    "badge": "পাঠ্যবই ০৪",
                    "desc": "পূর্ণাঙ্গ একাডেমিক সিলেবাস, সেমিস্টারভিত্তিক পাঠ পরিকল্পনা ও পাঠ্যক্রমের বিশদ বিবরণ।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Silybas_copy.png"
                },
                {
                    "id": "book-5",
                    "title": "সুরা ফাতিহাসহ আমপারা",
                    "level": "হিফয ও নাযেরা পাঠ",
                    "category": "ইসলামি শিক্ষা সিরিজ",
                    "badge": "ইসলামি গ্রন্থ ০১",
                    "desc": "শুদ্ধ মাখরাজ, তাজবীদ নিয়ম এবং আমপারার ছোট সূরাসমূহের সহজ অর্থ ও ধারাবাহিক পঠন।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_2_copy.png"
                },
                {
                    "id": "book-6",
                    "title": "অর্থ বুঝে সালাত পড়ি",
                    "level": "বিশুদ্ধ ইবাদত ও নামাজ",
                    "category": "ইসলামি শিক্ষা সিরিজ",
                    "badge": "ইসলামি গ্রন্থ ০২",
                    "desc": "নামাজের প্রতিটি রুকন, তাসবিহ, মাসনূন দু'আ ও তিলাওয়াতের সহজবোধ্য বাংলা অর্থ ও মনসংযোগ।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_5_copy.png"
                },
                {
                    "id": "book-7",
                    "title": "জীবনঘনিষ্ঠ ৪০ হাদিস",
                    "level": "উত্তম চরিত্র ও শিষ্টাচার",
                    "category": "ইসলামি শিক্ষা সিরিজ",
                    "badge": "ইসলামি গ্রন্থ ০৩",
                    "desc": "বাস্তব জীবনের উপযোগী প্রাত্যহিক আমল, বড়দের সম্মান, সদাচার ও উন্নত চারিত্রিক শিষ্টাচার।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_3_copy.png"
                },
                {
                    "id": "book-8",
                    "title": "কুরআন ও হাদিসের আলোকে দু‘আ ও মাসায়েল",
                    "level": "প্রাত্যহিক দু‘আ ও বিধিবিধান",
                    "category": "ইসলামি শিক্ষা সিরিজ",
                    "badge": "ইসলামি গ্রন্থ ০৪",
                    "desc": "দৈনন্দিন জীবনের প্রয়োজনীয় সহিহ দু‘আ, জিকির ও জরুরি মাসয়ালা-মাসায়েল সংকলন।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_7_copy.png"
                },
                {
                    "id": "book-9",
                    "title": "আল-কুরআনের সংক্ষিপ্ত অভিধান ও অর্থসহ নির্বাচিত আয়াত",
                    "level": "হিফয ও একাডেমি স্তর",
                    "category": "ইসলামি শিক্ষা সিরিজ",
                    "badge": "ইসলামি গ্রন্থ ০৫",
                    "desc": "আল-কুরআনের বহুল ব্যবহৃত শব্দের অর্থ ও জীবনঘনিষ্ঠ নির্বাচিত আয়াতের প্রাঞ্জল অনুবাদ।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/Book_Mockup-1_8_copy.png"
                }
            ],
            "diaries": [
                {
                    "title": "স্টুডেন্টস ডায়েরি",
                    "level": "কলেজিয়েট স্কুল",
                    "badge": "একাডেমিক ডায়েরি",
                    "desc": "দৈনন্দিন পাঠ পরিকল্পনা, হোমওয়ার্ক ট্র্যাকিং ও শিক্ষক-অভিভাবক কার্যকর যোগাযোগ।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/p-1.jpg"
                },
                {
                    "title": "হিফয প্রগ্রেস রিপোর্ট",
                    "level": "হিফযুল কুরআন",
                    "badge": "হিফয ডায়েরি",
                    "desc": "নতুন ছবক, সাত ছবক ও আমোখতা (রিভিশন) ট্র্যাকিংয়ের পূর্ণাঙ্গ দৈনিক ও মাসিক রিপোর্ট।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/p-2.jpg"
                },
                {
                    "title": "নুরানি প্রগ্রেস রিপোর্ট",
                    "level": "নূরানী স্তর",
                    "badge": "নূরানী ডায়েরি",
                    "desc": "নূরানী কায়দা, হরফ শিক্ষা ও মাখরাজ মূল্যায়নের ধারাবাহিক সাপ্তাহিক অগ্রগতি কার্ড।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/p-3.jpg"
                },
                {
                    "title": "নাযেরা প্রগ্রেস রিপোর্ট",
                    "level": "নাযেরা স্তর",
                    "badge": "নাযেরা ডায়েরি",
                    "desc": "কুরআন নাযেরা তিলাওয়াত ও শুদ্ধ উচ্চারণের সার্বক্ষণিক নিরীক্ষণ ডায়েরি।",
                    "image": "https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/books/p-4.jpg"
                }
            ],
            "series": [
                {
                    "category": "গবেষণাভিত্তিক পাঠ্যবই",
                    "badge": "প্রি-প্রাইমারি ও প্রাথমিক",
                    "desc": "শিশুদের বয়স, শেখার ধরন এবং ধাপে ধাপে দক্ষতা অর্জনের বিষয়টি বিবেচনায় রেখে আকর্ষণীয় বিন্যাস ও গবেষণালব্ধ পদ্ধতিতে প্রস্তুত।",
                    "books": [
                        "ইউকা হাতেখড়ি (প্লে-নার্সারি)",
                        "ইউকা জুনিয়র",
                        "ইউকা সিনিয়র",
                        "বাংলা হাতেখড়ি"
                    ]
                },
                {
                    "category": "ইসলামিক শিক্ষা সিরিজ",
                    "badge": "নৈতিক ও আদর্শিক বিকাশ",
                    "desc": "সহজ ভাষা, প্রাসঙ্গিক ব্যাখ্যা ও জীবনঘনিষ্ঠ উপস্থাপনার মাধ্যমে সঠিক বিশ্বাস, বিশুদ্ধ ইবাদত ও উত্তম চরিত্র গঠনের প্রকাশনা।",
                    "books": [
                        "আল কুরআন চয়নিকা",
                        "জীবনঘনিষ্ঠ ৪০ হাদিস",
                        "সুরা ফাতিহাসহ আমপারা",
                        "সংক্ষিপ্ত কুরআনিক অভিধান ও অর্থসহ নির্বাচিত আয়াত",
                        "কুরআন ও হাদিসের আলোকে দু’আ ও মাসায়েল",
                        "কায়দা",
                        "মৌলিক বার্তা",
                        "অর্থ বুঝে সালাত পড়ি"
                    ]
                },
                {
                    "category": "দক্ষতাভিত্তিক অনুশীলন খাতা",
                    "badge": "হাতের লেখা ও নান্দনিক রুচি",
                    "desc": "শ্রেণিভিত্তিক শিক্ষার লক্ষ্য, পর্যাপ্ত অনুশীলনের সুযোগ এবং ধারাবাহিক মূল্যায়নের মাধ্যমে সৃজনশীলতা ও আত্মবিশ্বাস অর্জন।",
                    "books": [
                        "লেখা শিখি",
                        "লেখা অনুশীলন",
                        "বর্ণ ও শব্দ অনুশীলন",
                        "বাক্য অনুশীলন",
                        "রাইটিং প্র্যাকটিস",
                        "গণিত অনুশীলন",
                        "আরবি অনুশীলন",
                        "আর্ট ও ক্যালিগ্রাফি খাতা (ছোট ও বড়)"
                    ]
                },
                {
                    "category": "বিষয়ভিত্তিক খাতা ও মূল্যায়ন রিপোর্ট",
                    "badge": "একাডেমিক প্রগ্রেস ও ট্র্যাকিং",
                    "desc": "বিদ্যালয়, শিক্ষক ও অভিভাবকের মধ্যে কার্যকর যোগাযোগ এবং শিক্ষার্থীর ব্যক্তিগত অগ্রগতি সংরক্ষণের বিশেষ ডায়েরি ও রিপোর্ট।",
                    "books": [
                        "স্টুডেন্টস ডায়েরি",
                        "নুরানি প্রগ্রেস রিপোর্ট",
                        "নাযেরা প্রগ্রেস রিপোর্ট",
                        "হিফয প্রগ্রেস রিপোর্ট",
                        "বাংলা, ইংরেজি, আরবি ও গণিত সাধারণ খাতা"
                    ]
                }
            ]
        }
    },
    admission: {
        hero: {
            badge: "২০২৭ শিক্ষাবর্ষে ভর্তি চলছে · প্লে-কেজি থেকে ৯ম শ্রেণি ও হিফযুল কুরআন",
            title: "ইউকা কলেজিয়েট স্কুল — আদর্শিক শিক্ষা, আধুনিক জ্ঞান ও আলোকিত ভবিষ্যতের সুন্দর সূচনা",
            slogan: "সঠিক জ্ঞান ও উন্নত জীবনাদর্শে গড়ে উঠুক আপনার সন্তানের সফল আগামী",
            subTitle: "আপনার সন্তানের মেধা ও চারিত্রিক উৎকর্ষ সাধনে ইউকা কলেজিয়েট স্কুল দিচ্ছে এক সমন্বিত শিক্ষাদর্শন। অভিজ্ঞ শিক্ষকমণ্ডলীর সার্বক্ষণিক নিবিড় পরিচর্যা, পৃথক বালক-বালিকা ক্যাম্পাস এবং প্রাইভেট-কোচিং নির্ভরতামুক্ত স্বাবলম্বী শিক্ষাব্যবস্থা।",
            helpline: "+৮৮০ ১৭০০-০০০০০০"
        },
        fees: {
            newStudentOneTime: "৩৪,০০০/-",
            readmissionOneTime: "১৪,০০০/-",
            tuitionPrimary: "২,৫০০/-",
            tuitionSecondary: "৩,০০০/-",
            hostelMonthly: "১৬,০০০/-"
        }
    }
  };

  const UKACMS = {
    getData: function () {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          const merged = Object.assign({}, DEFAULT_SITE_DATA, parsed);
          merged.general = Object.assign({}, DEFAULT_SITE_DATA.general, merged.general || {});
          // Auto-migrate address & numbers to official Banasree address and contact numbers
          if (merged.general) {
            if (!merged.general.campusAddress || merged.general.campusAddress.includes('সাঁতারকুল') || merged.general.campusAddress.includes('সাতারকুল') || merged.general.campusAddress.includes('Avenue/8')) {
              merged.general.campusAddress = DEFAULT_SITE_DATA.general.campusAddress;
            }
            if (!merged.general.helplinePhone) {
              merged.general.helplinePhone = DEFAULT_SITE_DATA.general.helplinePhone;
            }
            if (!merged.general.helplinePhoneAlt) {
              merged.general.helplinePhoneAlt = DEFAULT_SITE_DATA.general.helplinePhoneAlt;
            }
            if (!merged.general.whatsappNumber) {
              merged.general.whatsappNumber = DEFAULT_SITE_DATA.general.whatsappNumber;
            }
          }
          // Ensure social links have fallback defaults
          if (merged.general) {
            if (!merged.general.facebookUrl) {
              merged.general.facebookUrl = DEFAULT_SITE_DATA.general.facebookUrl;
            }
            if (!merged.general.youtubeUrl) {
              merged.general.youtubeUrl = DEFAULT_SITE_DATA.general.youtubeUrl;
            }
          }
          // Ensure all gallery cards are present
          if (!merged.gallery || merged.gallery.length < DEFAULT_SITE_DATA.gallery.length) {
            merged.gallery = DEFAULT_SITE_DATA.gallery.map((defItem, idx) => {
              return (merged.gallery && merged.gallery[idx]) ? Object.assign({}, defItem, merged.gallery[idx]) : defItem;
            });
          }
          // Ensure admission data is present
          if (!merged.admission) {
            merged.admission = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.admission));
          } else {
            merged.admission.hero = Object.assign({}, DEFAULT_SITE_DATA.admission.hero, merged.admission.hero);
            merged.admission.fees = Object.assign({}, DEFAULT_SITE_DATA.admission.fees, merged.admission.fees);
          }
          // Ensure leadership data is present with fallback defaults
          if (!merged.leadership) {
            merged.leadership = DEFAULT_SITE_DATA.leadership;
          } else {
            merged.leadership.chairman = Object.assign({}, DEFAULT_SITE_DATA.leadership.chairman, merged.leadership.chairman || {});
            merged.leadership.principal = Object.assign({}, DEFAULT_SITE_DATA.leadership.principal, merged.leadership.principal || {});
          }
          // Auto-migrate faculty images & ensure chairman, principal, advisor images are present
          if (merged.faculty) {
            if (!merged.faculty.some(f => f.category === 'chairman' || f.id === 'chairman-1')) {
              merged.faculty.unshift(JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.faculty[0])));
            }
            merged.faculty.forEach(f => {
              if (f.id === 'chairman-1' && (!f.imageUrl || f.imageUrl.includes('unsplash'))) {
                f.imageUrl = DEFAULT_SITE_DATA.faculty[0].imageUrl;
              }
              if (f.id === 'principal-1' && (!f.imageUrl || f.imageUrl.includes('unsplash'))) {
                f.imageUrl = DEFAULT_SITE_DATA.faculty[1].imageUrl;
              }
              if (f.id === 'advisor-1' && (!f.imageUrl || f.imageUrl.includes('unsplash'))) {
                f.imageUrl = DEFAULT_SITE_DATA.faculty[2].imageUrl;
              }
            });
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch(e){}
          }
          // Ensure all 10 pillars with images are loaded
          if (!merged.pillars || merged.pillars.length < DEFAULT_SITE_DATA.pillars.length || !merged.pillars[0] || !merged.pillars[0].imageUrl) {
            merged.pillars = DEFAULT_SITE_DATA.pillars.map((defItem, idx) => {
              return (merged.pillars && merged.pillars[idx] && merged.pillars[idx].imageUrl) ? Object.assign({}, defItem, merged.pillars[idx]) : defItem;
            });
          }
          // Ensure principalVideo data is present and updated
          if (!merged.principalVideo || merged.principalVideo.title === 'ইউকা কলেজিয়েট স্কুল প্রতিষ্ঠার পটভূমি ও শিক্ষাদর্শন') {
            merged.principalVideo = Object.assign({}, DEFAULT_SITE_DATA.principalVideo, merged.principalVideo || {});
            merged.principalVideo.title = DEFAULT_SITE_DATA.principalVideo.title;
            merged.principalVideo.badge = DEFAULT_SITE_DATA.principalVideo.badge;
            merged.principalVideo.subtitle = DEFAULT_SITE_DATA.principalVideo.subtitle;
          } else {
            merged.principalVideo = Object.assign({}, DEFAULT_SITE_DATA.principalVideo, merged.principalVideo);
          }
          // Ensure academics data is present
          if (!merged.academics || !merged.academics.hero || !merged.academics.hero.heroImage) {
            merged.academics = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.academics));
          } else {
            merged.academics.hero = Object.assign({}, DEFAULT_SITE_DATA.academics.hero, merged.academics.hero || {});
            merged.academics.stages = Object.assign({}, DEFAULT_SITE_DATA.academics.stages, merged.academics.stages || {});
            merged.academics.cocurricular = Object.assign({}, DEFAULT_SITE_DATA.academics.cocurricular, merged.academics.cocurricular || {});
          }

          // Auto-heal 4 houses description in academics cocurricular
          if (merged.academics && merged.academics.cocurricular && merged.academics.cocurricular.houses) {
            if (!merged.academics.cocurricular.houses.desc || merged.academics.cocurricular.houses.desc.includes('আবু বকর') || merged.academics.cocurricular.houses.desc.includes('উমর')) {
              merged.academics.cocurricular.houses.desc = DEFAULT_SITE_DATA.academics.cocurricular.houses.desc;
            }
          }

          // Ensure faculty data is present
          if (!merged.faculty || !Array.isArray(merged.faculty) || merged.faculty.length === 0) {
            merged.faculty = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.faculty));
          }

          // Clean up any stale/unverified AC strings in transport from previous cache
          if (merged.transport && merged.transport.hero) {
            if (!merged.transport.hero.badge || merged.transport.hero.badge.includes('শীতাতপ') || merged.transport.hero.badge.includes('এসি')) {
              merged.transport.hero.badge = 'পরিবেশবান্ধব ই-বাস ও মাইক্রোবাস ব্যবস্থা';
            }
            if (!merged.transport.hero.subTitle || merged.transport.hero.subTitle.includes('শীতাতপ') || merged.transport.hero.subTitle.includes('এসি')) {
              merged.transport.hero.subTitle = 'শিক্ষার্থীদের নিরাপদ ও আরামদায়ক যাতায়াতে পরিচালিত হচ্ছে পরিবেশবান্ধব আধুনিক ই-বাস (E-Bus) ও বিশেষ প্রাতিষ্ঠানিক মাইক্রোবাস সার্ভিস। নির্দিষ্ট সময় ও পয়েন্টে চালক, আয়া ও বয়দের সহায়তায় নিবিড় তত্ত্বাবধানে শিক্ষার্থীদের আনা-নেওয়া সম্পন্ন হয়।';
            }
          }

          if (merged.transport) {
            if (!merged.transport.vehicles || !Array.isArray(merged.transport.vehicles) || merged.transport.vehicles.length === 0) {
              merged.transport.vehicles = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.transport.vehicles));
            }
          }

          if (!merged.notices || !Array.isArray(merged.notices) || merged.notices.length === 0) {
            merged.notices = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.notices));
          }
          if (!merged.wings) {
            merged.wings = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.wings));
          } else {
            // Ensure each wing is present and deeply populated
            ['hifz', 'cultural', 'karate', 'publication'].forEach(wKey => {
              if (!merged.wings[wKey]) {
                merged.wings[wKey] = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.wings[wKey]));
              }
            });

            // Deep merge & auto-heal Hifz School data
            const defHifz = DEFAULT_SITE_DATA.wings.hifz;
            const hfz = merged.wings.hifz;
            hfz.hero = Object.assign({}, defHifz.hero, hfz.hero || {});
            if (!hfz.hero.heroImage) hfz.hero.heroImage = defHifz.hero.heroImage;

            if (!Array.isArray(hfz.departments) || hfz.departments.length < 3) {
              hfz.departments = JSON.parse(JSON.stringify(defHifz.departments));
            } else {
              defHifz.departments.forEach((defD, idx) => {
                if (!hfz.departments[idx]) hfz.departments[idx] = Object.assign({}, defD);
                if (!hfz.departments[idx].name) hfz.departments[idx].name = defD.name;
                if (!hfz.departments[idx].desc) hfz.departments[idx].desc = defD.desc;
              });
            }

            if (!Array.isArray(hfz.courses) || hfz.courses.length < 5) {
              hfz.courses = JSON.parse(JSON.stringify(defHifz.courses));
            } else {
              defHifz.courses.forEach((defC, idx) => {
                if (!hfz.courses[idx]) hfz.courses[idx] = Object.assign({}, defC);
                if (!hfz.courses[idx].title) hfz.courses[idx].title = defC.title;
                if (!hfz.courses[idx].duration) hfz.courses[idx].duration = defC.duration;
                if (!hfz.courses[idx].desc) hfz.courses[idx].desc = defC.desc;
                if (!hfz.courses[idx].badge) hfz.courses[idx].badge = defC.badge;
              });
            }

            if (!Array.isArray(hfz.gallery) || hfz.gallery.length === 0) {
              hfz.gallery = JSON.parse(JSON.stringify(defHifz.gallery));
            } else {
              hfz.gallery = hfz.gallery.map((g, idx) => {
                const defG = (defHifz.gallery && defHifz.gallery[idx]) || {};
                if (typeof g === 'string') {
                  return {
                    id: defG.id || `hifz-gal-${idx + 1}`,
                    tag: defG.tag || 'ক্যাম্পাস স্থিরচিত্র',
                    title: defG.title || 'ইউকা হিফয স্কুল',
                    desc: defG.desc || 'আনন্দময় শিক্ষাবান্ধব পরিবেশ।',
                    img: g
                  };
                }
                return Object.assign({}, defG, g);
              });
            }

            // Deep merge & auto-heal Cultural Academy data
            const defCult = DEFAULT_SITE_DATA.wings.cultural;
            const c = merged.wings.cultural;
            c.hero = Object.assign({}, defCult.hero, c.hero || {});
            if (!c.hero.heroImage || c.hero.heroImage.includes('unsplash.com')) c.hero.heroImage = defCult.hero.heroImage;
            if (merged.homeWings && (!merged.homeWings.cultural || merged.homeWings.cultural.includes('unsplash.com'))) {
              merged.homeWings.cultural = DEFAULT_SITE_DATA.homeWings.cultural;
            }

            if (!c.stage || typeof c.stage !== 'object' || !c.stage.image) {
              c.stage = JSON.parse(JSON.stringify(defCult.stage));
            } else {
              c.stage.badge = c.stage.badge || defCult.stage.badge;
              c.stage.title = c.stage.title || defCult.stage.title;
              c.stage.desc = c.stage.desc || defCult.stage.desc;
              c.stage.image = (!c.stage.image || c.stage.image.includes('unsplash.com')) ? defCult.stage.image : c.stage.image;
            }

            if (!Array.isArray(c.gallery) || c.gallery.length === 0 || typeof c.gallery[0] === 'string' || !c.gallery[0].title) {
              c.gallery = JSON.parse(JSON.stringify(defCult.gallery));
            } else {
              defCult.gallery.forEach((defG, idx) => {
                if (!c.gallery[idx]) c.gallery[idx] = Object.assign({}, defG);
                if (!c.gallery[idx].image || c.gallery[idx].image.includes('unsplash.com')) c.gallery[idx].image = defG.image;
                if (!c.gallery[idx].title) c.gallery[idx].title = defG.title;
                if (!c.gallery[idx].badge) c.gallery[idx].badge = defG.badge;
              });
            }

            if (!Array.isArray(c.departments) || c.departments.length < 3) {
              c.departments = JSON.parse(JSON.stringify(defCult.departments));
            } else {
              defCult.departments.forEach((defDept, idx) => {
                if (!c.departments[idx]) c.departments[idx] = Object.assign({}, defDept);
                if (!c.departments[idx].name) c.departments[idx].name = defDept.name;
                if (!c.departments[idx].desc) c.departments[idx].desc = defDept.desc;
                if (!c.departments[idx].course) c.departments[idx].course = defDept.course;
                if (!c.departments[idx].image || c.departments[idx].image.includes('1579783902614') || c.departments[idx].image.includes('unsplash.com')) {
                  c.departments[idx].image = defDept.image;
                }
              });
            }

            if (!Array.isArray(c.videos) || c.videos.length < 4 || !c.videos[0].url) {
              c.videos = JSON.parse(JSON.stringify(defCult.videos));
            } else {
              defCult.videos.forEach((defV, idx) => {
                if (!c.videos[idx]) c.videos[idx] = Object.assign({}, defV);
                if (!c.videos[idx].url) c.videos[idx].url = defV.url;
                if (!c.videos[idx].title) c.videos[idx].title = defV.title;
                if (!c.videos[idx].subtitle) c.videos[idx].subtitle = defV.subtitle;
                if (!c.videos[idx].badge) c.videos[idx].badge = defV.badge;
              });
            }

            // Deep merge & auto-heal Karate Club data
            const defKarate = DEFAULT_SITE_DATA.wings.karate;
            const k = merged.wings.karate;
            k.hero = Object.assign({}, defKarate.hero, k.hero || {});
            if (!k.hero.heroImage || k.hero.heroImage.includes('unsplash.com')) k.hero.heroImage = defKarate.hero.heroImage;

            if (!k.batches || typeof k.batches !== 'object') {
              k.batches = JSON.parse(JSON.stringify(defKarate.batches));
            } else {
              k.batches.boys = Object.assign({}, defKarate.batches.boys, k.batches.boys || {});
              if (!k.batches.boys.image || k.batches.boys.image.includes('unsplash.com')) k.batches.boys.image = defKarate.batches.boys.image;
              k.batches.girls = Object.assign({}, defKarate.batches.girls, k.batches.girls || {});
            }

            if (!Array.isArray(k.gallery) || k.gallery.length === 0 || typeof k.gallery[0] === 'string' || !k.gallery[0].title || (k.gallery[0].image && k.gallery[0].image.includes('unsplash.com'))) {
              k.gallery = JSON.parse(JSON.stringify(defKarate.gallery));
            } else {
              defKarate.gallery.forEach((defG, idx) => {
                if (!k.gallery[idx]) k.gallery[idx] = Object.assign({}, defG);
                if (!k.gallery[idx].image || k.gallery[idx].image.includes('unsplash.com') || k.gallery[idx].image.includes('1508215885820')) k.gallery[idx].image = defG.image;
                if (!k.gallery[idx].title) k.gallery[idx].title = defG.title;
                if (!k.gallery[idx].subtitle) k.gallery[idx].subtitle = defG.subtitle;
              });
            }

            if (merged.homeWings && (!merged.homeWings.karate || merged.homeWings.karate.includes('unsplash.com'))) {
              merged.homeWings.karate = DEFAULT_SITE_DATA.homeWings.karate;
            }
            if (merged.academics && merged.academics.cocurricular && merged.academics.cocurricular.karate && (!merged.academics.cocurricular.karate.image || merged.academics.cocurricular.karate.image.includes('unsplash.com'))) {
              merged.academics.cocurricular.karate.image = DEFAULT_SITE_DATA.academics.cocurricular.karate.image;
            }

            if (!Array.isArray(k.videos) || k.videos.length < 2 || !k.videos[0].url) {
              k.videos = JSON.parse(JSON.stringify(defKarate.videos));
            } else {
              defKarate.videos.forEach((defV, idx) => {
                if (!k.videos[idx]) k.videos[idx] = Object.assign({}, defV);
                if (!k.videos[idx].url) k.videos[idx].url = defV.url;
                if (!k.videos[idx].title) k.videos[idx].title = defV.title;
                if (!k.videos[idx].subtitle) k.videos[idx].subtitle = defV.subtitle;
                if (!k.videos[idx].badge) k.videos[idx].badge = defV.badge;
              });
            }

            // Deep merge & auto-heal Publication data
            const defPub = DEFAULT_SITE_DATA.wings.publication;
            const p = merged.wings.publication;
            p.hero = Object.assign({}, defPub.hero, p.hero || {});
            if (!p.hero.heroImage || p.hero.heroImage.includes("unsplash.com")) p.hero.heroImage = defPub.hero.heroImage;
            if (!p.hero.slogan) p.hero.slogan = defPub.hero.slogan;

            if (!Array.isArray(p.featuredBooks) || p.featuredBooks.length < 8 || !p.featuredBooks[0].image || (p.featuredBooks[0].image && p.featuredBooks[0].image.includes("unsplash.com"))) {
              p.featuredBooks = JSON.parse(JSON.stringify(defPub.featuredBooks));
            } else {
              defPub.featuredBooks.forEach((defB, idx) => {
                if (!p.featuredBooks[idx]) p.featuredBooks[idx] = Object.assign({}, defB);
                if (!p.featuredBooks[idx].image) p.featuredBooks[idx].image = defB.image;
                if (!p.featuredBooks[idx].title) p.featuredBooks[idx].title = defB.title;
                if (!p.featuredBooks[idx].level) p.featuredBooks[idx].level = defB.level;
                if (!p.featuredBooks[idx].category) p.featuredBooks[idx].category = defB.category;
                if (!p.featuredBooks[idx].badge) p.featuredBooks[idx].badge = defB.badge;
                if (!p.featuredBooks[idx].desc) p.featuredBooks[idx].desc = defB.desc;
              });
            }

            if (!Array.isArray(p.diaries) || p.diaries.length < 4 || !p.diaries[0].image || (p.diaries[0].image && p.diaries[0].image.includes("unsplash.com"))) {
              p.diaries = JSON.parse(JSON.stringify(defPub.diaries));
            } else {
              defPub.diaries.forEach((defD, idx) => {
                if (!p.diaries[idx]) p.diaries[idx] = Object.assign({}, defD);
                if (!p.diaries[idx].image) p.diaries[idx].image = defD.image;
                if (!p.diaries[idx].title) p.diaries[idx].title = defD.title;
                if (!p.diaries[idx].level) p.diaries[idx].level = defD.level;
                if (!p.diaries[idx].badge) p.diaries[idx].badge = defD.badge;
                if (!p.diaries[idx].desc) p.diaries[idx].desc = defD.desc;
              });
            }
          }

          if (!merged.homeWings) {
            merged.homeWings = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.homeWings));
          } else {
            merged.homeWings = Object.assign({}, DEFAULT_SITE_DATA.homeWings, merged.homeWings);
          }

          if (!merged.homeHouses) {
            merged.homeHouses = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA.homeHouses));
          } else {
            const defHH = DEFAULT_SITE_DATA.homeHouses;
            ['shah_makhdum', 'khan_jahan', 'rabeya_bosri', 'begum_rokeya'].forEach(k => {
              merged.homeHouses[k] = Object.assign({}, defHH[k], merged.homeHouses[k] || {});
            });
          }

          // Auto-heal / synchronize with hostel.houses if set
          if (merged.hostel && merged.hostel.houses) {
            const hh = merged.hostel.houses;
            if (hh.shahMakhdum && hh.shahMakhdum.image) merged.homeHouses.shah_makhdum.imageUrl = merged.homeHouses.shah_makhdum.imageUrl || hh.shahMakhdum.image;
            if (hh.khanJahanAli && hh.khanJahanAli.image) merged.homeHouses.khan_jahan.imageUrl = merged.homeHouses.khan_jahan.imageUrl || hh.khanJahanAli.image;
            if (hh.rabeyaBasri && hh.rabeyaBasri.image) merged.homeHouses.rabeya_bosri.imageUrl = merged.homeHouses.rabeya_bosri.imageUrl || hh.rabeyaBasri.image;
            if (hh.begumRokeya && hh.begumRokeya.image) merged.homeHouses.begum_rokeya.imageUrl = merged.homeHouses.begum_rokeya.imageUrl || hh.begumRokeya.image;
          }

          
          // Auto-migrate hostel features to official R2 links if cached with unsplash
          if (merged.hostel && merged.hostel.features && Array.isArray(merged.hostel.features)) {
            merged.hostel.features.forEach((feat, idx) => {
              const def = DEFAULT_SITE_DATA.hostel && DEFAULT_SITE_DATA.hostel.features && DEFAULT_SITE_DATA.hostel.features[idx];
              if (def && feat.image && (feat.image.includes('images.unsplash.com') || feat.image.includes('placeholder'))) {
                feat.image = def.image;
              }
            });
          }

          return merged;
        }
      } catch (e) {
        console.warn('Error reading from localStorage:', e);
      }
      return JSON.parse(JSON.stringify(DEFAULT_SITE_DATA));
    },

    saveData: function (data) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        window.dispatchEvent(new CustomEvent('uka-data-updated', { detail: data }));
        
        // Asynchronously save to MongoDB Atlas cloud database
        if (typeof fetch === 'function') {
          fetch('/api/data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ data: data })
          })
          .then(res => res.json())
          .then(resData => {
            if (resData && resData.ok) {
              console.log('☁️ [MongoDB Atlas] Successfully synchronized site data to cloud!');
              window.dispatchEvent(new CustomEvent('uka-cloud-saved', { detail: resData }));
            }
          })
          .catch(err => {
            console.warn('☁️ [MongoDB Atlas] Cloud sync pending (offline or local):', err.message);
          });
        }
        return true;
      } catch (e) {
        console.error('Error saving site data:', e);
        return false;
      }
    },

    syncFromCloud: function (callback) {
      if (typeof fetch !== 'function') return;
      fetch('/api/data?_t=' + Date.now(), { cache: 'no-store' })
        .then(res => res.json())
        .then(resData => {
          if (resData && resData.ok && resData.data) {
            const cloudJson = JSON.stringify(resData.data);
            const currentLocal = localStorage.getItem(STORAGE_KEY);
            if (currentLocal !== cloudJson) {
              localStorage.setItem(STORAGE_KEY, cloudJson);
              UKACMS.applyToDOM();
              window.dispatchEvent(new CustomEvent('uka-data-updated', { detail: resData.data }));
              window.dispatchEvent(new CustomEvent('uka-cloud-synced', { detail: resData.data }));
              console.log('☁️ [MongoDB Atlas] Live cloud data synchronized to client!');
            }
            if (callback) callback(null, resData.data);
          } else {
            if (callback) callback(new Error('No cloud data'));
          }
        })
        .catch(err => {
          if (callback) callback(err);
        });
    },

    resetData: function () {
      try {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new CustomEvent('uka-data-updated', { detail: DEFAULT_SITE_DATA }));
        return true;
      } catch (e) {
        console.error('Error resetting site data:', e);
        return false;
      }
    },

    exportJSON: function () {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.getData(), null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', 'uka_site_backup_' + new Date().toISOString().slice(0, 10) + '.json');
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    },

    importJSON: function (jsonString) {
      try {
        const parsed = JSON.parse(jsonString);
        if (parsed && typeof parsed === 'object') {
          this.saveData(parsed);
          return true;
        }
      } catch (e) {
        console.error('Invalid JSON:', e);
      }
      return false;
    },

    /**
     * Injects the active data values into the live DOM if matching elements exist.
     */
    applyToDOM: function () {
      const d = this.getData();

      // Audio Player Source
      const audioElement = document.getElementById('ukaAudioElement');
      const customAudioUrlInput = document.getElementById('customAudioUrlInput');
      if (audioElement && d.themeSong && d.themeSong.audioUrl) {
        if (audioElement.src !== d.themeSong.audioUrl) {
          audioElement.src = d.themeSong.audioUrl;
        }
        if (customAudioUrlInput) {
          customAudioUrlInput.value = d.themeSong.audioUrl;
        }
      }

      // Notice Ticker (Top Bar - including duplicated continuous marquee span)
      const noticeElements = document.querySelectorAll('.cms-notice-ticker, .cms-notice-ticker-dup, #topNoticeTicker');
      noticeElements.forEach(el => {
        if (d.general.noticeTicker && el.textContent.trim() !== d.general.noticeTicker.trim()) {
          el.textContent = d.general.noticeTicker;
        }
      });

      // Helpline Phone (Primary)
      if (d.general.helplinePhone) {
        const phoneElements = document.querySelectorAll('.cms-helpline-phone');
        phoneElements.forEach(el => {
          el.textContent = d.general.helplinePhone;
        });
        const phoneLinks = document.querySelectorAll('.cms-helpline-phone-link');
        phoneLinks.forEach(link => {
          const rawNum = d.general.helplinePhone.replace(/[^\d+]/g, '');
          link.href = 'tel:' + (rawNum || d.general.helplinePhone);
        });
      }

      // Helpline Phone (Alt)
      if (d.general.helplinePhoneAlt) {
        const phoneAltElements = document.querySelectorAll('.cms-helpline-phone-alt');
        phoneAltElements.forEach(el => {
          el.textContent = d.general.helplinePhoneAlt;
        });
      }

      // Email Address
      if (d.general.email) {
        const emailElements = document.querySelectorAll('.cms-email');
        emailElements.forEach(el => {
          el.textContent = d.general.email;
        });
        const emailLinks = document.querySelectorAll('.cms-email-link');
        emailLinks.forEach(link => {
          link.href = 'mailto:' + d.general.email;
        });
      }

      // Campus Address
      if (d.general.campusAddress) {
        const addressElements = document.querySelectorAll('.cms-campus-address');
        addressElements.forEach(el => {
          el.textContent = d.general.campusAddress;
        });
      }

      // Campus Building Image (Home Page: আন্তর্জাতিক মানসম্পন্ন ক্যাম্পাস ও আধুনিক অবকাঠামো)
      if (d.general && d.general.campusBuildingImage) {
        const buildingElements = document.querySelectorAll('#campusSchoolBuilding, .cms-campus-building-image, .cms-campus-building-img');
        buildingElements.forEach(img => {
          if (img.classList.contains('cms-campus-page-full-img')) return;
          const targetSrc = d.general.campusBuildingImage;
          if (img.getAttribute('src') !== targetSrc && img.src !== targetSrc) {
            img.src = targetSrc;
          }
        });
      }

      // Campus Page Full Scene Photo
      const fullCampusSrc = (d.general && d.general.campusPageFullImage) || 'assets/campus-building-showcase.webp';
      document.querySelectorAll('.cms-campus-page-full-img').forEach(img => {
        if (img.getAttribute('src') !== fullCampusSrc && img.src !== fullCampusSrc) {
          img.src = fullCampusSrc;
        }
      });

      // Dynamic Admission Form Links
      if (d.general.admissionFormUrl) {
        const admissionLinks = document.querySelectorAll('a[href*="admissionform.ukacollegiate.school"], .cms-admission-link');
        admissionLinks.forEach(link => {
          link.href = d.general.admissionFormUrl;
        });
      }

      // Home Admission Banner & Circular Picture Showcase
      if (d.homeAdmissionBanner) {
        const ab = d.homeAdmissionBanner;
        if (ab.badge) document.querySelectorAll('.cms-home-admit-badge').forEach(el => el.textContent = ab.badge);
        if (ab.title) document.querySelectorAll('.cms-home-admit-title').forEach(el => el.textContent = ab.title);
        if (ab.desc) document.querySelectorAll('.cms-home-admit-desc').forEach(el => el.textContent = ab.desc);
        if (ab.sessionBadge) document.querySelectorAll('.cms-home-admit-session').forEach(el => el.textContent = ab.sessionBadge);
        if (ab.overlayText) document.querySelectorAll('.cms-home-admit-overlay').forEach(el => el.textContent = ab.overlayText);
        if (ab.buttonText) document.querySelectorAll('.cms-home-admit-btn-text').forEach(el => el.textContent = ab.buttonText);
        if (ab.imageUrl) {
          document.querySelectorAll('.cms-home-admit-img').forEach(img => {
            if (img.getAttribute('src') !== ab.imageUrl && img.src !== ab.imageUrl) {
              img.src = ab.imageUrl;
            }
          });
        }
        const admitUrl = ab.formUrl || d.general.admissionFormUrl || 'https://admissionform.ukacollegiate.school/';
        document.querySelectorAll('.cms-home-admit-btn').forEach(btn => {
          btn.href = admitUrl;
        });
      }

      // Social Links
      if (d.general.facebookUrl) {
        document.querySelectorAll('.cms-facebook-link').forEach(link => {
          link.href = d.general.facebookUrl;
        });
      }
      if (d.general.youtubeUrl) {
        document.querySelectorAll('.cms-youtube-link').forEach(link => {
          link.href = d.general.youtubeUrl;
        });
      }
      if (d.general.whatsappNumber) {
        document.querySelectorAll('.cms-whatsapp-link').forEach(link => {
          const rawNum = d.general.whatsappNumber.replace(/[^\d]/g, '');
          link.href = 'https://wa.me/' + rawNum;
        });
      }

      // Hero Elements
      const heroTag1 = document.querySelector('.cms-hero-tag1');
      if (heroTag1 && d.hero.tag1) heroTag1.textContent = d.hero.tag1;

      const heroTag2 = document.querySelector('.cms-hero-tag2');
      if (heroTag2 && d.hero.tag2) heroTag2.textContent = d.hero.tag2;

      const heroSubTitle = document.querySelector('.cms-hero-subtitle');
      if (heroSubTitle && d.hero.subTitle) heroSubTitle.textContent = d.hero.subTitle;

      // Gallery Images & Titles
      if (d.gallery && d.gallery.length) {
        d.gallery.forEach((item, idx) => {
          const imgEl = document.querySelector(`.cms-gallery-img-${idx + 1}`);
          if (imgEl && item.imageUrl) imgEl.src = item.imageUrl;

          const badgeEl = document.querySelector(`.cms-gallery-badge-${idx + 1}`);
          if (badgeEl && item.badge) badgeEl.textContent = item.badge;

          const titleEl = document.querySelector(`.cms-gallery-title-${idx + 1}`);
          if (titleEl && item.title) titleEl.textContent = item.title;

          const descEl = document.querySelector(`.cms-gallery-desc-${idx + 1}`);
          if (descEl && item.desc) descEl.textContent = item.desc;
        });
      }

      // Leadership (Chairman & Principal)
      if (d.leadership) {
        if (d.leadership.chairman) {
          const c = d.leadership.chairman;
          document.querySelectorAll('.cms-chairman-name').forEach(el => { el.textContent = c.name; });
          document.querySelectorAll('.cms-chairman-designation').forEach(el => { el.textContent = c.designation; });
          document.querySelectorAll('.cms-chairman-degrees').forEach(el => { el.textContent = c.degrees; });
          document.querySelectorAll('.cms-chairman-subtitle').forEach(el => { el.textContent = c.bioSubtitle; });
          document.querySelectorAll('.cms-chairman-quote').forEach(el => { el.textContent = c.quote; });
          document.querySelectorAll('.cms-chairman-speech').forEach(el => { el.textContent = c.speech; });
          const chImg = (c.imageUrl && !c.imageUrl.includes('UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg'))
            ? c.imageUrl
            : ((d.faculty && d.faculty[0] && d.faculty[0].imageUrl && !d.faculty[0].imageUrl.includes('UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg'))
              ? d.faculty[0].imageUrl
              : ((d.pageImages && d.pageImages['index.html'] && d.pageImages['index.html']['https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/leadership/UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg']?.src) || c.imageUrl));
          document.querySelectorAll('.cms-chairman-img').forEach(el => { if (chImg) el.src = chImg; });
        }
        if (d.leadership.principal) {
          const p = d.leadership.principal;
          document.querySelectorAll('.cms-principal-name').forEach(el => { el.textContent = p.name; });
          document.querySelectorAll('.cms-principal-designation').forEach(el => { el.textContent = p.designation; });
          document.querySelectorAll('.cms-principal-degrees').forEach(el => { el.textContent = p.degrees; });
          document.querySelectorAll('.cms-principal-subtitle').forEach(el => { el.textContent = p.bioSubtitle; });
          document.querySelectorAll('.cms-principal-quote').forEach(el => { el.textContent = p.quote; });
          document.querySelectorAll('.cms-principal-speech').forEach(el => { el.textContent = p.speech; });
          const prImg = (p.imageUrl && !p.imageUrl.includes('UKA_Principal_Assistant_Professor_Md_Mohsin.jpg'))
            ? p.imageUrl
            : ((d.faculty && d.faculty[1] && d.faculty[1].imageUrl && !d.faculty[1].imageUrl.includes('UKA_Principal_Assistant_Professor_Md_Mohsin.jpg'))
              ? d.faculty[1].imageUrl
              : ((d.pageImages && d.pageImages['index.html'] && d.pageImages['index.html']['https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/leadership/UKA_Principal_Assistant_Professor_Md_Mohsin.jpg']?.src) || p.imageUrl));
          document.querySelectorAll('.cms-principal-img').forEach(el => { if (prImg) el.src = prImg; });
        }
      }

      // Principal Video Section
      
            // Transport Page DOM Bindings (Prospectus Accurate)
      if (d.transport) {
        const tr = d.transport;
        if (tr.hero) {
          document.querySelectorAll('.cms-transport-hero-badge').forEach(el => el.textContent = tr.hero.badge || '');
          document.querySelectorAll('.cms-transport-hero-title').forEach(el => el.textContent = tr.hero.title || '');
          document.querySelectorAll('.cms-transport-hero-sub').forEach(el => el.textContent = tr.hero.subTitle || '');
          document.querySelectorAll('.cms-transport-hero-img').forEach(el => { if (tr.hero.heroImage) el.src = tr.hero.heroImage; });
          document.querySelectorAll('.cms-transport-helpline').forEach(el => el.textContent = tr.hero.helpline || '');
        }

        // Render Vehicles dynamically if container exists
        if (tr.vehicles && Array.isArray(tr.vehicles)) {
          const vehicleContainer = document.getElementById('transportVehiclesList');
          if (vehicleContainer) {
            vehicleContainer.innerHTML = tr.vehicles.map((v, idx) => {
              const isCyan = (v.tagColor || 'cyan') === 'cyan';
              const borderCol = isCyan ? 'border-cyan-200/90 hover:border-cyan-400' : 'border-amber-200/90 hover:border-amber-400';
              const bgGrad = isCyan ? 'from-cyan-50/60 via-white to-slate-50' : 'from-amber-50/60 via-white to-slate-50';
              const badgeBg = isCyan ? 'bg-cyan-600' : 'bg-amber-600';
              const tagBg = isCyan ? 'bg-cyan-100 text-cyan-800' : 'bg-amber-100 text-amber-800';
              const textCol = isCyan ? 'text-cyan-800' : 'text-amber-800';
              const iconCol = isCyan ? 'text-cyan-600' : 'text-amber-600';
              const shadowGlow = isCyan ? 'hover:shadow-cyan-500/10' : 'hover:shadow-amber-500/10';
              return `
                <div class="rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${bgGrad} border ${borderCol} shadow-sm hover:shadow-2xl ${shadowGlow} transition-all duration-300 stagger-up reveal-visible space-y-6 group relative overflow-hidden flex flex-col justify-between hover-lift" data-vehicle-id="${v.id || idx}">
                  <div class="absolute -top-16 -right-16 w-36 h-36 ${isCyan ? 'bg-cyan-300/20' : 'bg-amber-300/20'} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-300 pointer-events-none"></div>

                  <div class="space-y-5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="px-3.5 py-1 rounded-full ${badgeBg} text-white font-bold text-xs font-sans tracking-wide shadow-xs flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                        ${v.serviceTag || 'Service'}
                      </span>
                      <span class="text-xs font-bold ${tagBg} px-3 py-1 rounded-xl border ${isCyan ? 'border-cyan-200' : 'border-amber-200'}">
                        ${v.badge || ''}
                      </span>
                    </div>

                    <div class="relative h-60 sm:h-72 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-md group/img">
                      <img src="${v.image || ''}" alt="${v.name || 'Vehicle'}" class="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300 ease-out" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'">
                      <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60 group-hover/img:opacity-30 transition-opacity"></div>
                      <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-bold drop-shadow">
                        <span class="bg-black/50 backdrop-blur-md px-3 py-1 rounded-xl border border-white/20 text-xs">
                          ${v.name || ''}
                        </span>
                        <span class="text-[11px] bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-lg border border-white/20 font-sans">
                          ইউকা ফ্লিট
                        </span>
                      </div>
                    </div>

                    <div class="space-y-3">
                      <h3 class="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-cyan-800 transition-colors">
                        ${v.name || ''}
                      </h3>
                      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify" style="text-align: justify; text-justify: inter-word;">
                        ${v.description || ''}
                      </p>
                    </div>
                  </div>

                  <div class="pt-4 border-t ${isCyan ? 'border-cyan-100' : 'border-amber-100'} flex items-center gap-2.5 text-xs font-bold ${textCol}">
                    <div class="w-6 h-6 rounded-lg ${isCyan ? 'bg-cyan-100' : 'bg-amber-100'} flex items-center justify-center shrink-0">
                      <svg class="w-4 h-4 ${iconCol}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <span>${v.highlight || ''}</span>
                  </div>
                </div>
              `;
            }).join('');
          }
        }
      }
      // Academics Co-curricular DOM Bindings
      if (d.academics && d.academics.cocurricular) {
        const cc = d.academics.cocurricular;
        if (cc.scienceIct) {
          document.querySelectorAll('.cms-cocurricular-sci-title').forEach(el => el.textContent = cc.scienceIct.title || '');
          document.querySelectorAll('.cms-cocurricular-sci-desc').forEach(el => el.textContent = cc.scienceIct.desc || '');
          document.querySelectorAll('.cms-cocurricular-sci-img').forEach(el => { if (cc.scienceIct.image) el.src = cc.scienceIct.image; });
        }
        if (cc.cultural) {
          document.querySelectorAll('.cms-cocurricular-cultural-title').forEach(el => el.textContent = cc.cultural.title || '');
          document.querySelectorAll('.cms-cocurricular-cultural-desc').forEach(el => el.textContent = cc.cultural.desc || '');
          document.querySelectorAll('.cms-cocurricular-cultural-img').forEach(el => { if (cc.cultural.image) el.src = cc.cultural.image; });
        }
        if (cc.karate) {
          document.querySelectorAll('.cms-cocurricular-karate-title').forEach(el => el.textContent = cc.karate.title || '');
          document.querySelectorAll('.cms-cocurricular-karate-desc').forEach(el => el.textContent = cc.karate.desc || '');
          document.querySelectorAll('.cms-cocurricular-karate-img').forEach(el => { if (cc.karate.image) el.src = cc.karate.image; });
        }
        if (cc.houses) {
          document.querySelectorAll('.cms-cocurricular-houses-title').forEach(el => el.textContent = cc.houses.title || '');
          document.querySelectorAll('.cms-cocurricular-houses-desc').forEach(el => el.textContent = cc.houses.desc || '');
          document.querySelectorAll('.cms-cocurricular-houses-img').forEach(el => { if (cc.houses.image) el.src = cc.houses.image; });
        }
      }

      // Hostel CMS DOM Bindings
      if (d.hostel) {
        const h = d.hostel;
        if (h.hero) {
          document.querySelectorAll('.cms-hostel-hero-badge').forEach(el => el.textContent = h.hero.badge || '');
          document.querySelectorAll('.cms-hostel-hero-title').forEach(el => el.textContent = h.hero.title || '');
          document.querySelectorAll('.cms-hostel-hero-sub').forEach(el => el.textContent = h.hero.subTitle || '');
          document.querySelectorAll('.cms-hostel-hero-img').forEach(el => { if (h.hero.heroImage) el.src = h.hero.heroImage; });
        }
        if (h.houses) {
          const hs = h.houses;
          if (hs.shahMakhdum) {
            document.querySelectorAll('.cms-house-shah-name').forEach(el => el.textContent = hs.shahMakhdum.name || '');
            document.querySelectorAll('.cms-house-shah-slogan').forEach(el => el.textContent = hs.shahMakhdum.slogan || '');
            document.querySelectorAll('.cms-house-shah-desc').forEach(el => el.textContent = hs.shahMakhdum.desc || '');
            document.querySelectorAll('.cms-house-shah-img').forEach(el => { if (hs.shahMakhdum.image) el.src = hs.shahMakhdum.image; });
          }
          if (hs.khanJahanAli) {
            document.querySelectorAll('.cms-house-khan-name').forEach(el => el.textContent = hs.khanJahanAli.name || '');
            document.querySelectorAll('.cms-house-khan-slogan').forEach(el => el.textContent = hs.khanJahanAli.slogan || '');
            document.querySelectorAll('.cms-house-khan-desc').forEach(el => el.textContent = hs.khanJahanAli.desc || '');
            document.querySelectorAll('.cms-house-khan-img').forEach(el => { if (hs.khanJahanAli.image) el.src = hs.khanJahanAli.image; });
          }
          if (hs.rabeyaBasri) {
            document.querySelectorAll('.cms-house-rabeya-name').forEach(el => el.textContent = hs.rabeyaBasri.name || '');
            document.querySelectorAll('.cms-house-rabeya-slogan').forEach(el => el.textContent = hs.rabeyaBasri.slogan || '');
            document.querySelectorAll('.cms-house-rabeya-desc').forEach(el => el.textContent = hs.rabeyaBasri.desc || '');
            document.querySelectorAll('.cms-house-rabeya-img').forEach(el => { if (hs.rabeyaBasri.image) el.src = hs.rabeyaBasri.image; });
          }
          if (hs.begumRokeya) {
            document.querySelectorAll('.cms-house-rokeya-name').forEach(el => el.textContent = hs.begumRokeya.name || '');
            document.querySelectorAll('.cms-house-rokeya-slogan').forEach(el => el.textContent = hs.begumRokeya.slogan || '');
            document.querySelectorAll('.cms-house-rokeya-desc').forEach(el => el.textContent = hs.begumRokeya.desc || '');
            document.querySelectorAll('.cms-house-rokeya-img').forEach(el => { if (hs.begumRokeya.image) el.src = hs.begumRokeya.image; });
          }
        }
        if (h.trophy) {
          document.querySelectorAll('.cms-hostel-trophy-title').forEach(el => el.textContent = h.trophy.title || '');
          document.querySelectorAll('.cms-hostel-trophy-desc').forEach(el => el.textContent = h.trophy.desc || '');
        }
        if (h.features && Array.isArray(h.features)) {
          const defFeats = (DEFAULT_SITE_DATA.hostel && DEFAULT_SITE_DATA.hostel.features) ? DEFAULT_SITE_DATA.hostel.features : [];
          h.features.forEach((feat, index) => {
            const num = index + 1;
            const def = defFeats[index] || {};
            const title = (feat.title && feat.title.trim()) ? feat.title.trim() : (def.title || '');
            const desc = (feat.desc && feat.desc.trim()) ? feat.desc.trim() : (def.desc || '');
            const img = (feat.image && feat.image.trim()) ? feat.image.trim() : (def.image || '');

            document.querySelectorAll(`.cms-hostel-feat-${num}-title`).forEach(el => {
              if (title) el.textContent = title;
            });
            document.querySelectorAll(`.cms-hostel-feat-${num}-desc`).forEach(el => {
              if (desc) el.textContent = desc;
            });
            document.querySelectorAll(`.cms-hostel-feat-${num}-img`).forEach(el => {
              if (img) el.src = img;
            });
          });
        }
      }

      if (d.principalVideo) {
        const pv = d.principalVideo;
        document.querySelectorAll('.cms-pvideo-badge').forEach(el => { el.textContent = pv.badge || 'ভিডিও বার্তা ও পটভূমি'; });
        document.querySelectorAll('.cms-pvideo-title').forEach(el => { el.textContent = pv.title || 'ইউকা কলেজিয়েট স্কুল প্রতিষ্ঠার পটভূমি ও শিক্ষাদর্শন'; });
        document.querySelectorAll('.cms-pvideo-subtitle').forEach(el => { el.textContent = pv.subtitle || 'অধ্যক্ষ মহোদয়ের দিকনির্দেশনামূলক বিশেষ বক্তব্য'; });
        document.querySelectorAll('.cms-pvideo-speaker-name').forEach(el => { el.textContent = pv.speakerName || 'সহকারী অধ্যাপক মো. মহসিন'; });
        document.querySelectorAll('.cms-pvideo-speaker-desig').forEach(el => { el.textContent = pv.speakerDesignation || 'অধ্যক্ষ, ইউকা কলেজিয়েট স্কুল'; });
        document.querySelectorAll('.cms-pvideo-desc').forEach(el => { el.textContent = pv.description || ''; });
        if (pv.youtubeUrl) {
          const embedUrl = UKACMS.toYouTubeEmbedUrl(pv.youtubeUrl);
          document.querySelectorAll('.cms-pvideo-iframe').forEach(el => {
            if (el.getAttribute('data-src') !== embedUrl) {
              el.setAttribute('data-src', embedUrl);
              el.src = embedUrl;
            }
          });
        }
        if (pv.highlights && Array.isArray(pv.highlights)) {
          document.querySelectorAll('.cms-pvideo-highlights').forEach(container => {
            container.innerHTML = pv.highlights.map(h => `
              <div class="flex items-center gap-2.5 text-xs text-slate-200">
                <span class="w-2 h-2 rounded-full bg-amber-400 shrink-0"></span>
                <span>${h}</span>
              </div>
            `).join('');
          });
        }
      }

      // Apply Wings Data (Hifz, Cultural, Karate, Publication)
      if (d.wings) {
        const w = d.wings;
        if (w.hifz) {
          if (w.hifz.hero) {
            document.querySelectorAll('.cms-hifz-hero-badge').forEach(el => el.textContent = w.hifz.hero.badge || '');
            document.querySelectorAll('.cms-hifz-hero-title').forEach(el => el.textContent = w.hifz.hero.title || '');
            document.querySelectorAll('.cms-hifz-hero-sub').forEach(el => el.textContent = w.hifz.hero.subTitle || '');
            document.querySelectorAll('.cms-hifz-hero-img').forEach(el => { if (w.hifz.hero.heroImage) el.src = w.hifz.hero.heroImage; });
            document.querySelectorAll('.cms-hifz-helpline').forEach(el => el.textContent = w.hifz.hero.helpline || '');
          }
          if (Array.isArray(w.hifz.departments)) {
            w.hifz.departments.forEach((dept, idx) => {
              const num = idx + 1;
              if (dept.name) document.querySelectorAll(`.cms-hifz-dept-${num}-name`).forEach(el => el.textContent = dept.name);
              if (dept.desc) document.querySelectorAll(`.cms-hifz-dept-${num}-desc`).forEach(el => el.textContent = dept.desc);
            });
          }
          if (Array.isArray(w.hifz.courses)) {
            w.hifz.courses.forEach((crs, idx) => {
              const num = idx + 1;
              if (crs.title) document.querySelectorAll(`.cms-hifz-course-${num}-title`).forEach(el => el.textContent = crs.title);
              if (crs.duration) document.querySelectorAll(`.cms-hifz-course-${num}-duration`).forEach(el => el.textContent = crs.duration);
              if (crs.desc) document.querySelectorAll(`.cms-hifz-course-${num}-desc`).forEach(el => el.textContent = crs.desc);
              if (crs.badge) document.querySelectorAll(`.cms-hifz-course-${num}-badge`).forEach(el => el.textContent = crs.badge);
            });
          }

          // Render Hifz Campus Gallery Auto-scrolling Marquee Track
          const hifzTrack = document.getElementById('hifzGalleryTrack');
          if (hifzTrack && Array.isArray(w.hifz.gallery) && w.hifz.gallery.length > 0) {
            const cardTemplate = (item) => `
              <div class="hifz-marquee-card hifz-glass-card rounded-3xl overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-300">
                <div class="relative aspect-[16/11] overflow-hidden bg-slate-100">
                  <img src="${item.img || item.image || ''}" alt="${item.title || 'ইউকা হিফয স্কুল'}" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" loading="lazy">
                  <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-cyan-800/90 backdrop-blur-md text-white text-[11px] font-bold shadow-xs">
                    ${item.tag || item.badge || 'ক্যাম্পাস স্থিরচিত্র'}
                  </span>
                </div>
                <div class="p-5 space-y-2 text-left">
                  <h3 class="font-bold text-base text-slate-900 group-hover:text-cyan-800 transition-colors">${item.title || ''}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed text-justify" style="text-align: justify; text-justify: inter-word;">
                    ${item.desc || ''}
                  </p>
                </div>
              </div>
            `;
            const baseCards = w.hifz.gallery.map(cardTemplate).join('');
            hifzTrack.innerHTML = baseCards + baseCards;
          }
        }
        if (w.cultural) {
          if (w.cultural.hero) {
            const h = w.cultural.hero;
            if (h.badge) document.querySelectorAll('.cms-cultural-hero-badge').forEach(el => el.textContent = h.badge);
            if (h.title) document.querySelectorAll('.cms-cultural-hero-title').forEach(el => el.textContent = h.title);
            if (h.slogan) document.querySelectorAll('.cms-cultural-hero-slogan').forEach(el => el.textContent = h.slogan);
            if (h.subTitle) document.querySelectorAll('.cms-cultural-hero-sub').forEach(el => el.textContent = h.subTitle);
            if (h.heroImage) document.querySelectorAll('.cms-cultural-hero-img').forEach(el => { el.src = h.heroImage; });
            if (h.helpline) document.querySelectorAll('.cms-cultural-helpline').forEach(el => el.textContent = h.helpline);
          }
          if (Array.isArray(w.cultural.departments)) {
            w.cultural.departments.forEach((dept, idx) => {
              const num = idx + 1;
              if (dept.name) document.querySelectorAll(`.cms-cultural-dept${num}-name`).forEach(el => el.textContent = dept.name);
              if (dept.desc) document.querySelectorAll(`.cms-cultural-dept${num}-desc`).forEach(el => el.textContent = dept.desc);
              if (dept.course) document.querySelectorAll(`.cms-cultural-dept${num}-course`).forEach(el => el.textContent = dept.course);
              if (dept.image && !dept.image.includes('1579783902614')) {
                document.querySelectorAll(`.cms-cultural-dept${num}-img`).forEach(el => { el.src = dept.image; });
              }
            });
          }
          if (w.cultural.stage) {
            const st = w.cultural.stage;
            if (st.badge) document.querySelectorAll('.cms-cultural-stage-badge').forEach(el => el.textContent = st.badge);
            if (st.title) document.querySelectorAll('.cms-cultural-stage-title').forEach(el => el.textContent = st.title);
            if (st.desc) document.querySelectorAll('.cms-cultural-stage-desc').forEach(el => el.textContent = st.desc);
            if (st.image) document.querySelectorAll('.cms-cultural-stage-img').forEach(el => { el.src = st.image; });
          }
          if (Array.isArray(w.cultural.gallery)) {
            w.cultural.gallery.forEach((g, idx) => {
              const num = idx + 1;
              if (g.image) document.querySelectorAll(`.cms-cultural-gal-${num}-img`).forEach(el => { el.src = g.image; });
              if (g.title) document.querySelectorAll(`.cms-cultural-gal-${num}-title`).forEach(el => el.textContent = g.title);
              if (g.badge) document.querySelectorAll(`.cms-cultural-gal-${num}-badge`).forEach(el => el.textContent = g.badge);
            });
          }
          if (Array.isArray(w.cultural.videos)) {
            w.cultural.videos.forEach((v, idx) => {
              const num = idx + 1;
              if (v.title) document.querySelectorAll(`.cms-cultural-video-${num}-title`).forEach(el => el.textContent = v.title);
              if (v.subtitle) document.querySelectorAll(`.cms-cultural-video-${num}-sub`).forEach(el => el.textContent = v.subtitle);
              if (v.badge) document.querySelectorAll(`.cms-cultural-video-${num}-badge`).forEach(el => el.textContent = v.badge);
              if (v.url) {
                const embed = UKACMS.toYouTubeEmbedUrl(v.url);
                document.querySelectorAll(`.cms-cultural-video-${num}-iframe`).forEach(el => {
                  if (embed && el.src !== embed) el.src = embed;
                });
              }
            });
          }
        }
        if (w.karate) {
          if (w.karate.hero) {
            document.querySelectorAll('.cms-karate-hero-badge').forEach(el => el.textContent = w.karate.hero.badge || '');
            document.querySelectorAll('.cms-karate-hero-title').forEach(el => {
              if (w.karate.hero.title && el.textContent.trim() !== w.karate.hero.title.trim()) {
                el.textContent = w.karate.hero.title;
              }
            });
            document.querySelectorAll('.cms-karate-hero-slogan').forEach(el => el.textContent = w.karate.hero.slogan || '');
            document.querySelectorAll('.cms-karate-hero-sub').forEach(el => el.textContent = w.karate.hero.subTitle || '');
            document.querySelectorAll('.cms-karate-hero-img').forEach(el => { if (w.karate.hero.heroImage) el.src = w.karate.hero.heroImage; });
            document.querySelectorAll('.cms-karate-helpline').forEach(el => el.textContent = w.karate.hero.helpline || '');
          }
          if (w.karate.batches) {
            const b = w.karate.batches;
            if (b.boys) {
              if (b.boys.title) document.querySelectorAll('.cms-karate-batch-boys-title').forEach(el => el.textContent = b.boys.title);
              if (b.boys.badge) document.querySelectorAll('.cms-karate-batch-boys-badge').forEach(el => el.textContent = b.boys.badge);
              if (b.boys.desc) document.querySelectorAll('.cms-karate-batch-boys-desc').forEach(el => el.textContent = b.boys.desc);
              if (b.boys.features) document.querySelectorAll('.cms-karate-batch-boys-features').forEach(el => el.textContent = b.boys.features);
              if (b.boys.image) document.querySelectorAll('.cms-karate-batch-boys-img').forEach(el => el.src = b.boys.image);
            }
            if (b.girls) {
              if (b.girls.title) document.querySelectorAll('.cms-karate-batch-girls-title').forEach(el => el.textContent = b.girls.title);
              if (b.girls.badge) document.querySelectorAll('.cms-karate-batch-girls-badge').forEach(el => el.textContent = b.girls.badge);
              if (b.girls.desc) document.querySelectorAll('.cms-karate-batch-girls-desc').forEach(el => el.textContent = b.girls.desc);
              if (b.girls.features) document.querySelectorAll('.cms-karate-batch-girls-features').forEach(el => el.textContent = b.girls.features);
              if (b.girls.image) document.querySelectorAll('.cms-karate-batch-girls-img').forEach(el => el.src = b.girls.image);
            }
          }
          if (Array.isArray(w.karate.gallery)) {
            w.karate.gallery.forEach((g, idx) => {
              const num = idx + 1;
              if (g.image) document.querySelectorAll(`.cms-karate-photo-${num}-img`).forEach(el => el.src = g.image);
              if (g.title) document.querySelectorAll(`.cms-karate-photo-${num}-title`).forEach(el => el.textContent = g.title);
              if (g.subtitle) document.querySelectorAll(`.cms-karate-photo-${num}-sub`).forEach(el => el.textContent = g.subtitle);
            });
          }
          if (Array.isArray(w.karate.videos)) {
            w.karate.videos.forEach((v, idx) => {
              const num = idx + 1;
              if (v.title) document.querySelectorAll(`.cms-karate-video-${num}-title`).forEach(el => el.textContent = v.title);
              if (v.subtitle) document.querySelectorAll(`.cms-karate-video-${num}-sub`).forEach(el => el.textContent = v.subtitle);
              if (v.badge) document.querySelectorAll(`.cms-karate-video-${num}-badge`).forEach(el => el.textContent = v.badge);
              if (v.url) {
                const embed = UKACMS.toYouTubeEmbedUrl(v.url);
                document.querySelectorAll(`.cms-karate-video-${num}-iframe`).forEach(el => {
                  if (embed && el.src !== embed) el.src = embed;
                });
              }
            });
          }
        }
        if (w.publication) {
          if (w.publication.hero) {
            document.querySelectorAll('.cms-pub-hero-badge').forEach(el => el.textContent = w.publication.hero.badge || '');
            document.querySelectorAll('.cms-pub-hero-title').forEach(el => el.textContent = w.publication.hero.title || '');
            document.querySelectorAll('.cms-pub-hero-slogan').forEach(el => el.textContent = w.publication.hero.slogan || '');
            document.querySelectorAll('.cms-pub-hero-sub').forEach(el => el.textContent = w.publication.hero.subTitle || '');
            document.querySelectorAll('.cms-pub-hero-img').forEach(el => { if (w.publication.hero.heroImage) el.src = w.publication.hero.heroImage; });
            document.querySelectorAll('.cms-pub-helpline').forEach(el => el.textContent = w.publication.hero.helpline || '');
          }
          if (Array.isArray(w.publication.featuredBooks)) {
            w.publication.featuredBooks.forEach((b, idx) => {
              const num = idx + 1;
              if (b.image) document.querySelectorAll(`.cms-pub-book-${num}-img`).forEach(el => el.src = b.image);
              if (b.title) document.querySelectorAll(`.cms-pub-book-${num}-title`).forEach(el => el.textContent = b.title);
              if (b.level) document.querySelectorAll(`.cms-pub-book-${num}-level`).forEach(el => el.textContent = b.level);
              if (b.desc) document.querySelectorAll(`.cms-pub-book-${num}-desc`).forEach(el => el.textContent = b.desc);
              if (b.badge) document.querySelectorAll(`.cms-pub-book-${num}-badge`).forEach(el => el.textContent = b.badge);
              if (b.category) document.querySelectorAll(`.cms-pub-book-${num}-category`).forEach(el => el.textContent = b.category);
            });
          }
          if (Array.isArray(w.publication.diaries)) {
            w.publication.diaries.forEach((dItem, idx) => {
              const num = idx + 1;
              if (dItem.image) document.querySelectorAll(`.cms-pub-diary-${num}-img`).forEach(el => el.src = dItem.image);
              if (dItem.title) document.querySelectorAll(`.cms-pub-diary-${num}-title`).forEach(el => el.textContent = dItem.title);
              if (dItem.level) document.querySelectorAll(`.cms-pub-diary-${num}-level`).forEach(el => el.textContent = dItem.level);
              if (dItem.desc) document.querySelectorAll(`.cms-pub-diary-${num}-desc`).forEach(el => el.textContent = dItem.desc);
              if (dItem.badge) document.querySelectorAll(`.cms-pub-diary-${num}-badge`).forEach(el => el.textContent = dItem.badge);
            });
          }
        }
        if (w.admission) {
          if (w.admission.hero) {
            document.querySelectorAll('.cms-admission-hero-badge').forEach(el => el.textContent = w.admission.hero.badge || '');
            document.querySelectorAll('.cms-admission-hero-title').forEach(el => el.textContent = w.admission.hero.title || '');
            document.querySelectorAll('.cms-admission-hero-slogan').forEach(el => el.textContent = w.admission.hero.slogan || '');
            document.querySelectorAll('.cms-admission-hero-sub').forEach(el => el.textContent = w.admission.hero.subTitle || '');
            document.querySelectorAll('.cms-admission-helpline').forEach(el => el.textContent = w.admission.hero.helpline || '');
          }
          if (w.admission.fees) {
            if (w.admission.fees.newStudentOneTime) document.querySelectorAll('.cms-admission-fee-new').forEach(el => el.textContent = w.admission.fees.newStudentOneTime);
            if (w.admission.fees.readmissionOneTime) document.querySelectorAll('.cms-admission-fee-readmission').forEach(el => el.textContent = w.admission.fees.readmissionOneTime);
            if (w.admission.fees.tuitionPrimary) document.querySelectorAll('.cms-admission-tuition-primary').forEach(el => el.textContent = w.admission.fees.tuitionPrimary);
            if (w.admission.fees.tuitionSecondary) document.querySelectorAll('.cms-admission-tuition-secondary').forEach(el => el.textContent = w.admission.fees.tuitionSecondary);
            if (w.admission.fees.hostelMonthly) document.querySelectorAll('.cms-admission-fee-hostel').forEach(el => el.textContent = w.admission.fees.hostelMonthly);
          }
        }
      }

      // Homepage 4 Educational Wings Landscape Cards
      if (d.homeWings) {
        const hw = d.homeWings;
        const imgHifz = document.querySelector('.cms-homewing-hifz, #homeWingPhotoHifz');
        const hfzVal = hw.hifz || (d.wings && d.wings.hifz && d.wings.hifz.hero && d.wings.hifz.hero.heroImage);
        if (imgHifz && hfzVal) {
          imgHifz.src = hfzVal;
          imgHifz.setAttribute('data-cms-orig-src', hfzVal);
        }

        const imgCbt = document.querySelector('.cms-homewing-cbt, #homeWingPhotoCbt');
        if (imgCbt && hw.cbt) {
          imgCbt.src = hw.cbt;
          imgCbt.setAttribute('data-cms-orig-src', hw.cbt);
        }

        const imgCult = document.querySelector('.cms-homewing-cultural, #homeWingPhotoCultural');
        const cultVal = hw.cultural || (d.wings && d.wings.cultural && d.wings.cultural.hero && d.wings.cultural.hero.heroImage);
        if (imgCult && cultVal) {
          imgCult.src = cultVal;
          imgCult.setAttribute('data-cms-orig-src', cultVal);
        }

        const imgKarate = document.querySelector('.cms-homewing-karate, #homeWingPhotoKarate');
        const karaVal = hw.karate || (d.wings && d.wings.karate && d.wings.karate.hero && d.wings.karate.hero.heroImage);
        if (imgKarate && karaVal) {
          imgKarate.src = karaVal;
          imgKarate.setAttribute('data-cms-orig-src', karaVal);
        }
      }

      // Per-page image overrides (edit / replace / hide any image on any page from Admin Panel)
      UKACMS.applyPageImages();

      // Synchronize active language across all CMS dynamic injected elements
      if (typeof window.UKALanguageEngine !== 'undefined' && window.UKALanguageEngine.getLanguage() === 'en') {
        window.UKALanguageEngine.applyLanguage('en');
      }
    },

    /**
     * Returns normalized page key like 'index.html', 'campus.html'.
     */
    getPageKey: function () {
      let p = (window.location.pathname || '/').split('/').pop() || 'index.html';
      try { p = decodeURIComponent(p); } catch (e) {}
      if (!/\.html?$/i.test(p)) p += '.html';
      return p.toLowerCase();
    },

    /**
     * Tags every <img> on the page with a stable key (based on its original src)
     * and applies admin overrides stored in data.pageImages[pageKey][imgKey] = { src, hidden }.
     */
    applyPageImages: function () {
      if (UKACMS._applyingImgs) return;
      const page = UKACMS.getPageKey();
      if (page === 'admin.html') return;
      UKACMS._applyingImgs = true;
      try {
        const d = UKACMS.getData();
        const map = (d.pageImages && d.pageImages[page]) || {};
        const counts = {};
        document.querySelectorAll('img').forEach(img => {
          let orig = img.getAttribute('data-cms-orig-src');
          if (orig === null) {
            orig = img.getAttribute('src') || '';
            img.setAttribute('data-cms-orig-src', orig);
          }
          if (!orig || orig.indexOf('data:') === 0) return;
          const n = counts[orig] || 0;
          counts[orig] = n + 1;
          const key = n ? orig + '#' + n : orig;
          img.setAttribute('data-cms-key', key);

          let ov = map[key];
          if (!ov) {
            if (orig.includes('UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg')) {
              const chSrc = (d.pageImages && d.pageImages['index.html'] && d.pageImages['index.html']['https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/leadership/UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg']?.src)
                || (d.faculty && d.faculty[0] && d.faculty[0].imageUrl)
                || (d.leadership && d.leadership.chairman && d.leadership.chairman.imageUrl);
              if (chSrc && !chSrc.includes('UKA_Chairman_Professor_Dr_Md_Matiar_Rahman.jpg')) {
                ov = { src: chSrc, hidden: false };
              }
            } else if (orig.includes('UKA_Principal_Assistant_Professor_Md_Mohsin.jpg')) {
              const prSrc = (d.pageImages && d.pageImages['index.html'] && d.pageImages['index.html']['https://pub-cbb58afd409249cea8fad5b066187d44.r2.dev/leadership/UKA_Principal_Assistant_Professor_Md_Mohsin.jpg']?.src)
                || (d.faculty && d.faculty[1] && d.faculty[1].imageUrl)
                || (d.leadership && d.leadership.principal && d.leadership.principal.imageUrl);
              if (prSrc && !prSrc.includes('UKA_Principal_Assistant_Professor_Md_Mohsin.jpg')) {
                ov = { src: prSrc, hidden: false };
              }
            }
          }
          if (ov && ov.hidden) {
            if (!img.hasAttribute('data-cms-hidden')) {
              img.setAttribute('data-cms-prev-display', img.style.display || '');
              img.setAttribute('data-cms-hidden', '1');
            }
            img.style.display = 'none';
            return;
          }
          if (img.hasAttribute('data-cms-hidden')) {
            img.style.display = img.getAttribute('data-cms-prev-display') || '';
            img.removeAttribute('data-cms-hidden');
            img.removeAttribute('data-cms-prev-display');
          }
          if (ov && ov.src) {
            if (img.getAttribute('src') !== ov.src) {
              img.removeAttribute('srcset');
              img.setAttribute('src', ov.src);
            }
            img.setAttribute('data-cms-overridden', '1');
          } else if (img.hasAttribute('data-cms-overridden')) {
            img.removeAttribute('data-cms-overridden');
            img.setAttribute('src', orig);
          }
        });
      } catch (e) {
        console.warn('applyPageImages error:', e);
      } finally {
        UKACMS._applyingImgs = false;
      }
    },

    toYouTubeEmbedUrl: function (url) {
      if (!url || typeof url !== 'string') return '';
      url = url.trim();
      if (url.includes('youtube.com/embed/')) return url;
      const match = url.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
      if (match && match[1]) {
        return 'https://www.youtube.com/embed/' + match[1] + '?rel=0&modestbranding=1';
      }
      return url;
    }
  };

  UKACMS.DEFAULT_DATA = DEFAULT_SITE_DATA;
  window.DEFAULT_SITE_DATA = DEFAULT_SITE_DATA;
  window.UKACMS = UKACMS;

  // Auto-sync from MongoDB Atlas Cloud Database on page load
  if (typeof window !== 'undefined') {
    // Delay slightly to not block initial render
    setTimeout(function() {
      if (UKACMS.syncFromCloud) UKACMS.syncFromCloud();
    }, 150);
  }

  // Real-time synchronization across browser tabs via storage event
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      UKACMS.applyToDOM();
    }
  });

  // Tag static images immediately (before other bindings change their src) so keys stay stable
  if (document.body) UKACMS.applyPageImages();

  // Watch for dynamically rendered images and apply per-page overrides to them too
  (function watchImages() {
    if (!window.MutationObserver) return;
    let timer = null;
    const start = () => {
      if (!document.body) return;
      const mo = new MutationObserver(muts => {
        if (UKACMS._applyingImgs) return;
        for (const m of muts) {
          for (const node of m.addedNodes) {
            if (node.nodeType === 1 && (node.tagName === 'IMG' || (node.querySelector && node.querySelector('img')))) {
              clearTimeout(timer);
              timer = setTimeout(() => UKACMS.applyPageImages(), 60);
              return;
            }
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  })();

  // Auto-apply on page load & lightweight polling to catch dynamically injected components
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      UKACMS.applyToDOM();
      setTimeout(() => UKACMS.applyToDOM(), 500);
      setTimeout(() => UKACMS.applyToDOM(), 1500);
    });
  } else {
    UKACMS.applyToDOM();
    setTimeout(() => UKACMS.applyToDOM(), 500);
    setTimeout(() => UKACMS.applyToDOM(), 1500);
  }
})(window);
