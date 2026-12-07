import { nearby, type Attraction } from './nearby';

export const attractions: Attraction[] = [
  {
    "slug": "fukuyama-auto-clock-museum",
    "map": "福山自動車時計博物館 福山市北吉津町3-1-22",
    "source": "https://www.facm.net/",
    "operator": { "ja": "能宗文化財団", "zh": "能宗文化財團", "en": "Noso Cultural Foundation" },
    "ja": {
      "name": "福山自動車時計博物館",
      "address": "福山市北吉津町3-1-22",
      "about": "1989年に開館した体験型博物館です。クラシックカーと時計を中心に、蓄音機やカメラなど昭和の生活用品も展示しています。",
      "feature": "クラシックカーの計器や操作部を見たあと、時計や蓄音機の文字盤・操作部を見比べると、機械の使われ方の違いが伝わります。",
      "access": "JR福山駅北口から徒歩約12分。",
      "hours": "9:00–18:00。館の案内では年中無休。",
      "fee": "一般900円、65歳以上600円、中高生600円、3歳から小学生まで300円。割引券は公式サイトに掲載。",
      "tip": "訪問前に公式情報で臨時休館・催事・交通を確認してください。"
    },
    "zh": {
      "name": "福山汽車鐘錶博物館",
      "address": "福山市北吉津町3-1-22",
      "about": "博物館於 1989 年開館，主題是古董車與鐘錶，也展出留聲機、相機等昭和年代的生活用品。",
      "feature": "先看古董車的儀錶與操控裝置，再比較鐘錶和留聲機的錶面與操作部件，觀察機械如何服務不同的日常需求。",
      "access": "JR福山站北口步行約12分鐘。",
      "hours": "9:00–18:00；館方列全年無休。",
      "fee": "一般成人 900 日圓，65 歲以上及國高中生 600 日圓，3 歲至小學生 300 日圓。優惠券見官網。",
      "tip": "出發前請查看官方資訊，確認臨時休館、活動與交通。"
    },
    "en": {
      "name": "Fukuyama Auto & Clock Museum",
      "address": "3-1-22 Kitayoshizucho, Fukuyama",
      "about": "Opened in 1989, this interactive museum brings together classic vehicles and clocks with Shōwa-era everyday objects such as gramophones and cameras.",
      "feature": "Look at the instruments and controls in the classic cars, then compare them with the faces and controls of clocks and gramophones to see how different machines were used.",
      "access": "About 12 minutes on foot from JR Fukuyama Station north exit.",
      "hours": "9:00–18:00; the museum lists year-round opening.",
      "fee": "General adult admission is ¥900, ages 65 and over and junior/senior high-school students ¥600, and ages three through elementary school ¥300. Discount coupons are listed on the official site.",
      "tip": "Check official notices for temporary closures, events and transport before travelling."
    }
  },
  ...nearby,
];
