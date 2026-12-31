export type Item={name:string;price:number;id:number;category:number;available?:boolean};export type Category={name:string;cover:number;items:Item[]};export const menu:Category[]=[
  {
    "name": "قهوه",
    "cover": 1,
    "items": [
      {
        "name": "اسپرسو تک",
        "price": 10500,
        "id": 0,
        "category": 0
      },
      {
        "name": "اسپرسو دبل",
        "price": 14500,
        "id": 1,
        "category": 0
      },
      {
        "name": "اسپرسو عربیکا تک",
        "price": 12500,
        "id": 2,
        "category": 0
      },
      {
        "name": "اسپرسو عربیکا دبل",
        "price": 16500,
        "id": 3,
        "category": 0
      },
      {
        "name": "آمریکانو",
        "price": 16000,
        "id": 4,
        "category": 0
      },
      {
        "name": "آمریکانو عربیکا",
        "price": 18000,
        "id": 5,
        "category": 0
      },
      {
        "name": "قهوه ترک",
        "price": 17000,
        "id": 6,
        "category": 0
      },
      {
        "name": "کاپوچینو",
        "price": 24900,
        "id": 7,
        "category": 0
      },
      {
        "name": "لاته",
        "price": 25900,
        "id": 8,
        "category": 0
      },
      {
        "name": "وانیلا لاته",
        "price": 26900,
        "id": 9,
        "category": 0
      },
      {
        "name": "لاته دارچین/عسل",
        "price": 25900,
        "id": 10,
        "category": 0
      },
      {
        "name": "ماچا لاته",
        "price": 26900,
        "id": 11,
        "category": 0
      },
      {
        "name": "موکا",
        "price": 27900,
        "id": 12,
        "category": 0
      },
      {
        "name": "وایت موکا",
        "price": 28900,
        "id": 13,
        "category": 0
      },
      {
        "name": "کارامل ماکیاتو",
        "price": 26900,
        "id": 14,
        "category": 0
      },
      {
        "name": "کوکو لاته",
        "price": 26900,
        "id": 15,
        "category": 0
      },
      {
        "name": "هات چاکلت",
        "price": 26900,
        "id": 16,
        "category": 0
      },
      {
        "name": "وایت چاکلت",
        "price": 26900,
        "id": 17,
        "category": 0
      }
    ]
  },
  {
    "name": "چای و دمنوش",
    "cover": 9,
    "items": [
      {
        "name": "چای سیاه تک‌نفره",
        "price": 12900,
        "id": 100,
        "category": 1
      },
      {
        "name": "چای سیاه دو‌نفره",
        "price": 15900,
        "id": 101,
        "category": 1
      },
      {
        "name": "چای سبز تک‌نفره",
        "price": 12900,
        "id": 102,
        "category": 1
      },
      {
        "name": "چای سبز دو‌نفره",
        "price": 15900,
        "id": 103,
        "category": 1
      },
      {
        "name": "چای ترش تک‌نفره",
        "price": 12900,
        "id": 104,
        "category": 1
      },
      {
        "name": "چای ترش دو‌نفره",
        "price": 15900,
        "id": 105,
        "category": 1
      },
      {
        "name": "چای انگلیسی",
        "price": 17900,
        "id": 106,
        "category": 1
      },
      {
        "name": "چای کرک",
        "price": 17900,
        "id": 107,
        "category": 1
      },
      {
        "name": "چای ماسالا",
        "price": 22900,
        "id": 108,
        "category": 1
      },
      {
        "name": "دمنوش",
        "price": 16900,
        "id": 109,
        "category": 1
      }
    ]
  },
  {
    "name": "نوشیدنی سرد",
    "cover": 15,
    "items": [
      {
        "name": "آیس آمریکانو",
        "price": 18500,
        "id": 200,
        "category": 2
      },
      {
        "name": "آیس لاته",
        "price": 27900,
        "id": 201,
        "category": 2
      },
      {
        "name": "آیس وانیلا لاته",
        "price": 28900,
        "id": 202,
        "category": 2
      },
      {
        "name": "آیس موکا",
        "price": 28900,
        "id": 203,
        "category": 2
      },
      {
        "name": "آیس ماچا لاته",
        "price": 27900,
        "id": 204,
        "category": 2
      },
      {
        "name": "آیس کارامل ماکیاتو",
        "price": 27900,
        "id": 205,
        "category": 2
      },
      {
        "name": "آفوگاتو",
        "price": 29900,
        "id": 206,
        "category": 2
      },
      {
        "name": "سودا لمون کافی",
        "price": 19500,
        "id": 207,
        "category": 2
      },
      {
        "name": "اورنج جوس کافی",
        "price": 23500,
        "id": 208,
        "category": 2
      },
      {
        "name": "فراپه وانیل",
        "price": 29900,
        "id": 209,
        "category": 2
      },
      {
        "name": "فراپه شکلات",
        "price": 29900,
        "id": 210,
        "category": 2
      },
      {
        "name": "فراپه توت فرنگی",
        "price": 29900,
        "id": 211,
        "category": 2
      },
      {
        "name": "فراپه کارامل",
        "price": 29900,
        "id": 212,
        "category": 2
      },
      {
        "name": "فراپه نارگیل",
        "price": 29900,
        "id": 213,
        "category": 2
      },
      {
        "name": "لیموناد بلند",
        "price": 23900,
        "id": 214,
        "category": 2
      },
      {
        "name": "لیموناد کوبایی",
        "price": 26900,
        "id": 215,
        "category": 2
      },
      {
        "name": "موهیتو بلند",
        "price": 24900,
        "id": 216,
        "category": 2
      },
      {
        "name": "موهیتو کوبایی",
        "price": 27900,
        "id": 217,
        "category": 2
      },
      {
        "name": "آبمیوه طبیعی فصل",
        "price": 24500,
        "id": 218,
        "category": 2
      },
      {
        "name": "وانیلا اسپارک",
        "price": 26900,
        "id": 219,
        "category": 2
      },
      {
        "name": "پینک سامر",
        "price": 28900,
        "id": 220,
        "category": 2
      },
      {
        "name": "مون بری",
        "price": 28900,
        "id": 221,
        "category": 2
      },
      {
        "name": "رد اوشن",
        "price": 28900,
        "id": 222,
        "category": 2
      }
    ]
  },
  {
    "name": "شیک",
    "cover": 24,
    "items": [
      {
        "name": "شیک وانیل",
        "price": 27500,
        "id": 300,
        "category": 3
      },
      {
        "name": "شیک توت فرنگی",
        "price": 28500,
        "id": 301,
        "category": 3
      },
      {
        "name": "شیک نوتلا",
        "price": 33500,
        "id": 302,
        "category": 3
      },
      {
        "name": "شیک لوتوس",
        "price": 34500,
        "id": 303,
        "category": 3
      },
      {
        "name": "شیک موز نوتلا",
        "price": 33500,
        "id": 304,
        "category": 3
      },
      {
        "name": "شیک کارامل نمکی",
        "price": 29500,
        "id": 305,
        "category": 3
      },
      {
        "name": "شیک بادام زمینی",
        "price": 31500,
        "id": 306,
        "category": 3
      },
      {
        "name": "شیک پسته",
        "price": 33500,
        "id": 307,
        "category": 3
      },
      {
        "name": "شیک شیر عسل",
        "price": 28500,
        "id": 308,
        "category": 3
      }
    ]
  },
  {
    "name": "کیک و دسر",
    "cover": 34,
    "items": [
      {
        "name": "کیک",
        "price": 20000,
        "id": 400,
        "category": 4
      },
      {
        "name": "کیک ویژه",
        "price": 23000,
        "id": 401,
        "category": 4
      },
      {
        "name": "کروسان",
        "price": 22000,
        "id": 402,
        "category": 4
      },
      {
        "name": "کوکی رژیمی",
        "price": 14000,
        "id": 403,
        "category": 4
      },
      {
        "name": "کرم کارامل",
        "price": 27000,
        "id": 404,
        "category": 4
      },
      {
        "name": "کرم بروله",
        "price": 29000,
        "id": 405,
        "category": 4
      }
    ]
  },
  {
    "name": "میان وعده",
    "cover": 38,
    "items": [
      {
        "name": "سیب زمینی",
        "price": 9900,
        "id": 500,
        "category": 5
      },
      {
        "name": "سیب زمینی با پنیر",
        "price": 12900,
        "id": 501,
        "category": 5
      },
      {
        "name": "سیب ویژه ژانت",
        "price": 15900,
        "id": 502,
        "category": 5
      },
      {
        "name": "تست ژامبون",
        "price": 12900,
        "id": 503,
        "category": 5
      },
      {
        "name": "تست گودا",
        "price": 14900,
        "id": 504,
        "category": 5
      }
    ]
  },
  {
    "name": "سالاد",
    "cover": 40,
    "items": [
      {
        "name": "سالاد سزار",
        "price": 19900,
        "id": 600,
        "category": 6
      },
      {
        "name": "سالاد سبز",
        "price": 13900,
        "id": 601,
        "category": 6
      },
      {
        "name": "سالاد انارکلم",
        "price": 16900,
        "id": 602,
        "category": 6
      }
    ]
  },
  {
    "name": "بشقاب مزه",
    "cover": 37,
    "items": [
      {
        "name": "بشقاب ویژه ژانت",
        "price": 32900,
        "id": 700,
        "category": 7
      },
      {
        "name": "بشقاب یک نفره",
        "price": 28900,
        "id": 701,
        "category": 7
      },
      {
        "name": "بشقاب اکو",
        "price": 22900,
        "id": 702,
        "category": 7
      }
    ]
  },
  {
    "name": "بشقاب رژیمی",
    "cover": 40,
    "items": [
      {
        "name": "بشقاب یک نفره رژیمی",
        "price": 22900,
        "id": 800,
        "category": 8
      },
      {
        "name": "بشقاب اکو رژیمی",
        "price": 18900,
        "id": 801,
        "category": 8
      }
    ]
  },
  {
    "name": "ساندویچ",
    "cover": 39,
    "items": [
      {
        "name": "هات داگ ویژه",
        "price": 15900,
        "id": 900,
        "category": 9
      },
      {
        "name": "چیکن مایونز ژانت",
        "price": 18900,
        "id": 901,
        "category": 9
      },
      {
        "name": "ژامبون مایونز",
        "price": 14900,
        "id": 902,
        "category": 9
      },
      {
        "name": "ژامبون تنوری",
        "price": 16900,
        "id": 903,
        "category": 9
      }
    ]
  },
  {
    "name": "مینی ساندویچ",
    "cover": 41,
    "items": [
      {
        "name": "هات داگ",
        "price": 12900,
        "id": 1000,
        "category": 10
      },
      {
        "name": "چیکن مایونز",
        "price": 11900,
        "id": 1001,
        "category": 10
      },
      {
        "name": "ژامبون مایونز",
        "price": 10900,
        "id": 1002,
        "category": 10
      },
      {
        "name": "ژامبون تنوری",
        "price": 13900,
        "id": 1003,
        "category": 10
      },
      {
        "name": "ماشروم برگر مینی",
        "price": 12900,
        "id": 1004,
        "category": 10
      }
    ]
  },
  {
    "name": "همبرگر",
    "cover": 42,
    "items": [
      {
        "name": "همبرگر ویژه ژانت",
        "price": 22900,
        "id": 1100,
        "category": 11
      },
      {
        "name": "چیزبرگر",
        "price": 18900,
        "id": 1101,
        "category": 11
      },
      {
        "name": "ماشروم برگر",
        "price": 21900,
        "id": 1102,
        "category": 11
      },
      {
        "name": "وگن برگر",
        "price": 23900,
        "id": 1103,
        "category": 11
      }
    ]
  },
  {
    "name": "مینی برگر",
    "cover": 42,
    "items": [
      {
        "name": "چیزبرگر مینی",
        "price": 13900,
        "id": 1200,
        "category": 12
      },
      {
        "name": "ماشروم برگر مینی",
        "price": 14900,
        "id": 1201,
        "category": 12
      }
    ]
  },
  {
    "name": "پیتزا",
    "cover": 2,
    "items": [
      {
        "name": "پپرونی",
        "price": 19900,
        "id": 1300,
        "category": 13
      },
      {
        "name": "مخلوط",
        "price": 21900,
        "id": 1301,
        "category": 13
      },
      {
        "name": "گوشت و قارچ",
        "price": 22900,
        "id": 1302,
        "category": 13
      },
      {
        "name": "مرغ و قارچ",
        "price": 22900,
        "id": 1303,
        "category": 13
      }
    ]
  },
  {
    "name": "مینی پیتزا",
    "cover": 2,
    "items": [
      {
        "name": "گوشت و قارچ مینی",
        "price": 16900,
        "id": 1400,
        "category": 14
      },
      {
        "name": "مخلوط مینی",
        "price": 15900,
        "id": 1401,
        "category": 14
      }
    ]
  },
  {
    "name": "پاستا",
    "cover": 43,
    "items": [
      {
        "name": "فتوچینی آلفردو",
        "price": 22900,
        "id": 1500,
        "category": 15
      },
      {
        "name": "پنه آلفردو",
        "price": 21900,
        "id": 1501,
        "category": 15
      }
    ]
  }
]