import React, { useState } from 'react';
import {
  Download,
  Share2,
  PlusSquare,
  ArrowRight,
  Tractor,
  Sprout,
  Wallet,
  ClipboardList,
  Fuel,
  Wrench,
  CheckCircle2,
  Smartphone,
  ShieldCheck,
  CalendarDays,
  Infinity,
  Gift,
  Menu,
  X,
  Layers,
  CreditCard,
  BarChart3,
  Moon,
  Sun,
  Settings,
  MapPin
} from 'lucide-react';

export default function App() {
  const [downloaded, setDownloaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  // Viber, Telegram, Facebook Page link များ
  const VIBER_NUMBER = '09764931148';
  const TELEGRAM_USERNAME = 'tractorPromo';
  const FACEBOOK_PAGE_URL = 'https://www.facebook.com/share/1K5R9UK1o1/?mibextid=wwXIfr';
  const APK_URL = 'https://drive.google.com/file/d/1yJKdAw93GGXG9z3GDCGHgsRhw8CQtib3/view?usp=sharing';

  const heroContacts = [
    {
      name: 'Viber',
      href: `viber://chat?number=${encodeURIComponent(VIBER_NUMBER)}`,
      bgClass: 'bg-[#7360F2] hover:bg-[#5F4CE0] text-white'
    },
    {
      name: 'Telegram',
      href: `https://t.me/${TELEGRAM_USERNAME}`,
      bgClass: 'bg-[#24A1DE] hover:bg-[#1B8BC2] text-white'
    },
    {
      name: 'Facebook Page',
      href: FACEBOOK_PAGE_URL,
      bgClass: 'bg-[#0084FF] hover:bg-[#006FD6] text-white'
    }
  ];

  const getPlanLinks = (planLabel) => {
    const msg = encodeURIComponent(`မင်္ဂလာပါ။ Tractor Rental App အတွက် ${planLabel} အကြောင်း/Promo Code သိချင်ပါတယ်။`);
    return [
      {
        name: 'Viber',
        href: `viber://chat?number=${encodeURIComponent(VIBER_NUMBER)}`,
        bgClass: 'bg-[#7360F2] text-white hover:opacity-95'
      },
      {
        name: 'Telegram',
        href: `https://t.me/${TELEGRAM_USERNAME}?text=${msg}`,
        bgClass: 'bg-[#24A1DE] text-white hover:opacity-95'
      },
      {
        name: 'Facebook',
        href: FACEBOOK_PAGE_URL,
        bgClass: 'bg-[#0084FF] text-white hover:opacity-95'
      }
    ];
  };

  const features = [
    {
      icon: ClipboardList,
      title: 'အလုပ်စာရင်း',
      desc: 'နာရီပြတ်၊ ဧကပြတ် ထွန်ယက်မှုစာရင်းများကို အလွယ်တကူ မှတ်သားနိုင်သည်။'
    },
    {
      icon: Wallet,
      title: 'ငွေစာရင်း',
      desc: 'လက်ငင်းငွေ၊ အကြွေးနှင့် ရရန်ရှိငွေများကို စနစ်တကျ စီမံနိုင်သည်။'
    },
    {
      icon: Fuel,
      title: 'ဆီဖိုးစာရင်း',
      desc: 'ဒီဇယ်ဆီဖိုးနှင့် နေ့စဉ်အသုံးစရိတ်များကို မှတ်တမ်းတင်နိုင်သည်။'
    },
    {
      icon: Wrench,
      title: 'ပြုပြင်ထိန်းသိမ်းမှု',
      desc: 'ထွန်စက်ပြင်ဆင်စရိတ်နှင့် ထိန်းသိမ်းမှုမှတ်တမ်းများကို သိမ်းဆည်းနိုင်သည်။'
    },
    {
      icon: MapPin,
      title: 'ဧက လွယ်လွယ်တိုင်းနိုင်ခြင်း',
      desc: 'GPS မြေပုံပေါ်တွင် ထောင့်မှတ်၍ ဖြစ်စေ၊ ပတ်လျှောက်၍ ဖြစ်စေ လယ်ဧကကို အလွယ်တကူ တိုင်းတာပြီး အလုပ်စာရင်းထဲ တိုက်ရိုက် ထည့်နိုင်သည်။'
    }
  ];

  const appScreens = [
    {
      id: 'home',
      badge: '01 • ပင်မ Dashboard',
      title: 'ပင်မမျက်နှာပြင် (Home)',
      icon: Layers,
      image: '/screens/s1-home.jpg',
      summary: 'စက်အလိုက်၊ နှစ်အလိုက် စစ်ကြည့်နိုင်ပြီး ရရှိပြီး ဝင်ငွေ၊ ဆီ/ပြင်ဆင်စရိတ်၊ အသားတင်အမြတ်နှင့် ရရန်ကျန်အကြွေးများကို တစ်ချက်ကြည့် သိနိုင်ပါသည်။',
      howItWorks: [
        'အပေါ်ရှိ "စက်အားလုံး" နှင့် "ခုနှစ်အားလုံး" မှ စက်တစ်စီးချင်း သို့မဟုတ် နှစ်အလိုက် filter ခွဲကြည့်ပါ။',
        '"အလုပ်မှတ်မည်"၊ "ဆီ/ပြင်ဆင်စရိတ်" နှင့် "GPS ဖြင့် လယ်ဧက တိုင်းတာမည်" ခလုတ်များကို တိုက်ရိုက် နှိပ်နိုင်ပါသည်။',
        'အောက်ခြေတွင် ပင်မ၊ မှတ်တမ်း၊ စိုက်ခင်း၊ စာရင်းချုပ် tab များ ပါရှိပါသည်။'
      ]
    },
    {
      id: 'new-job-cash',
      badge: '02 • အလုပ်မှတ်ခြင်း (Cash)',
      title: 'အလုပ်သစ်မှတ်မည် (လက်ငင်းငွေ)',
      icon: ClipboardList,
      image: '/screens/s2-new-job-cash.jpg',
      summary: 'ထွန်စက် (John Deere / Kubota)၊ ထယ်/ရိုလာ အမျိုးအစား၊ ဧက/နာရီ အရေအတွက်နှင့် နှုန်းထားထည့်ပြီး စုစုပေါင်း ကျသင့်ငွေကို အလိုလို တွက်ချက်ပေးပါသည်။',
      howItWorks: [
        'ရက်စွဲကို လိုအပ်သလို ပြောင်းပြီး အသုံးပြုသည့် ထွန်စက်ကို ရွေးပါ။',
        'အမျိုးအစား (ဥပမာ - ထယ်) နှင့် ယူနစ် (ဧက / နာရီ)၊ ဧကအရေအတွက်နှင့် ၁ ဧကနှုန်းထား ထည့်ပါ (GPS ဖြင့် "တိုင်းမည်" ခလုတ်လည်း ပါရှိသည်)။',
        '"လက်ငင်း (Cash)" ရွေးထားလျှင် ပေးချေပြီးငွေကို အလိုလို တွက်ပြပြီး "သိမ်းဆည်းမည်" နှိပ်ပါ။'
      ]
    },
    {
      id: 'new-job-credit',
      badge: '03 • အလုပ်မှတ်ခြင်း (Credit)',
      title: 'အကြွေးစာရင်းနှင့် စိုက်ခင်းမှတ်တမ်း',
      icon: CreditCard,
      image: '/screens/s3-new-job-credit.jpg',
      summary: 'စိုက်ခင်းပိုင်ရှင်အမည်၊ စိုက်ခင်းအမည်တို့ကို ထည့်သွင်းပြီး အကြွေး (Credit) ဖြင့် မှတ်တမ်းတင်နိုင်ပါသည်။',
      howItWorks: [
        'စိုက်ခင်းပိုင်ရှင် (ရှိပြီးသား ရွေးရန် သို့မဟုတ် အမည်သစ်ရိုက်ရန်) နှင့် စိုက်ခင်းအမည် (ဥပမာ - ထန်းတော) ထည့်ပါ။',
        '"အကြွေး (Credit)" ကို ရွေးလျှင် ပေးချေပြီးငွေ 0 ဖြစ်သွားပြီး ကျန်ငွေကို အကြွေးအဖြစ် သိမ်းဆည်းပါသည်။',
        'လိုအပ်သည့် မှတ်ချက် (Note) ထည့်ပြီး "သိမ်းဆည်းမည်" နှိပ်ပါ။'
      ]
    },
    {
      id: 'home-updated',
      badge: '04 • အကြွေးနှင့် လတ်တလောစာရင်း',
      title: 'အကြွေးစုစုပေါင်းနှင့် လတ်တလော မှတ်တမ်းများ',
      icon: Wallet,
      image: '/screens/s4-home-after-job.jpg',
      summary: 'အလုပ်သစ် သိမ်းဆည်းပြီးသည်နှင့် "ရရန်ကျန် အကြွေးစုစုပေါင်း" နှင့် "လတ်တလော အလုပ်မှတ်တမ်းများ" တွင် ချက်ချင်း ပေါ်လာပါသည်။',
      howItWorks: [
        'ရရန်ကျန်အကြွေး စုစုပေါင်းကို ပင်မ card အောက်ခြေတွင် ရှင်းလင်းစွာ ပြပေးပါသည်။',
        'လတ်တလော အလုပ်မှတ်တမ်းထဲတွင် စက်အမည်၊ ပိုင်ရှင်/စိုက်ခင်း၊ ရက်စွဲ၊ ဧကနှင့် ကျန်ငွေကို တစ်နေရာတည်း ကြည့်နိုင်ပြီး "အားလုံးကြည့်ရန်" နှိပ်နိုင်ပါသည်။'
      ]
    },
    {
      id: 'expense-form',
      badge: '05 • ဆီဖိုး / ပြင်ဆင်စရိတ်',
      title: 'ဆီ / ပြင်ဆင်စရိတ် မှတ်မည်',
      icon: Fuel,
      image: '/screens/s5-expense-form.jpg',
      summary: 'စက်တစ်စီးချင်းစီအတွက် ဒီဇယ်ဆီဖိုးနှင့် ပြင်ဆင်စရိတ်များကို ရက်စွဲ၊ ကုန်ကျငွေနှင့် မှတ်ချက်တို့ဖြင့် မှတ်တမ်းတင်နိုင်ပါသည်။',
      howItWorks: [
        'ပင်မစာမျက်နှာရှိ အဝါရောင် "ဆီ/ပြင်ဆင်စရိတ်" ခလုတ်ကို နှိပ်ပါ။',
        'ထွန်စက် (John Deere / Kubota) နှင့် အမျိုးအစား (ဥပမာ - ဒီဇယ်ဆီဖိုး) ကို ရွေးပါ။',
        'ကုန်ကျငွေ (ကျပ်) နှင့် Note ထည့်ပြီး "သိမ်းဆည်းမည်" နှိပ်ပါ။'
      ]
    },
    {
      id: 'light-mode-home',
      badge: '06 • Light Mode စာရင်း',
      title: 'Light Mode — စရိတ်နှင့် အသားတင်အမြတ် မျက်နှာပြင်',
      icon: Sun,
      image: '/screens/s6-home-after-expense.jpg',
      summary: 'နေ့ခင်းပိုင်း အလင်းရောင်ကောင်းချိန်မှာ ကြည်လင်ပြတ်သားစွာ ဖတ်ရှုနိုင်သော Light Mode ဖြင့် ဝင်ငွေ၊ ဆီ/ပြင်ဆင်စရိတ်၊ လက်ကျန် အသားတင်အမြတ်နှင့် အကြွေးစာရင်းများကို ပြသပေးပါသည်။',
      howItWorks: [
        'အဖြူရောင်နှင့် အရောင်နု card များဖြင့် စာလုံးနှင့် ဂဏန်းများကို ရှင်းလင်းပြတ်သားစွာ ကြည့်ရှုနိုင်ပါသည်။',
        'စရိတ်မှတ်ပြီးနောက် ဆီ/ပြင်ဆင်စရိတ်စုစုပေါင်းနှင့် လက်ကျန် အသားတင်အမြတ်ကို အလိုလို တွက်ချက်ပြပေးပါသည်။',
        'Settings ထဲမှ Theme Mode တွင် Light Mode / Dark Mode ကို အချိန်မရွေး ပြောင်းလဲနိုင်ပါသည်။'
      ]
    },
    {
      id: 'records-manage',
      badge: '07 • မှတ်တမ်း စီမံခန့်ခွဲမှု',
      title: 'မှတ်တမ်းများ ပြင်ဆင်ခြင်းနှင့် ဖျက်ခြင်း',
      icon: ClipboardList,
      image: '/screens/s7-records-manage.jpg',
      summary: '"မှတ်တမ်း" tab တွင် အလုပ်မှတ်တမ်းနှင့် ကုန်ကျစရိတ်များကို filter ခွဲကြည့်ခြင်း၊ ပြင်ဆင်ခြင်း (ပြင်မည်) နှင့် ဖျက်ခြင်း (ဖျက်မည်) တို့ ပြုလုပ်နိုင်ပါသည်။',
      howItWorks: [
        'အပေါ်တွင် "အလုပ်မှတ်တမ်း" နှင့် "ကုန်ကျစရိတ်" ခလုတ်များဖြင့် ခွဲကြည့်ပါ။',
        'အလုပ်မှတ်တမ်းများကို "အားလုံး"၊ "ရှင်းပြီး"၊ "အကြွေးကျန်" ဟူ၍ အခြေအနေအလိုက် စစ်ထုတ်နိုင်ပါသည်။',
        'မှတ်တမ်းတစ်ခုချင်းစီအောက်ရှိ "ပြင်မည်" သို့မဟုတ် "ဖျက်မည်" ခလုတ်ဖြင့် အလွယ်တကူ ပြင်/ဖျက်နိုင်ပါသည်။'
      ]
    },
    {
      id: 'summary',
      badge: '08 • စက်အလိုက် အနှစ်ချုပ်',
      title: 'စာရင်းချုပ် (စက်တစ်စီးချင်းစီ အနှစ်ချုပ်)',
      icon: BarChart3,
      image: '/screens/s8-summary-by-tractor.jpg',
      summary: '"စာရင်းချုပ်" tab တွင် စက်အားလုံး၏ စုစုပေါင်း ဧက/နာရီနှင့် John Deere၊ Kubota စက်တစ်စီးချင်းစီ၏ အမြတ်၊ ဝင်ငွေ၊ အကြွေးနှင့် စရိတ်များကို ခွဲခြားပြပေးပါသည်။',
      howItWorks: [
        'စက်အားလုံး၏ စုစုပေါင်း ဧကနှင့် နာရီကို အပေါ်ဆုံး dark summary bar တွင် ကြည့်ပါ။',
        'စက်အမည် (John Deere / Kubota) တစ်ခုချင်းစီအလိုက် အမြတ်/အရှုံး၊ ရပြီးဝင်ငွေ၊ ရရန်အကြွေး၊ ကုန်ကျစရိတ်၊ စုစုပေါင်း ဧကနှင့် နာရီတို့ကို နှိုင်းယှဉ်ကြည့်နိုင်ပါသည်။'
      ]
    },
    {
      id: 'dark-mode',
      badge: '09 • Dark Mode',
      title: 'ညဘက်/အလင်းရောင်နည်းချိန် Dark Mode',
      icon: Moon,
      image: '/screens/s9-dark-mode-home.jpg',
      summary: 'မျက်စိမညောင်းစေရန် Dark Mode ဖြင့်လည်း ပင်မစာရင်းများ၊ စရိတ်များနှင့် အလုပ်မှတ်တမ်းများကို ကြည်လင်ပြတ်သားစွာ အသုံးပြုနိုင်ပါသည်။',
      howItWorks: [
        'Settings ထဲမှ Dark Mode ကို ပြောင်းလဲအသုံးပြုနိုင်ပါသည်။',
        'ဝင်ငွေ၊ စရိတ်၊ အသားတင်အမြတ်နှင့် အကြွေး card များအားလုံး Dark theme ဖြင့် သပ်ရပ်စွာ ပေါ်လာပါမည်။'
      ]
    },
    {
      id: 'settings',
      badge: '10 • Account & Settings',
      title: 'Pro License၊ ဘာသာစကား၊ Theme နှင့် Font Size',
      icon: Settings,
      image: '/screens/s10-settings-pro.jpg',
      summary: 'ညာဘက်အပေါ် gear icon မှတစ်ဆင့် Pro License သက်တမ်း (ဥပမာ PRO • 1Y)၊ Account အချက်အလက်၊ ဘာသာစကား (မြန်မာ / English)၊ Light/Dark Theme နှင့် စာလုံးအရွယ်အစားတို့ကို ချိန်ညှိနိုင်ပါသည်။',
      howItWorks: [
        'Account profile တွင် အမည်၊ လိပ်စာ၊ Pro Plan badge နှင့် သက်တမ်းရက်စွဲကို ကြည့်ရှုနိုင်ပါသည်။',
        'Language တွင် မြန်မာ သို့မဟုတ် English ရွေးချယ်နိုင်ပြီး Light/Dark Mode ပြောင်းနိုင်ပါသည်။',
        'Font Size slider သို့မဟုတ် သေး / ပုံမှန် / ကြီး / အကြီးဆုံး ခလုတ်များဖြင့် စာလုံးအရွယ်အစားကို မိမိအဆင်ပြေသလို ချိန်ညှိနိုင်ပါသည်။'
      ]
    },
    {
      id: 'gps-acre',
      badge: '11 • GPS လယ်ဧက တိုင်းတာခြင်း',
      title: 'ဧက လွယ်လွယ်တိုင်းနိုင်ခြင်း (GPS လယ်ဧက တိုင်း)',
      icon: MapPin,
      image: '/screens/s11.jpeg',
      summary: 'မြေပုံပေါ်မှာ လယ်ကွက်ထောင့်အမှတ်များ ချမှတ်ခြင်း သို့မဟုတ် ပတ်လျှောက်တိုင်းတာခြင်းဖြင့် ဧက၊ စတုရန်းမီတာ (m²) နှင့် အမှတ်အရေအတွက်ကို ချက်ချင်းတွက်ချက်ပေးပြီး အလုပ်စာရင်းထဲ တိုက်ရိုက် ထည့်သွင်းနိုင်ပါသည်။',
      howItWorks: [
        'မြေပုံပေါ်တွင် "ထောင့်မှတ်မည်" ဖြင့် ထောင့်အမှတ်များ (1, 2, 3...) ချမှတ်ပါ သို့မဟုတ် "ပတ်လျှောက်တိုင်း:" ဖြင့် တိုင်းတာပါ။',
        'တွက်ချက်ရရှိလာသော ဧကနှင့် m² အချက်အလက်များကို အပေါ်ဘက်တွင် ရှင်းလင်းစွာ ကြည့်နိုင်ပါသည်။',
        'အောက်ဆုံးရှိ "ဧက ကို အလုပ်စာရင်းထဲ ထည့်မည်" ခလုတ်ကို နှိပ်ပြီး တိုင်းထားသည့် ဧကကို အလုပ်စာရင်းထဲ တစ်ခါတည်း ထည့်သွင်းနိုင်ပါသည်။'
      ]
    }
  ];

  const activeScreen = appScreens[activeScreenIndex];
  const ActiveScreenIcon = activeScreen.icon;

  const plans = [
    {
      name: 'Free Plan',
      subtitle: 'Starter Plan',
      price: '0',
      period: 'MMK / Free',
      description: 'အခြေခံစာရင်းများကို အခမဲ့ စတင်စမ်းသပ်အသုံးပြုရန်',
      icon: Gift,
      variant: 'free',
      features: [
        'အခြေခံ အလုပ်နှင့် စရိတ်မှတ်တမ်းများ',
        'Light & Dark Mode အသုံးပြုနိုင်ခြင်း',
        'မြန်မာ / English ဘာသာစကား ပံ့ပိုးမှု',
        'App ၏ အခြေခံလုပ်ဆောင်ချက်များ စမ်းသပ်ခွင့်',
        'အဆင်ပြေချိန်တွင် Pro Plan သို့ အဆင့်မြှင့်နိုင်ခြင်း'
      ],
      noteTitle: 'Free Starter Access',
      noteDesc: 'အခကြေးငွေ မပေးရသေးဘဲ App ကို ဒေါင်းလုဒ်ဆွဲပြီး အခြေခံအသုံးပြုပုံကို စတင်လေ့လာနိုင်ပါသည်။'
    },
    {
      name: '1 Year Pro',
      subtitle: 'Yearly Plan',
      price: '15,000',
      period: 'MMK / Year',
      description: 'တစ်နှစ်စာ အသုံးပြုခွင့် (365 Days)',
      icon: CalendarDays,
      variant: 'yearly',
      features: [
        '365 ရက် အသုံးပြုခွင့်',
        'Unlimited Tractor Records',
        'Unlimited Customer Records',
        'Advanced Financial Reports',
        'Data Export',
        'All Pro Features'
      ],
      noteTitle: '1 Year Pro License',
      noteDesc: 'Promo Code ဖြင့် Pro Features များကို 365 ရက် အသုံးပြုနိုင်ပါသည်။'
    },
    {
      name: 'Lifetime Pro',
      subtitle: 'Lifetime Plan',
      price: '105,000',
      period: 'MMK / Once',
      description: 'တစ်ကြိမ်သာ ပေးချေပြီး သက်တမ်းကုန်ဆုံးရက်မရှိ',
      icon: Infinity,
      variant: 'lifetime',
      features: [
        'Lifetime License',
        'No Subscription Expiration',
        'Unlimited Tractor Records',
        'Unlimited Customer Records',
        'Advanced Financial Reports',
        'Data Export',
        'All Pro Features'
      ],
      noteTitle: 'Lifetime Pro License',
      noteDesc: 'တစ်ကြိမ်ဝယ်ယူပြီး သက်တမ်းကုန်ဆုံးရက်မရှိဘဲ Pro License ကို အသုံးပြုနိုင်ပါသည်။'
    }
  ];

  const handleDownload = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3500);
  };

  return (
    <div className="min-h-screen bg-[#FAFBF8] text-[#17251C] font-sans">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E9EEE8]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-[76px] flex items-center justify-between">

          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1D603B] text-white flex items-center justify-center">
              <Tractor size={23} />
            </div>
            <div>
              <h2 className="font-extrabold text-lg tracking-tight">
                Tractor Rental
              </h2>
              <p className="text-[10px] tracking-[2px] uppercase text-[#829187]">
                Smart Farm Management
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            <a href="#features" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">Features</a>
            <a href="#theme-modes" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">Light &amp; Dark</a>
            <a href="#gps-acre-feature" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">GPS Acre</a>
            <a href="#screens-guide" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">App Guide</a>
            <a href="#plans" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">Pricing</a>
            <a href="#ios-guide" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">iOS Guide</a>
            <a href="/delete-account.html" className="text-sm font-semibold text-[#53645A] hover:text-[#1D603B]">Delete Account</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={APK_URL}
              type="application/vnd.android.package-archive"
              onClick={handleDownload}
              className="hidden sm:inline-flex items-center gap-2 bg-[#1D603B] hover:bg-[#164B2D] text-white px-4 py-2.5 rounded-xl text-sm font-bold transition"
            >
              <Download size={16} />
              Download
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-xl border border-[#E4EBE2]"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden border-t border-[#E9EEE8] bg-white px-5 py-4 flex flex-col gap-4">
            {[
              ['Features', '#features'],
              ['Light & Dark Mode', '#theme-modes'],
              ['GPS Acre Measurement', '#gps-acre-feature'],
              ['App Guide', '#screens-guide'],
              ['Pricing Plans', '#plans'],
              ['iOS Guide', '#ios-guide'],
              ['Delete Account', '/delete-account.html']
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-[#53645A]"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#EAF3E9] blur-3xl opacity-70 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE9DC] bg-white px-4 py-2">
                <span className="w-2 h-2 rounded-full bg-[#39A65E]" />
                <span className="text-xs font-bold tracking-wide text-[#36744B]">
                  SMART AGRICULTURE MANAGEMENT
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.2] tracking-tight">
                  ထွန်စက်လုပ်ငန်းကို
                  <span className="block text-[#277344]">
                    ပိုမိုလွယ်ကူစေမယ်။
                  </span>
                </h1>

                <p className="text-base md:text-lg leading-8 text-[#718076] max-w-lg">
                  ထွန်စက်အငှားလုပ်ငန်းအတွက် အလုပ်စာရင်း၊ ငွေစာရင်း၊
                  ဆီဖိုးနှင့် ပြုပြင်စရိတ်များကို App တစ်ခုတည်းမှာ
                  စနစ်တကျ စီမံခန့်ခွဲလိုက်ပါ။
                </p>
              </div>

              {/* Download Button + Prominent Direct Links Below It */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={APK_URL}
                    type="application/vnd.android.package-archive"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-3 bg-[#1D603B] hover:bg-[#164B2D] text-white px-7 py-4 rounded-2xl font-bold shadow-lg shadow-[#1D603B]/15 transition-all hover:-translate-y-1"
                  >
                    <Download size={19} />
                    {downloaded ? 'Downloading APK...' : 'Download OR Update PractorPro - ထွန်စက်စာရင်းစစ်'}
                  </a>

                  <a
                    href="#screens-guide"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl border border-[#DCE5DC] bg-white hover:bg-[#F0F5EF] font-semibold text-sm transition"
                  >
                    App Features &amp; Screens
                    <ArrowRight size={17} />
                  </a>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-extrabold text-[#17251C]">
                    Promo Code ယူရန် တိုက်ရိုက်ဆက်သွယ်ရန်:
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {heroContacts.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition ${item.bgClass}`}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-[#748177]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#3C965B]" />
                  လွယ်ကူစွာ အသုံးပြုနိုင်သည်
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#3C965B]" />
                  စာရင်းများ စနစ်တကျ
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 bg-[#E5EFE3] rounded-[40px] rotate-3" />

              <div className="relative rounded-[30px] overflow-hidden bg-white border border-[#E5EDE3] shadow-2xl shadow-[#294C32]/10">
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#EFF2EC]">
                  <div>
                    <p className="text-xs font-bold text-[#315E3C]">TRACTOR SHOWCASE</p>
                    <p className="text-xs text-[#98A49A] mt-1">Built for modern farming</p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#EFF5ED] flex items-center justify-center text-[#277344]">
                    <Tractor size={19} />
                  </div>
                </div>

                <video
                  src="/tractor-loop.mov"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto object-contain bg-white"
                />

                <div className="p-5 bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm">Tractor Rental App</p>
                      <p className="text-xs text-[#91A095] mt-1">Your farm business, organized.</p>
                    </div>
                    <Sprout className="text-[#368B51]" size={26} />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-5 sm:-left-10 bg-white rounded-2xl shadow-xl border border-[#E9EFE7] p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#E9F5E9] flex items-center justify-center text-[#277344]">
                  <Wallet size={21} />
                </div>
                <div>
                  <p className="text-xs text-[#91A095]">Business Management</p>
                  <p className="text-sm font-bold">All in One App</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 bg-white border-y border-[#EDF1EA]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <div className="max-w-xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-bold tracking-[2px] text-[#37814F] uppercase">App Features</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              လုပ်ငန်းအားလုံးကို
              <span className="text-[#277344]"> တစ်နေရာတည်းမှာ</span>
            </h2>
            <p className="text-sm leading-7 text-[#839087]">
              နေ့စဉ်ထွန်စက်လုပ်ငန်းအတွက် လိုအပ်တဲ့ စာရင်းများကို
              အလွယ်တကူ မှတ်တမ်းတင်စီမံနိုင်ပါသည်။
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="group rounded-2xl border border-[#E8EEE6] bg-[#FAFCF9] p-6 hover:border-[#B8D7BB] hover:shadow-lg hover:shadow-[#245B32]/5 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF4E9] flex items-center justify-center text-[#277344] mb-5 group-hover:bg-[#1D603B] group-hover:text-white transition">
                    <Icon size={23} />
                  </div>
                  <h3 className="font-bold text-lg mb-3">{feature.title}</h3>
                  <p className="text-sm text-[#839087] leading-7">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIGHT MODE & DARK MODE SUPPORT (SCREEN-FIRST MOBILE VIEW) */}
      <section id="theme-modes" className="py-12 sm:py-16 bg-white border-b border-[#EDF1EA]">
        <div className="max-w-4xl mx-auto px-3 sm:px-6">

          <div className="text-center mb-5 sm:mb-8">
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#17251C]">
              Light Mode &amp; Dark Mode Support
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 max-w-2xl mx-auto">
            {/* Light Mode Screen */}
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-full bg-[#F4F8F2] border border-[#DCE5DC] text-xs font-extrabold text-[#17251C]">
                <Sun size={14} className="text-amber-500 shrink-0" />
                <span>Light Mode</span>
              </div>

              <div className="rounded-2xl sm:rounded-3xl border-[3px] sm:border-[5px] border-[#17251C] bg-white overflow-hidden shadow-lg">
                <img
                  src="/screens/s6-home-after-expense.jpg"
                  alt="Light Mode Screen"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            {/* Dark Mode Screen */}
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-full bg-[#142219] text-xs font-extrabold text-white">
                <Moon size={14} className="text-emerald-400 shrink-0" />
                <span>Dark Mode</span>
              </div>

              <div className="rounded-2xl sm:rounded-3xl border-[3px] sm:border-[5px] border-[#273B2F] bg-[#0F1812] overflow-hidden shadow-lg">
                <img
                  src="/screens/s9-dark-mode-home.jpg"
                  alt="Dark Mode Screen"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* DEDICATED GPS ACRE MEASUREMENT SECTION */}
      <section id="gps-acre-feature" className="py-12 sm:py-16 bg-white border-b border-[#EDF1EA]">
        <div className="max-w-4xl mx-auto px-3 sm:px-6">

          <div className="text-center mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full bg-[#EAF4E9] text-xs font-extrabold text-[#1D603B]">
              <MapPin size={14} className="shrink-0" />
              <span>GPS လယ်ဧက တိုင်းတာခြင်း</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#17251C]">
              ဧက လွယ်လွယ်တိုင်းနိုင်ခြင်း
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center max-w-3xl mx-auto">
            <div className="md:col-span-5 flex justify-center">
              <div className="w-full max-w-[260px] rounded-2xl sm:rounded-3xl border-[3px] sm:border-[5px] border-[#17251C] bg-[#17251C] overflow-hidden shadow-lg">
                <img
                  src="/screens/s11.jpeg"
                  alt="GPS လယ်ဧက တိုင်းတာခြင်း Screen"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-3 bg-[#FAFCF9] border border-[#E8EEE6] rounded-2xl p-5 sm:p-6">
              <h3 className="text-base sm:text-lg font-extrabold text-[#17251C]">
                ကွင်းဆင်းတိုင်းစရာမလိုဘဲ ဧက အလွယ်တကူ တွက်ချက်နိုင်သည်
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#53645A] leading-6">
                <li>• <strong>ထောင့်မှတ်မည်:</strong> မြေပုံပေါ်တွင် လယ်ကွက်ထောင့်အမှတ်များ ချမှတ်ပြီး ဧကနှင့် m² ကို ချက်ချင်းတွက်ချက်နိုင်သည်။</li>
                <li>• <strong>ပတ်လျှောက်တိုင်း:</strong> လယ်ကွက်တစ်လျှောက် လမ်းလျှောက်/မောင်းနှင်၍ တိုင်းတာနိုင်သည်။</li>
                <li>• <strong>အလုပ်စာရင်းထဲ ထည့်မည်:</strong> ရရှိလာသော ဧကကို အလုပ်သစ်စာရင်းထဲ တစ်ခါတည်း တိုက်ရိုက်ထည့်သွင်းနိုင်သည်။</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* SCREEN-BY-SCREEN WALKTHROUGH */}
      <section id="screens-guide" className="py-20 bg-[#FAFBF8] border-b border-[#EDF1EA]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <p className="text-xs font-bold tracking-[2px] uppercase text-[#37814F]">
              Screen-by-Screen Guide
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Screen တစ်ခုချင်းစီမှာ
              <span className="text-[#277344]"> ဘာလုပ်လို့ရလဲ</span>
            </h2>
            <p className="text-sm text-[#839087] leading-7">
              အောက်ပါ Screen ခလုတ်များကို နှိပ်ပြီး မျက်နှာပြင်တစ်ခုချင်းစီ၏ လုပ်ဆောင်ချက်နှင့် အသုံးပြုပုံကို ကြည့်ရှုနိုင်ပါသည်။
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {appScreens.map((screen, idx) => {
              const isActive = idx === activeScreenIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveScreenIndex(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-[#1D603B] text-white shadow-sm'
                      : 'bg-white text-[#53645A] border border-[#E4EBE2] hover:border-[#277344]'
                  }`}
                >
                  {screen.badge}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-[28px] border border-[#E4EBE2] p-6 sm:p-10 shadow-sm">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[290px] rounded-[34px] border-[6px] border-[#17251C] bg-[#17251C] shadow-xl overflow-hidden">
                <img
                  src={activeScreen.image}
                  alt={activeScreen.title}
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#EAF4E9] text-[#277344] flex items-center justify-center shrink-0">
                  <ActiveScreenIcon size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#37814F]">
                    {activeScreen.badge}
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#17251C]">
                    {activeScreen.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#53645A] leading-7 bg-[#FAFCF9] border border-[#E8EEE6] rounded-2xl p-4">
                {activeScreen.summary}
              </p>

              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-[#17251C]">
                  ဘယ်လို အသုံးပြုရမလဲ —
                </h4>
                <ul className="space-y-2.5">
                  {activeScreen.howItWorks.map((stepText, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#53645A] leading-6">
                      <span className="w-6 h-6 rounded-full bg-[#EAF4E9] text-[#277344] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-[#EDF1EA]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveScreenIndex((prev) =>
                      prev === 0 ? appScreens.length - 1 : prev - 1
                    )
                  }
                  className="px-4 py-2 rounded-xl border border-[#DCE5DC] text-xs font-bold text-[#53645A] hover:bg-[#F0F5EF]"
                >
                  ← ရှေ့ Screen
                </button>
                <span className="text-xs font-semibold text-[#839087]">
                  {activeScreenIndex + 1} / {appScreens.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveScreenIndex((prev) =>
                      prev === appScreens.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-[#1D603B] text-white text-xs font-bold hover:bg-[#164B2D]"
                >
                  နောက် Screen →
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PRICING PLANS */}
      <section id="plans" className="py-20 bg-[#FAFBF8]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <p className="text-xs font-bold tracking-[2px] uppercase text-[#37814F]">
              Simple &amp; Affordable Pricing
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold">
              သင့်လုပ်ငန်းအတွက် သင့်တော်တဲ့ Plan ကို ရွေးချယ်ပါ။
            </h2>
            <p className="text-sm text-[#839087] leading-7">
              Free Plan ဖြင့် စတင်စမ်းသပ်မလား၊ 1 Year Pro သို့မဟုတ် Lifetime Pro ဖြင့်
              အပြည့်အဝ အသုံးပြုမလား။ သင့်စိတ်ကြိုက် Plan ကို ရွေးချယ်နိုင်ပါသည်။
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 max-w-6xl mx-auto">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isLifetime = plan.variant === 'lifetime';
              const isFree = plan.variant === 'free';
              const planContactLinks = getPlanLinks(`${plan.name} (${plan.price} ${plan.period})`);

              return (
                <div
                  key={plan.name}
                  className={`relative rounded-[28px] p-8 flex flex-col justify-between transition-all hover:-translate-y-1 ${
                    isLifetime
                      ? 'bg-[#1D603B] text-white shadow-xl shadow-[#1D603B]/15'
                      : 'bg-white border border-[#E4EBE2] text-[#17251C] shadow-sm hover:shadow-xl'
                  }`}
                >
                  <div>
                    {isLifetime && (
                      <div className="absolute top-5 right-5 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold tracking-wide">
                        LIFETIME ACCESS
                      </div>
                    )}

                    {isFree && (
                      <div className="absolute top-5 right-5 rounded-full bg-[#EAF4E9] text-[#277344] px-3 py-1.5 text-[10px] font-bold tracking-wide">
                        FREE STARTER
                      </div>
                    )}

                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                      isLifetime ? 'bg-white/15' : 'bg-[#EAF4E9] text-[#277344]'
                    }`}>
                      <Icon size={25} />
                    </div>

                    <p className={`text-sm font-bold ${
                      isLifetime ? 'text-[#B8D9B9]' : 'text-[#37814F]'
                    }`}>
                      {plan.subtitle.toUpperCase()}
                    </p>

                    <h3 className="text-2xl font-extrabold mt-2">{plan.name}</h3>

                    <div className="flex items-baseline gap-2 mt-5">
                      <span className="text-4xl font-extrabold">{plan.price}</span>
                      <span className={`text-sm font-semibold ${
                        isLifetime ? 'text-[#B8D9B9]' : 'text-[#839087]'
                      }`}>
                        {plan.period}
                      </span>
                    </div>

                    <p className={`text-sm mt-2 ${
                      isLifetime ? 'text-[#D0E2D0]' : 'text-[#839087]'
                    }`}>
                      {plan.description}
                    </p>

                    <div className={`h-px my-7 ${
                      isLifetime ? 'bg-white/15' : 'bg-[#EDF1EA]'
                    }`} />

                    <div className="space-y-3.5">
                      {plan.features.map((item) => (
                        <div key={item} className={`flex items-center gap-3 text-sm ${
                          isLifetime ? 'text-[#E2EEE2]' : 'text-[#53645A]'
                        }`}>
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 ${
                            isLifetime ? 'bg-white/15 text-white' : 'bg-[#EAF4E9] text-[#277344]'
                          }`}>
                            ✓
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div className={`rounded-xl p-4 ${
                      isLifetime ? 'bg-white/10' : 'bg-[#F4F8F2]'
                    }`}>
                      <p className="text-sm font-bold">
                        {plan.noteTitle}
                      </p>
                      <p className={`text-xs mt-1 leading-6 ${
                        isLifetime ? 'text-[#D0E2D0]' : 'text-[#839087]'
                      }`}>
                        {plan.noteDesc}
                      </p>
                    </div>

                    {/* Plan တစ်ခုချင်းစီ အောက် Direct Contact Links */}
                    <div className="pt-1">
                      <p className={`text-[11px] font-bold mb-2 ${
                        isLifetime ? 'text-[#D0E2D0]' : 'text-[#53645A]'
                      }`}>
                        ဆက်သွယ်ရန်:
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {planContactLinks.map((linkItem) => (
                          <a
                            key={linkItem.name}
                            href={linkItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-center py-2 px-2 rounded-xl text-xs font-bold transition ${linkItem.bgClass}`}
                          >
                            {linkItem.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DOWNLOAD CTA */}
      <section className="py-16 bg-[#FAFBF8]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="relative overflow-hidden rounded-[30px] bg-[#1D603B] px-7 py-12 md:px-14 md:py-14">
            <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full border-[40px] border-white/5" />

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left max-w-xl">
                <p className="text-xs font-bold tracking-[2px] text-[#B8D9B9] mb-4">
                  GET STARTED TODAY
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                  သင့်လုပ်ငန်းကို ပိုမိုစနစ်ကျအောင် စတင်လိုက်ပါ။
                </h2>
                <p className="text-sm text-[#D0E2D0] mt-4 leading-7">
                  Free Plan ဖြင့် စတင်စမ်းသပ်ရန် Android ဖုန်းတွင် App ကို Download ရယူပြီး အသုံးပြုနိုင်ပါသည်။
                </p>
              </div>

              <a
                href={APK_URL}
                type="application/vnd.android.package-archive"
                onClick={handleDownload}
                className="shrink-0 inline-flex items-center gap-3 bg-white text-[#1D603B] hover:bg-[#EAF4E9] px-7 py-4 rounded-2xl font-bold transition"
              >
                <Download size={20} />
                {downloaded ? 'Downloading APK...' : 'Download APK'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* IOS GUIDE */}
      <section id="ios-guide" className="py-20 bg-white border-t border-[#EDF1EA]">
        <div className="max-w-5xl mx-auto px-5 md:px-8">

          <div className="text-center mb-12 space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EFF5ED] flex items-center justify-center text-[#277344]">
              <Smartphone size={27} />
            </div>

            <p className="text-xs font-bold tracking-[2px] uppercase text-[#37814F]">
              iPhone Installation
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold">
              iPhone မှာ အသုံးပြုနည်း
            </h2>

            <p className="text-sm text-[#839087]">
              အဆင့် (၃) ဆင့်နဲ့ Home Screen မှာ App ထည့်သွင်းနိုင်ပါသည်။
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                icon: Smartphone,
                title: 'Safari ဖြင့်ဖွင့်ပါ',
                desc: 'iPhone ရှိ Safari Browser ဖြင့် Website ကို ဖွင့်ပါ။'
              },
              {
                step: '02',
                icon: Share2,
                title: 'Share ကိုနှိပ်ပါ',
                desc: 'Safari ရဲ့ Share Icon ကို နှိပ်ပြီး Menu ကို ဖွင့်ပါ။'
              },
              {
                step: '03',
                icon: PlusSquare,
                title: 'Add to Home Screen',
                desc: 'Add to Home Screen ကိုရွေးပြီး Add ကို နှိပ်ပါ။'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="rounded-2xl border border-[#E7EDE5] bg-[#FAFCF9] p-7">
                  <div className="flex items-center justify-between mb-7">
                    <span className="text-sm font-extrabold tracking-widest text-[#9BA99D]">
                      STEP {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF4E9] text-[#277344] flex items-center justify-center">
                      <Icon size={23} />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-3">{item.title}</h3>
                  <p className="text-sm text-[#839087] leading-7">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACCOUNT DELETION */}
      <section id="delete-account" className="py-16 bg-[#F7FAF5] border-t border-[#EDF1EA]">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="rounded-[28px] border border-[#DFE8DD] bg-white p-7 md:p-10">
            <p className="text-xs font-bold tracking-[2px] uppercase text-[#37814F] mb-3">
              Account Deletion
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Tractor Rental account ကို Delete လုပ်နည်း
            </h2>
            <p className="text-sm md:text-base text-[#718076] leading-7 mb-6">
              App ထဲရှိ gear icon ကိုနှိပ်၍ Account &amp; Settings သို့ဝင်ပြီး Delete Account ကိုရွေးနိုင်ပါသည်။
              Delete Account option မတွေ့ပါက အောက်ပါ public account deletion page သို့ဝင်၍ လုပ်ဆောင်ပုံကို ဖတ်ရှုပါ။
            </p>
            <a
              href="/delete-account.html"
              className="inline-flex items-center gap-2 bg-[#1D603B] hover:bg-[#164B2D] text-white px-6 py-3 rounded-xl font-bold text-sm transition"
            >
              Account deletion instructions
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#14291C] text-white py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#277344] flex items-center justify-center">
              <Tractor size={19} />
            </div>
            <span className="font-bold">Tractor Rental</span>
          </div>

          <div className="text-center sm:text-right space-y-1">
            <p className="text-xs text-[#E2EEE2] font-semibold">
              Developed by Thue Htet Naing
            </p>
            <p className="text-xs text-[#A3B5A7]">
              © {new Date().getFullYear()} Tractor Rental App. All rights reserved.
            </p>
            <a href="/delete-account.html" className="text-xs text-[#C9D8CB] hover:text-white underline underline-offset-4">
              Delete Account
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}