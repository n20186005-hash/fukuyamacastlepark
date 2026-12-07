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
      "about": "クラシックカーや時計を展示する体験型の博物館。館の案内を確認して訪問します。",
      "feature": "クラシックカーや時計を展示する体験型の博物館。館の案内を確認して訪問します。",
      "access": "JR福山駅北口から徒歩約12分。",
      "hours": "9:00–18:00。館の案内では年中無休。",
      "fee": "大人900円、中高生600円、小人300円。割引日あり。",
      "tip": "訪問前に公式情報で臨時休館・催事・交通を確認してください。"
    },
    "zh": {
      "name": "福山自動車時計博物館",
      "address": "福山市北吉津町3-1-22",
      "about": "展示古董車與鐘錶的體驗型博物館，請依館方資訊參觀。",
      "feature": "展示古董車與鐘錶的體驗型博物館，請依館方資訊參觀。",
      "access": "JR福山站北口步行約12分鐘。",
      "hours": "9:00–18:00；館方列全年無休。",
      "fee": "成人900日圓、中高中生600日圓、兒童300日圓；有優惠日。",
      "tip": "出發前請查看官方資訊，確認臨時休館、活動與交通。"
    },
    "en": {
      "name": "Fukuyama Auto & Clock Museum",
      "address": "3-1-22 Kitayoshizucho, Fukuyama",
      "about": "An interactive museum displaying classic cars and clocks; follow the museum’s visitor information.",
      "feature": "An interactive museum displaying classic cars and clocks; follow the museum’s visitor information.",
      "access": "About 12 minutes on foot from JR Fukuyama Station north exit.",
      "hours": "9:00–18:00; the museum lists year-round opening.",
      "fee": "Adults ¥900, junior/senior high students ¥600, children ¥300; special discount days apply.",
      "tip": "Check official notices for temporary closures, events and transport before travelling."
    }
  },
  ...nearby,
];
