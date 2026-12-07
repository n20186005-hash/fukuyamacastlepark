import type { Locale } from '../i18n';

type Translated = [string, string, string];
export interface VisitorCopy {
  name: string;
  address: string;
  about: string;
  feature: string;
  access: string;
  hours: string;
  fee: string;
  tip: string;
}
export interface Attraction extends Record<Locale, VisitorCopy> {
  slug: string;
  map: string;
  source: string;
  photo?: { src: string; source: string; width: number; height: number };
  operator?: Record<Locale, string>;
}

type NearbyEntry = {
  slug: string;
  source: string;
  photo: [string, number, number];
  names: Translated;
  address: Translated;
  operator: Translated;
  about: Translated;
  feature: Translated;
  access: Translated;
  hours: Translated;
  fee: Translated;
  tip: Translated;
};

const entries: NearbyEntry[] = [
  {
    slug: 'fukuyama-museum-of-art',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/fukuyama-museum/',
    photo: ['https://bunkaapi.nii.ac.jp/museums/detail/13107', 870, 579],
    names: ['ふくやま美術館', '福山美術館', 'Fukuyama Museum of Art'],
    address: ['福山市西町2-4-3', '福山市西町2-4-3', '2-4-3 Nishimachi, Fukuyama'],
    operator: ['福山市文化振興財団', '福山市文化振興財團', 'Fukuyama City Cultural Promotion Foundation'],
    about: ['福山城の西側にある美術館。1988年の開館以来、20世紀イタリアを中心とする欧州美術と、瀬戸内ゆかりの作品を紹介しています。', '美術館位於福山城西側，1988 年開館，館藏以 20 世紀義大利為主的歐洲藝術及瀨戶內相關作品為特色。', 'West of the castle, this museum opened in 1988. Its collection brings together twentieth-century European art, especially Italian work, and artists with ties to the Setouchi region.'],
    feature: ['正面広場の赤い「愛のアーチ」を目印に入館。所蔵品展と企画展で展示内容が異なるので、先に興味のある展示を選びましょう。', '以門前廣場的紅色「愛之拱門」為起點。館藏展與企劃展各有主題，入館前可先選想看的展覽。', 'Start at the red Love Arch in the forecourt. Inside, pick between the collection display and the temporary exhibition based on what is on that day.'],
    access: ['JR福山駅北口から西へ約400m。', '從 JR 福山站北口往西約 400 公尺。', 'Walk about 400 metres west from JR Fukuyama Station’s north exit.'],
    hours: ['9:30–17:00。月曜休館（祝休日の場合は翌平日）、年末年始休館。', '9:30–17:00。週一休館（遇國定假日順延至下一個平日），年末年初休館。', '9:30–17:00. Closed Mondays (the next working day if Monday is a holiday) and over New Year.'],
    fee: ['所蔵品展は一般310円、高校生以下無料。特別展は別料金。', '館藏展一般票 310 日圓，高中生及以下免費。特展另計。', 'Collection exhibitions cost ¥310 for general admission and are free for high-school students and younger visitors. Special exhibitions are priced separately.'],
    tip: ['屋外ではアーチの正面から建物も入れて撮影。展示室ごとの撮影案内は入口で確認しましょう。', '戶外可從拱門正面把館舍一併入鏡。進入各展室時，先看門口的攝影規定。', 'Frame the arch and museum together from the forecourt. Check the signs at each gallery entrance for photography rules.'],
  },
  {
    slug: 'kusado-sengen-museum',
    source: 'https://www.pref.hiroshima.lg.jp/site/rekishih/guidance.html',
    photo: ['https://www.pref.hiroshima.lg.jp/site/rekishih/cover-e.html', 650, 487],
    names: ['広島県立歴史博物館（ふくやま草戸千軒ミュージアム）', '廣島縣立歷史博物館（福山草戶千軒博物館）', 'Hiroshima Prefectural Museum of History'],
    address: ['福山市西町2-4-1', '福山市西町2-4-1', '2-4-1 Nishimachi, Fukuyama'],
    operator: ['広島県教育委員会', '廣島縣教育委員會', 'Hiroshima Prefectural Board of Education'],
    about: ['芦田川の河床から発掘された中世の町、草戸千軒を紹介する資料館。城の時代より前の瀬戸内の暮らしに触れられます。', '博物館介紹從蘆田川河床發掘的中世紀聚落草戶千軒，呈現福山城建成以前的瀨戶內生活。', 'The museum tells the story of Kusado Sengen, a medieval settlement excavated from the bed of the Ashida River, and shows how people lived in this part of the Inland Sea before the castle era.'],
    feature: ['復元された町並みで家屋と船着き場の位置関係を見てから、出土品の展示へ。器や道具を一つ選び、何に使われたか解説を読みましょう。', '先在重建街景看房屋與船埠的相對位置，再到出土文物區挑一件器皿或工具，讀讀當時的用途。', 'First trace the relationship between houses and the landing in the reconstructed town. Then choose a pot or tool in the excavated collection and read how it was used.'],
    access: ['JR福山駅北口から徒歩約5分。美術館の近くです。', '從 JR 福山站北口步行約 5 分鐘，位於福山美術館附近。', 'About five minutes on foot from JR Fukuyama Station’s north exit, near the art museum.'],
    hours: ['9:00–17:00、入館16:30まで。月曜（祝休日の場合は翌平日）、12月28日～1月4日休館。', '9:00–17:00，16:30 停止入館。週一（遇國定假日順延至下一個平日）及 12 月 28 日至 1 月 4 日休館。', '9:00–17:00, last entry 16:30. Closed Mondays (the next working day if a holiday) and December 28–January 4.'],
    fee: ['常設展は一般320円、大学生230円。65歳以上と高校生以下は無料。企画展は別料金。', '常設展一般票 320 日圓、大學生 230 日圓；65 歲以上及高中生以下免費。企劃展另計。', 'Permanent exhibition: ¥320 general admission and ¥230 for university students. Free for ages 65 and up and for high-school students and younger. Temporary exhibitions are priced separately.'],
    tip: ['復元展示をじっくり見るなら、美術館とのはしごは閉館時刻から逆算。撮影は展示室の案内に従ってください。', '若打算細看復原街景再逛美術館，可從閉館時間倒推行程。攝影請依各展室指示。', 'If you want time for the reconstructed town and the nearby art museum, plan backwards from closing time. Follow gallery photography signs.'],
  },
  {
    slug: 'myooin-temple',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/288940.html',
    photo: ['https://www.toretabi.jp/travel_info/tabite2212.html', 1200, 900],
    names: ['明王院', '明王院', 'Myooin Temple'],
    address: ['福山市草戸町1473', '福山市草戶町1473', '1473 Kusadocho, Fukuyama'],
    operator: ['明王院', '明王院寺方', 'Myooin Temple'],
    about: ['芦田川を見下ろす愛宕山の中腹に立つ古刹。中世に栄えた草戸千軒と関わりが深く、本堂と五重塔はともに国宝です。', '古寺坐落在俯瞰蘆田川的愛宕山山腰，與中世紀草戶千軒聚落關係深厚，本堂和五重塔均為日本國寶。', 'The temple sits on the slope of Mount Atago above the Ashida River. It has close links to medieval Kusado Sengen, and both its main hall and five-story pagoda are National Treasures.'],
    feature: ['本堂は和様を基調に細部に唐様を取り入れています。軒下の組物を見てから、1348年建立の五重塔の重なる軒を見上げましょう。', '本堂以和樣為主，局部融入唐樣。先看屋簷下的斗栱，再仰望 1348 年建成的五重塔層層飛簷。', 'The main hall combines a Japanese architectural framework with Chinese-influenced details. Look at the brackets under the eaves, then compare the stacked rooflines of the pagoda, completed in 1348.'],
    access: ['JR福山駅からタクシーで約10分。南口から鞆鉄バス鞆線なら「草戸大橋」下車、徒歩約10分。', '從 JR 福山站搭計程車約 10 分鐘。也可從南口搭鞆鐵巴士鞆線到「草戶大橋」，再步行約 10 分鐘。', 'About 10 minutes by taxi from JR Fukuyama Station. By Tomotetsu bus from the south exit, get off at Kusado Ohashi and walk about 10 minutes.'],
    hours: ['9:00–16:00。', '9:00–16:00。', '9:00–16:00.'],
    fee: ['境内無料。', '寺院境內免費。', 'The temple grounds are free to visit.'],
    tip: ['境内の開けた位置から五重塔の全景を撮影。草戸稲荷と組み合わせるなら、境内間の移動は公道を通りましょう。', '在境內開闊處拍攝五重塔全景。接著前往草戶稻荷神社時，走公共道路銜接。', 'Use the open part of the grounds to frame the whole pagoda. If continuing to Kusado Inari Shrine, follow the public road between the sites.'],
  },
  {
    slug: 'kusado-inari-shrine',
    source: 'https://www.fukuyama-kanko.com/travel/tourist/detail.php?id=40',
    photo: ['https://commons.wikimedia.org/wiki/File:Kusado_Inari-jinja_001.jpg', 1280, 853],
    names: ['草戸稲荷神社', '草戶稻荷神社', 'Kusado Inari Shrine'],
    address: ['福山市草戸町1467', '福山市草戶町1467', '1467 Kusadocho, Fukuyama'],
    operator: ['草戸稲荷神社', '草戶稻荷神社社方', 'Kusado Inari Shrine'],
    about: ['芦田川沿いの斜面を背にした稲荷神社。川側から見える朱色の社殿は、隣接する明王院の木造建築と対照的です。', '稻荷神社背靠蘆田川旁的山坡，從河邊可見朱紅社殿，與附近明王院的木造建築各有特色。', 'This Inari shrine backs onto a wooded slope beside the Ashida River. Its vermilion buildings stand out from the riverside and make a natural companion visit to nearby Myooin.'],
    feature: ['参道を進みながら鳥居の並びと、斜面に沿って高さが変わる社殿を見比べましょう。', '沿參道走近時，留意鳥居的排列，再比較社殿如何隨坡地逐層升高。', 'Follow the sequence of torii gates on the approach and notice how the shrine buildings rise with the hillside.'],
    access: ['JR福山駅南口から鞆鉄バス鞆線で「草戸大橋」下車、徒歩約15分。', '從 JR 福山站南口搭鞆鐵巴士鞆線到「草戶大橋」，再步行約 15 分鐘。', 'From JR Fukuyama Station’s south exit, take the Tomotetsu Tomo Line to Kusado Ohashi and walk about 15 minutes.'],
    hours: ['8:00–16:00。', '8:00–16:00。', '8:00–16:00.'],
    fee: ['参拝無料。', '參拜免費。', 'Free to visit.'],
    tip: ['鳥居を重ねて撮るなら参道の脇から。階段や参拝の列をふさがない場所を選びましょう。', '想拍鳥居層疊的畫面，可從參道側邊取景，讓開階梯和參拜動線。', 'Stand to the side of the approach to align the torii in a photograph, keeping the steps and worshippers’ route clear.'],
  },
  {
    slug: 'fukuyama-rose-park',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/289410.html',
    photo: ['https://hiroshima.keizai.biz/photoflash/2643/', 1000, 564],
    names: ['ばら公園', '福山玫瑰公園', 'Fukuyama Rose Park'],
    address: ['福山市花園町1-5', '福山市花園町1-5', '1-5 Hanazonocho, Fukuyama'],
    operator: ['福山市公園緑地課', '福山市公園綠地課', 'Fukuyama City Parks and Green Spaces Division'],
    about: ['戦後の1956年、住民が約1,000本のばらを植えたことから始まった公園。2024年の改修後は約670種、7,000本が植えられています。', '1956 年，居民種下約 1,000 株玫瑰，開啟了這座公園的歷史。2024 年整修後，園內約有 670 種、7,000 株玫瑰。', 'The garden grew from a postwar effort in 1956, when residents planted around 1,000 roses. Following the 2024 renovation, it has about 7,000 plants representing 670 varieties.'],
    feature: ['花壇を色ごとに眺めたあと、名札を見て花弁の形や咲き方を比べます。例年5月の福山ばら祭では、ここが主会場の一つになります。', '先沿花壇欣賞不同花色，再看名牌，比較花瓣和開花形態。每年 5 月舉行的福山玫瑰祭以此為主要會場之一。', 'Start with the blocks of colour, then read the variety labels and compare petal shapes. The garden is a main venue for Fukuyama’s annual May rose festival.'],
    access: ['JR福山駅北口から循環バス「まわローズ」青ルートで「ばら公園前」下車。', '從 JR 福山站北口搭「まわローズ」循環巴士藍線，在「玫瑰公園前」下車。', 'Take the blue Mawarose loop bus from JR Fukuyama Station’s north exit and get off at Bara Koen-mae.'],
    hours: ['常時公開。', '全天開放。', 'Open at all hours.'],
    fee: ['入園無料。駐車は最初の1時間まで無料。', '免費入園；停車首小時免費。', 'Free entry. The first hour of parking is free.'],
    tip: ['花のアップは花壇の外から、全景は通路の交差点から。多目的トイレにはおむつ交換台があります。', '在花壇外拍特寫，從步道交會處拍全景。公園的無障礙廁所設有尿布更換台。', 'Take close-ups from outside the beds and wide views from a path junction. The accessible toilet has a changing table.'],
  },
  {
    slug: 'tomonoura-joyato',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/289568.html',
    photo: ['https://www.japan-guide.com/ad/tomonoura-by-the-sea/', 1100, 733],
    names: ['鞆の浦 常夜燈', '鞆之浦常夜燈', 'Tomonoura Joyato Lantern'],
    address: ['福山市鞆町鞆（いろは丸展示館隣）', '福山市鞆町鞆（伊呂波丸展示館旁）', 'Tomo, Tomocho, Fukuyama, beside the Iroha Maru Exhibition Hall'],
    operator: ['福山市観光戦略課（案内窓口）', '福山市觀光戰略課（諮詢窗口）', 'Fukuyama City Tourism Strategy Division (visitor enquiries)'],
    about: ['鞆港の西側に据えられた1859年の石灯台。船を導いた灯は、水中の基礎から頂部まで12.1メートルあります。', '石燈塔於 1859 年建於鞆港西側，曾為往來船隻導航。從水下基座到頂端高 12.1 公尺。', 'This stone lantern was built on the western side of Tomo Harbour in 1859 to guide boats. It measures 12.1 metres from its underwater foundation to the top.'],
    feature: ['灯台のそばにある雁木は、水位が変わっても船と岸を行き来できる石段です。港を回り込み、灯台と石段を同じ視野に入れてみましょう。', '燈塔旁的雁木是碼頭石階，潮位變化時仍可供上下船。沿港繞行，找一處能同時看見燈塔和石階的位置。', 'The stepped landing beside the lantern let people move between boats and shore as the tide changed. Walk around the harbour until both structures are visible together.'],
    access: ['JR福山駅南口から鞆鉄バス鞆線で「鞆港」下車、徒歩約10分。', '從 JR 福山站南口搭鞆鐵巴士鞆線到「鞆港」，再步行約 10 分鐘。', 'Take the Tomotetsu Tomo Line from JR Fukuyama Station’s south exit to Tomoko, then walk about 10 minutes.'],
    hours: ['屋外から常時見学できます。', '全天可從戶外觀賞。', 'Visible from the waterfront at all hours.'],
    fee: ['見学無料。', '免費參觀。', 'Free to see.'],
    tip: ['夕方は岸壁の安全な位置から港を背景に撮影。濡れた石段には下りず、帰りのバス時刻を先に確認しましょう。', '傍晚可在岸上安全處以港灣為背景拍照。避開濕滑石階，並先查好回程巴士時間。', 'At dusk, frame the harbour from a safe spot on the quay. Stay off wet steps and check your return bus before lingering.'],
  },
  {
    slug: 'fukuzenji-taichoro',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/288949.html',
    photo: ['https://travel.navitime.com/ja/area/jp/spot/02301-1300280/', 1280, 853],
    names: ['福禅寺 対潮楼', '福禪寺對潮樓', 'Fukuzenji Temple and Taichoro'],
    address: ['福山市鞆町鞆2', '福山市鞆町鞆2', '2 Tomo, Tomocho, Fukuyama'],
    operator: ['福禅寺', '福禪寺寺方', 'Fukuzenji Temple'],
    about: ['福禅寺本堂の隣に建つ江戸時代の客殿。朝鮮通信使を迎えた場所で、1711年にここからの海景が「日東第一形勝」と称えられました。', '對潮樓是福禪寺本堂旁的江戶時代客殿，曾接待朝鮮通信使。1711 年，使節以「日東第一形勝」讚美眼前海景。', 'This Edo-period guest hall next to Fukuzenji’s main hall received Joseon diplomatic missions. In 1711, a visiting envoy praised the sea view with the phrase Nitto Daiichi Keisho.'],
    feature: ['畳の座敷から木の柱越しに弁天島と仙酔島を眺めます。柱を額縁に見立て、座る位置によって島の見え方が変わるのを楽しみましょう。', '坐在榻榻米上，透過木柱望向弁天島與仙醉島。把柱間當作畫框，換個位置，看兩座島如何重新排列。', 'From the tatami room, look between the wooden columns towards Bentenjima and Sensuijima. Shift your position to see how the columns frame the islands differently.'],
    access: ['JR福山駅南口から鞆鉄バス鞆線で「鞆港」下車、徒歩約5分。', '從 JR 福山站南口搭鞆鐵巴士鞆線到「鞆港」，再步行約 5 分鐘。', 'From JR Fukuyama Station’s south exit, take the Tomotetsu Tomo Line to Tomoko and walk about five minutes.'],
    hours: ['平日9:00–17:00、土日祝8:00–17:00。不定休。', '平日 9:00–17:00，週末及國定假日 8:00–17:00；不定期休館。', 'Weekdays 9:00–17:00, weekends and public holidays 8:00–17:00. Irregular closures.'],
    fee: ['大人300円、中高生150円、小学生100円。', '成人 300 日圓，國高中生 150 日圓，小學生 100 日圓。', 'Adults ¥300, junior and senior high-school students ¥150, elementary students ¥100.'],
    tip: ['座敷で撮るときは柱と水平線をそろえ、他の見学者の視界をふさがないようにしましょう。', '若館方允許攝影，可把木柱和水平線一同納入構圖，留意別擋住其他遊客。', 'Where photography is permitted, use the columns to frame the horizon and leave the view clear for others.'],
  },
  {
    slug: 'abuto-kannon',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/288942.html',
    photo: ['https://onomichijp.com/attraction/abuto_kannon_temple.html', 800, 455],
    names: ['阿伏兎観音（磐台寺）', '阿伏兔觀音（磐台寺）', 'Abuto Kannon at Bandai-ji Temple'],
    address: ['福山市沼隈町能登原阿伏兎1427-1', '福山市沼隈町能登原阿伏兔1427-1', '1427-1 Abuto, Notohara, Numakumacho, Fukuyama'],
    operator: ['磐台寺', '磐台寺寺方', 'Bandai-ji Temple'],
    about: ['沼隈半島の先端、阿伏兎岬の岩場に立つ観音堂。毛利輝元が16世紀後半に創建した建物で、航海安全や安産の祈願所です。', '觀音堂立於沼隈半島末端的阿伏兔岬岩壁上，由毛利輝元於 16 世紀後期創建，長久以來供人祈求航海平安與順產。', 'The Kannon hall stands on the rock of Cape Abuto at the tip of the Numakuma Peninsula. Founded by Mōri Terumoto in the late sixteenth century, it is a place to pray for safe voyages and childbirth.'],
    feature: ['参道から、朱塗りの柱が岩の上に立つ様子を見上げます。国の重要文化財の観音堂と瀬戸内の海を一度に見渡せるのがこの岬の魅力です。', '沿參道仰望立在岩壁上的朱紅柱架，可同時欣賞列為日本重要文化財的觀音堂與瀨戶內海。', 'Look up from the approach to see how the red columns sit on the cliff. The hall, a nationally designated Important Cultural Property, shares the view with the Inland Sea.'],
    access: ['JR福山駅南口から鞆鉄バス新川線、または松永駅南口から沼南線で「阿伏兎観音入口」下車、徒歩約15分。', '從 JR 福山站南口搭鞆鐵巴士新川線，或從松永站南口搭沼南線，在「阿伏兔觀音入口」下車後步行約 15 分鐘。', 'Take the Shinkawa Line from Fukuyama Station’s south exit or the Shonan Line from Matsunaga Station’s south exit. Get off at Abuto Kannon Iriguchi and walk about 15 minutes.'],
    hours: ['9:00–16:00。休みは寺院の案内を確認。', '9:00–16:00，休寺日請看寺方公告。', '9:00–16:00. Check with the temple for closures.'],
    fee: ['中学生以上300円、小学生100円、未就学児無料。', '國中生以上 300 日圓，小學生 100 日圓，學齡前兒童免費。', '¥300 from junior high-school age, ¥100 for elementary students and free for preschool children.'],
    tip: ['岩と堂を一緒に撮るなら下の参道から。階段では足元を見て、風の強い日は岬の縁に近づかずに見学しましょう。', '想同時拍下岩壁和觀音堂，可從下方參道取景。走階梯時留意腳下，強風時與崖邊保持距離。', 'Photograph the cliff and hall together from the lower approach. Watch your footing on the steps and give the edge a wide berth on windy days.'],
  },
];

function localize<T>(values: [T, T, T]): Record<Locale, T> {
  return { ja: values[0], zh: values[1], en: values[2] };
}

export const nearby: Attraction[] = entries.map(entry => {
  const copy = (index: 0 | 1 | 2): VisitorCopy => ({
    name: entry.names[index],
    address: entry.address[index],
    about: entry.about[index],
    feature: entry.feature[index],
    access: entry.access[index],
    hours: entry.hours[index],
    fee: entry.fee[index],
    tip: entry.tip[index],
  });
  const [source, width, height] = entry.photo;
  return {
    slug: entry.slug,
    source: entry.source,
    map: `${entry.names[0]} ${entry.address[0]}`,
    photo: { src: `/images/nearby/${entry.slug}.webp`, source, width, height },
    operator: localize(entry.operator),
    ja: copy(0),
    zh: copy(1),
    en: copy(2),
  };
});
