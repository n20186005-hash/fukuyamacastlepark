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
  links?: { url: string; label: Record<Locale, string> }[];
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
  links?: { url: string; label: Translated }[];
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
  {
    slug: 'tomonoura-history-folklore-museum',
    source: 'https://tomo-rekimin.org/site/access/',
    photo: ['https://www.shiomachi-hotel.com/english/sightseeing/spot/post-4.html', 1120, 747],
    names: ['鞆の浦歴史民俗資料館', '鞆之浦歷史民俗資料館', 'Tomonoura Museum of History and Folklore'],
    address: ['福山市鞆町後地7536-1', '福山市鞆町後地7536-1', '7536-1 Ushiroji, Tomocho, Fukuyama'],
    operator: ['福山市', '福山市', 'Fukuyama City'],
    about: ['鞆城跡の高台にある市立資料館です。港が潮待ちの拠点だった時代の暮らしを、鯛網漁、鍛冶、保命酒の展示からたどれます。', '這座市立資料館位於鞆城遺址的高地。透過鯛魚網捕、鍛冶及保命酒展品，可了解昔日船隻在港內候潮時的生活。', 'This city museum occupies the hilltop site of former Tomo Castle. Displays on sea-bream net fishing, blacksmithing and hōmeishu liqueur trace the life of a harbour where boats waited for the tide.'],
    feature: ['保命酒の店先の復元と鯛網の模型を見てから外へ。高台の眺めと、常夜燈のそばで見た水際の高さを比べると、港の地形が分かります。', '先看保命酒店面復原與捕鯛模型，再到戶外比較高地視野和常夜燈旁的水面高度，理解港口地形。', 'Look for the reconstructed hōmeishu storefront and model of the sea-bream fishery. Outside, compare the elevated view with the water-level perspective beside the Joyato lantern.'],
    access: ['JR福山駅から鞆鉄バスで「鞆の浦」下車、坂を上って徒歩約5分。', '從 JR 福山站搭鞆鐵巴士到「鞆之浦」，沿坡道步行約 5 分鐘。', 'Take the Tomotetsu bus from JR Fukuyama Station to Tomonoura, then walk uphill for about five minutes.'],
    hours: ['9:00–17:00（最終入館16:30）。月曜休館（祝日の場合は翌日）、12月28日～1月3日休館。', '9:00–17:00，16:30 停止入館。週一休館，遇國定假日順延一天；12 月 28 日至 1 月 3 日休館。', '9:00–17:00, last entry 16:30. Closed Mondays, or the next day if Monday is a public holiday, and December 28–January 3.'],
    fee: ['一般150円、高校生以下無料。', '一般票 150 日圓，高中生以下免費。', '¥150 general admission. Free for high-school students and younger visitors.'],
    tip: ['入口前で建物と城跡の石標を一緒に撮れます。船の時間が決まっている日は高台から渡船場へ下りる時間も見込んでください。', '館前可把建築與城跡石碑一同入鏡。若安排搭船，請預留從高地走到渡船碼頭的時間。', 'Frame the building and the castle-site marker together at the entrance. If you are catching a ferry, allow time to walk down to the pier.'],
  },
  {
    slug: 'sensuijima-island',
    source: 'https://www.city.fukuyama.hiroshima.jp/soshiki/kanko/232824.html',
    photo: ['https://okayamastyle.com/sensuijima/', 1000, 698],
    names: ['仙酔島', '仙醉島', 'Sensuijima Island'],
    address: ['福山市鞆町 仙酔島', '福山市鞆町仙醉島', 'Sensuijima, Tomocho, Fukuyama'],
    operator: ['環境省広島事務所（国立公園の問い合わせ）・福山市（市営渡船）', '環境省廣島事務所（國立公園諮詢）、福山市（市營渡船）', 'Ministry of the Environment’s Hiroshima Office (national park enquiries) and Fukuyama City (municipal ferry)'],
    about: ['鞆の浦の沖に浮かぶ瀬戸内海国立公園の島です。福山市営渡船で海峡を渡ると、港町の石畳から岩の海岸と砂浜に景色が変わります。', '仙醉島位於鞆之浦外海，屬於瀨戶內海國立公園。搭市營渡船穿過水道，港町石板路轉為岩岸與沙灘。', 'Sensuijima lies off Tomonoura in Setonaikai National Park. Cross the channel aboard the municipal ferry to trade the harbour’s paved lanes for rocky shore and sandy beach.'],
    feature: ['五色岩へ続く海岸遊歩道は2026年2月に再開しました。桟橋で帰りの便を確認してから公開区間を往復し、岩肌の色の違いを観察しましょう。', '通往五色岩的海岸步道於 2026 年 2 月重新開放。先在碼頭確認回程船班，再沿開放路段往返，觀察岩層的色澤變化。', 'The coastal path leading to the Five-Coloured Rocks reopened in February 2026. Check your return sailing at the pier, then walk the open stretch out and back, looking at the bands of colour in the rock.'],
    access: ['JR福山駅から鞆鉄バスで鞆の浦へ。鞆町の福山市営渡船場から仙酔島桟橋まで約5分。', '從 JR 福山站搭鞆鐵巴士至鞆之浦，再從鞆町的福山市營渡船碼頭搭船約 5 分鐘抵達仙醉島。', 'Take a Tomotetsu bus from JR Fukuyama Station to Tomonoura. The crossing from the Fukuyama municipal ferry pier takes about five minutes.'],
    hours: ['島への往復は市営渡船の運航時刻に合わせます。', '往返請依市營渡船時刻安排。', 'Plan your visit around the municipal ferry timetable.'],
    fee: ['市営渡船は大人240円、こども120円。', '市營渡船成人 240 日圓、兒童 120 日圓。', 'Municipal ferry fare: ¥240 for adults, ¥120 for children.'],
    tip: ['小浦から田ノ浦への海岸遊歩道は通行止めです。浜の陸側から弧を描く砂浜と島影を撮り、立入禁止箇所の手前で折り返しましょう。', '小浦至田之浦的海岸步道仍封閉。可從沙灘靠陸側拍攝弧形海岸與島影，遇到封閉標示就折返。', 'The coastal path between Koura and Tanoura remains closed. Photograph the curve of the beach from the landward side and turn back at closure signs.'],
    links: [{ url: 'https://www.city.fukuyama.hiroshima.jp/soshiki/kanko/91534.html', label: ['市営渡船の時刻表と運賃', '市營渡船時刻與票價', 'Municipal ferry timetable and fare'] }],
  },
  {
    slug: 'shinshoji-zen-museum',
    source: 'https://szmg.jp/topics/article/965',
    photo: ['https://oniwa.garden/shinshoji-temple-kotei-%E7%A5%9E%E5%8B%9D%E5%AF%BA-%E6%B4%B8%E5%BA%AD/', 860, 645],
    names: ['神勝寺 禅と庭のミュージアム', '神勝寺禪與庭園博物館', 'Shinshoji Zen Museum and Gardens'],
    address: ['福山市沼隈町上山南91', '福山市沼隈町上山南91', '91 Kamisanna, Numakumacho, Fukuyama'],
    operator: ['神勝寺（寺務所）', '神勝寺（寺務所）', 'Shinshoji Temple office'],
    about: ['沼隈の谷に広がる神勝寺では、寺院建築と庭園を歩きながら禅文化に触れられます。荘厳堂では禅画、アートパビリオン「洸庭」では現代美術を鑑賞できます。', '神勝寺位於沼隈山谷，可沿庭園步道看寺院建築、了解禪文化。莊嚴堂展出禪畫，「洸庭」則是現代藝術展館。', 'Set in a Numakuma valley, Shinshoji brings together temple buildings, gardens and Zen art. See Zen paintings in the Sōgondō and contemporary art in the Kōtei pavilion.'],
    feature: ['先に洸庭の鑑賞回を確認し、待ち時間は庭園へ。橋の先に浮かぶ船のような屋根と、伝統的な堂宇の軒を見比べましょう。', '先查看洸庭的觀賞場次，再利用等待時間逛庭園。比較橋那頭船形展館的屋頂和傳統寺院的屋簷。', 'Check the Kōtei session times first and spend any wait in the gardens. Compare the pavilion’s boat-like roof across the bridge with the eaves of the temple halls.'],
    access: ['JR福山駅6番のりばから鞆鉄バスで「天神山」下車、徒歩約15分。土日祝の直行便は公式アクセス案内を確認。', '從 JR 福山站第 6 乘車處搭鞆鐵巴士，在「天神山」下車後步行約 15 分鐘。週末及假日直達班次見官方交通資訊。', 'Take a Tomotetsu bus from stop 6 at JR Fukuyama Station to Tenjinyama, then walk about 15 minutes. Check the official access page for weekend and holiday direct buses.'],
    hours: ['2026年12月31日まで9:00–17:00（最終受付16:30）。2027年1月1日から休業。', '2026 年 12 月 31 日前 9:00–17:00，16:30 停止售票；2027 年 1 月 1 日起暫停營業。', 'Through December 31, 2026: 9:00–17:00, last admission 16:30. Closed from January 1, 2027.'],
    fee: ['大人1,800円、大学生・高校生1,000円、中学生・小学生500円。', '成人 1,800 日圓，大學生與高中生 1,000 日圓，國中生與小學生 500 日圓。', 'Adults ¥1,800, university and high-school students ¥1,000, elementary and junior high-school students ¥500.'],
    tip: ['洸庭の外観は庭園の通路側から橋と一緒に撮影。飲食施設は営業していないため、食事は福山駅周辺で済ませておくと動きやすくなります。', '可在庭園步道上把洸庭外觀與橋一併入鏡。園內餐飲設施暫停營業，可先在福山站周邊用餐。', 'Frame the Kōtei exterior and its bridge from the garden path. With on-site dining suspended, eat near Fukuyama Station before heading out.'],
    links: [{ url: 'https://szmg.jp/access/', label: ['公式アクセス案内', '官方交通資訊', 'Official transport details'] }],
  },
  {
    slug: 'kannabe-honjin',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/288935.html',
    photo: ['https://dive-hiroshima.com/en/explore/1624/', 1024, 683],
    names: ['神辺本陣', '神邊本陣', 'Kannabe Honjin'],
    address: ['福山市神辺町川北528', '福山市神邊町川北528', '528 Kawakita, Kannabecho, Fukuyama'],
    operator: ['一般財団法人 菅波教育文化振興財団', '一般財團法人菅波教育文化振興財團', 'Suganami Educational and Cultural Promotion Foundation'],
    about: ['西国街道の神辺宿に残る西本陣。江戸時代に大名が休泊した建物で、御成門、本陣座敷、番所をまとまって見ることができます。', '這座西本陣保存在西國街道的神邊宿，江戶時代供大名歇息。御成門、本陣座敷與番所至今仍可一同欣賞。', 'This former western honjin survives in Kannabe, a post town on the Saigoku Highway. The gate, reception rooms and guardhouse show how the compound accommodated travelling feudal lords.'],
    feature: ['黒い塀沿いに歩き、街道に面した門と番所の位置を確認。予約見学では黒田家の家紋瓦と、宿泊者を示した関札にも注目しましょう。', '沿黑牆找面向街道的正門與番所。預約入內時，可留意黑田家的家紋瓦和標示住宿者身分的關札。', 'Follow the dark wall and locate the gate and guardhouse from the street. On a booked visit, look for the Kuroda family crest on roof tiles and the name boards used for guests.'],
    access: ['JR福塩線の神辺駅から徒歩約10分。', '從 JR 福鹽線神邊站步行約 10 分鐘。', 'About ten minutes on foot from Kannabe Station on the JR Fukuen Line.'],
    hours: ['土・日曜10:00–12:00。1週間前までに要予約。雨天、お盆、年末年始は非公開。', '週六、日 10:00–12:00，須提前一週預約。雨天、盂蘭盆節及年末年初暫停開放。', 'Saturday and Sunday, 10:00–12:00. Book at least one week ahead. Closed in rain, during Obon and over New Year.'],
    fee: ['無料。', '免費。', 'Free.'],
    tip: ['通行の邪魔にならない場所から黒塀と門を一枚に。吉備津神社と組み合わせる日は、本陣の予約時間を先に決めてから福塩線の便を選びましょう。', '在不妨礙通行的位置，把黑牆與正門一起入鏡。若同一天參觀吉備津神社，先確定本陣預約時段，再選福鹽線班次。', 'Frame the dark wall and gate from a spot that leaves the road clear. If visiting Kibitsu Shrine the same day, book the honjin first and plan trains around that appointment.'],
    links: [{ url: 'https://www.suganami-zaidan.org/', label: ['見学予約の案内', '參觀預約資訊', 'Tour booking information'] }],
  },
  {
    slug: 'bingo-kibitsu-shrine',
    source: 'https://www.fukuyama-kanko.com/travel/tourist/detail.php?id=44',
    photo: ['https://ameblo.jp/arakokitabi/entry-12806774321.html', 1120, 840],
    names: ['備後一宮 吉備津神社', '備後一宮吉備津神社', 'Bingo Ichinomiya Kibitsu Shrine'],
    address: ['福山市新市町宮内400', '福山市新市町宮內400', '400 Miyauchi, Shinichicho, Fukuyama'],
    operator: ['備後一宮 吉備津神社', '備後一宮吉備津神社社方', 'Bingo Ichinomiya Kibitsu Shrine'],
    about: ['新市の宮内に鎮座する備後国の一宮。806年の創建と伝わり、本殿と木造狛犬は国の重要文化財です。', '神社坐落於新市宮內，是備後國一宮。相傳創建於 806 年，本殿及木造狛犬列為日本重要文化財。', 'In Shinichi’s Miyauchi district, this shrine holds the historic rank of ichinomiya for Bingo Province. Its founding is traditionally dated to 806. The main sanctuary and wooden guardian dogs are Important Cultural Properties.'],
    feature: ['参道を上がって朱色の社殿へ。本殿の屋根の曲線と、軒下で朱と白が切り替わる柱まわりを見ていきましょう。', '沿參道走向朱紅社殿，留意本殿屋頂的曲線以及簷下朱紅與白色交替的柱間。', 'Follow the approach uphill to the vermilion shrine buildings. Look for the sweeping roofline of the main sanctuary and the change from red to white under its eaves.'],
    access: ['JR福塩線の新市駅から徒歩約20分。中国バス金丸行きの「一の宮」停留所も利用できます。', '從 JR 福鹽線新市站步行約 20 分鐘，也可搭往金丸的中國巴士到「一之宮」站。', 'Walk about 20 minutes from Shinichi Station on the JR Fukuen Line, or take a Chugoku bus towards Kanemaru to Ichinomiya.'],
    hours: ['境内は常時公開。社務所8:30–17:00。', '境內全天開放；社務所 8:30–17:00。', 'Grounds open at all hours. Shrine office 8:30–17:00.'],
    fee: ['参拝無料。', '參拜免費。', 'Free to visit.'],
    tip: ['参道の端から社殿の屋根と木立を一緒に撮影。社名が同じ岡山の神社もあるので、地図では「福山市新市町宮内」を確認してください。', '站在參道側邊，把社殿屋頂與林木一同入鏡。岡山有同名神社，導航時請確認地址為福山市新市町宮內。', 'From the side of the approach, frame the shrine roof against the trees. A shrine in Okayama shares the name, so check that your map destination says Miyauchi, Shinichi, Fukuyama.'],
    links: [{ url: 'https://bingokibitujinja.com/', label: ['神社公式サイト', '神社官方網站', 'Official shrine website'] }],
  },
  {
    slug: 'ota-family-residence',
    source: 'https://www.fukuyama-kanko.com/travel/tourist/detail.php?id=24',
    photo: ['https://travel.navitime.com/ja/area/jp/guide/NTJhij3002/', 640, 480],
    names: ['太田家住宅', '太田家住宅', 'Ota Family Residence'],
    address: ['福山市鞆町鞆842', '福山市鞆町鞆842', '842 Tomo, Tomocho, Fukuyama'],
    operator: ['太田家住宅（見学窓口 084-982-3553）', '太田家住宅（參觀聯絡 084-982-3553）', 'Ota Family Residence visitor office (084-982-3553)'],
    about: ['保命酒を造った中村家の商家を、明治期に廻船業の太田家が引き継ぎました。主屋と醸造蔵などが残り、港町の商いと暮らしを同じ敷地でたどれます。', '原為釀造保命酒的中村家商宅，明治時期由經營海運的太田家接手。主屋與酒藏仍在，可在同一處看到港町商業與家庭生活的空間。', 'The Nakamura family brewed hōmeishu here before the shipping merchants of the Ota family took over in the Meiji era. The main house and brewery storehouses show how domestic life and business shared a harbour property.'],
    feature: ['通りから主屋の格子と屋根の連なりを見てから、公開順路で蔵へ。通りに開いた店と、奥に控える醸造の空間を見比べましょう。', '先從街上看主屋格柵與連續屋頂，再沿開放動線走向酒藏，比較臨街店面與深處的釀造空間。', 'Study the street-facing lattice and roofline before following the public route towards the storehouses. Compare the shopfront with the brewing spaces set deeper inside.'],
    access: ['JR福山駅南口から鞆鉄バスで「鞆港」下車、徒歩約5分。', '從 JR 福山站南口搭鞆鐵巴士至「鞆港」，步行約 5 分鐘。', 'From JR Fukuyama Station’s south exit, take a Tomotetsu bus to Tomoko and walk about five minutes.'],
    hours: ['10:00–17:00（最終入館16:30）。火曜・年末年始休館。', '10:00–17:00，16:30 停止入館。週二及年末年初休館。', '10:00–17:00, last entry 16:30. Closed Tuesdays and over New Year.'],
    fee: ['中学生以上500円、小学生200円。', '國中生以上 500 日圓，小學生 200 日圓。', '¥500 from junior high-school age, ¥200 for elementary pupils.'],
    tip: ['外観を斜めから撮ると格子と瓦の連なりを一枚に収められます。開館中に住宅を先に見学し、そのあと常夜燈へ向かうと時間を調整しやすくなります。', '從斜側可把格柵與瓦頂一同入鏡。先趁開館參觀住宅，再走去常夜燈，行程較好掌握。', 'An oblique view fits both the lattice and roof tiles in one frame. Visit the house within opening hours, then leave the outdoor lantern for afterwards.'],
  },
  {
    slug: 'nunakuma-shrine',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/288955.html',
    photo: ['https://commons.wikimedia.org/wiki/File:Nunakuma-jinja_haiden-2.jpg', 1120, 744],
    names: ['沼名前神社', '沼名前神社', 'Nunakuma Shrine'],
    address: ['福山市鞆町後地1225', '福山市鞆町後地1225', '1225 Ushiroji, Tomocho, Fukuyama'],
    operator: ['沼名前神社', '沼名前神社社方', 'Nunakuma Shrine'],
    about: ['鞆祇園社とも呼ばれる神社で、須佐之男命と海の神・大綿津見命を祀ります。港から離れた参道を歩くと、船の行き交う水際とは違う鞆の信仰に触れられます。', '神社又稱鞆祇園社，祭祀須佐之男命與海神大綿津見命。沿參道離開繁忙的水岸，可看到鞆之浦的另一面。', 'Also called Tomo Gion Shrine, Nunakuma enshrines Susanoo and the sea deity Ōwatatsumi. The inland approach offers a window into the port’s religious life.'],
    feature: ['境内の能舞台は国の重要文化財です。かつて組み立てて移動できた舞台で、柱と屋根がつくる舞台の輪郭を外から観察できます。', '境內能舞台是日本重要文化財，昔日可拆裝搬運。從外側便能觀察柱列與屋頂構成的輪廓。', 'The Noh stage is a nationally designated Important Cultural Property. Once designed to be taken apart and moved, its distinct outline is visible in the arrangement of posts and roof.'],
    access: ['JR福山駅南口から鞆鉄バスで「鞆の浦」下車、徒歩約10分。', '從 JR 福山站南口搭鞆鐵巴士至「鞆之浦」，步行約 10 分鐘。', 'From JR Fukuyama Station’s south exit, take a Tomotetsu bus to Tomonoura and walk about ten minutes.'],
    hours: ['福山市の案内は9:00–16:00。', '福山市公布的參觀時間為 9:00–16:00。', 'Fukuyama City lists visiting hours of 9:00–16:00.'],
    fee: ['参拝無料。', '參拜免費。', 'Free to visit.'],
    tip: ['拝殿は参道の脇から撮ると屋根の奥行きが伝わります。能舞台のある一角を回ったら、備後安国寺へ足を延ばせます。', '從參道側邊拍拜殿，較能呈現屋頂的層次。看完能舞台後，可接著走往備後安國寺。', 'Photograph the worship hall from the side of the approach to show the depth of its roof. After seeing the stage precinct, continue to Bingo Ankokuji.'],
  },
  {
    slug: 'bingo-ankokuji-temple',
    source: 'https://www.fukuyama-kanko.com/travel/tourist/detail.php?id=36',
    photo: ['https://oniwa.garden/ankokuji-temple-fukuyama-hiroshima/', 880, 660],
    names: ['備後安国寺', '備後安國寺', 'Bingo Ankokuji Temple'],
    address: ['福山市鞆町後地990-1', '福山市鞆町後地990-1', '990-1 Ushiroji, Tomocho, Fukuyama'],
    operator: ['備後安国寺', '備後安國寺寺方', 'Bingo Ankokuji Temple'],
    about: ['鎌倉時代の1270年代に創建され、後に足利尊氏によって安国寺と改称された寺です。中世の鞆を伝える釈迦堂と木造仏像が残ります。', '寺院創建於鎌倉時代 1270 年代，後由足利尊氏改稱安國寺。保存至今的釋迦堂與木造佛像見證了中世紀的鞆。', 'Founded in the 1270s during the Kamakura period, the temple was later renamed Ankokuji under Ashikaga Takauji. The Shaka Hall and wooden sculptures survive from medieval Tomo.'],
    feature: ['釈迦堂の軒と柱を見てから枯山水の石組みへ。低く組まれた石と木造の堂を順に眺めると、同じ境内でも視線の高さが変わります。', '先看釋迦堂的屋簷與柱列，再觀察枯山水的石組。低矮的庭石與木造殿堂帶來不同的視角。', 'Look first at the eaves and posts of the Shaka Hall, then turn to the rock arrangements of the dry garden. The compact stone groupings draw your eye down from the timber building.'],
    access: ['JR福山駅南口から鞆鉄バスで「安国寺」下車、徒歩約3分。', '從 JR 福山站南口搭鞆鐵巴士至「安國寺」，步行約 3 分鐘。', 'Take a Tomotetsu bus from JR Fukuyama Station’s south exit to Ankokuji and walk about three minutes.'],
    hours: ['8:00–17:00。拝観日の案内は寺院に確認。', '8:00–17:00。參觀日期可向寺方查詢。', '8:00–17:00. Contact the temple for visit-day information.'],
    fee: ['大人150円、大学生100円、高校生以下無料。', '成人 150 日圓，大學生 100 日圓，高中生以下免費。', 'Adults ¥150, university students ¥100, free through high-school age.'],
    tip: ['庭の写真は通路から、手前の石と奥の堂を重ねて撮影。堂内では現地の撮影案内に従いましょう。', '從步道把前景庭石與後方殿堂一同取景；殿內依現場攝影指示。', 'From the path, frame a foreground stone against the hall. Follow the posted photography rules indoors.'],
  },
  {
    slug: 'renjuku-kan-chazan-residence',
    source: 'https://www.city.fukuyama.hiroshima.jp/site/miryoku2023/288959.html',
    photo: ['https://www.furusato-tax.jp/gcf/3730', 680, 510],
    names: ['廉塾ならびに菅茶山旧宅', '廉塾與菅茶山舊宅', 'Renjuku Academy and Kan Chazan’s Former Residence'],
    address: ['福山市神辺町川北640-3', '福山市神邊町川北640-3', '640-3 Kawakita, Kannabecho, Fukuyama'],
    operator: ['神辺町観光協会（見学案内）', '神邊町觀光協會（參觀服務）', 'Kannabe Tourism Association (visitor enquiries)'],
    about: ['儒学者・菅茶山が郷里の神辺に開いた私塾で、1796年に福山藩の郷校となりました。講堂や寮舎、居宅と書庫が残り、学ぶ場所と暮らす場所を一緒に見られます。', '儒學家菅茶山在故鄉神邊開辦私塾，1796 年成為福山藩鄉校。講堂、宿舍、居宅與書庫留存，可看到讀書與生活空間的配置。', 'Confucian scholar Kan Chazan founded a private academy in his hometown of Kannabe. It became a Fukuyama domain school in 1796. The lecture hall, dormitories, residence and library show how students lived and studied.'],
    feature: ['講堂の手前の水路は、塾生が筆や硯を洗ったと伝わります。案内に沿って講堂と水路を見比べると、授業のあとの日常が見えてきます。', '相傳學生在講堂前的水道清洗毛筆和硯台。沿導覽路線看講堂與水道的位置，可想像課後的日常。', 'Students are said to have washed brushes and inkstones in the channel in front of the lecture hall. Follow the guide’s route to see the connection between the classroom and this everyday chore.'],
    access: ['JR福塩線の神辺駅から徒歩約15分。', '從 JR 福鹽線神邊站步行約 15 分鐘。', 'About fifteen minutes on foot from Kannabe Station on the JR Fukuen Line.'],
    hours: ['土日祝10:00–16:00。平日・団体は1週間前までに要予約。お盆・年末年始休み。', '週末及國定假日 10:00–16:00。平日與團體須提前一週預約；盂蘭盆節及年末年初休息。', 'Weekends and holidays 10:00–16:00. For weekdays and groups, reserve at least one week ahead. Closed during Obon and over New Year.'],
    fee: ['土日祝の個人見学は無料。平日・団体は有料。', '週末及國定假日個人參觀免費；平日與團體收費。', 'Free for individual visitors on weekends and holidays. Charges apply on weekdays and for groups.'],
    tip: ['保存修理中は見学当日の案内に従い、公開範囲から水路と講堂を一枚に。神辺本陣と同日に巡るなら、本陣の予約を先に押さえましょう。', '保存修復期間依當日指引，在開放範圍內把水道與講堂一同入鏡。若同日走訪神邊本陣，先預約本陣。', 'During conservation works, follow the day’s directions and frame the channel and lecture hall from a public spot. If seeing Kannabe Honjin too, arrange its reservation first.'],
  },
  {
    slug: 'shinichi-history-folklore-museum',
    source: 'https://www.city.fukuyama.hiroshima.jp/soshiki/shinichi-rekimin/',
    photo: ['https://dive-hiroshima.com/tw/explore/1588/', 1120, 840],
    names: ['しんいち歴史民俗博物館', '新市歷史民俗博物館', 'Shinichi Museum of History and Folklore'],
    address: ['福山市新市町新市916', '福山市新市町新市916', '916 Shinichi, Shinichicho, Fukuyama'],
    operator: ['福山市', '福山市', 'Fukuyama City'],
    about: ['福山市北西部の考古・民俗・産業を扱う市立博物館です。なかでも備後絣の保存を柱とし、新市周辺の織物産業が発展した背景を紹介しています。', '市立博物館介紹福山西北部的考古、民俗與產業，尤其著重保存備後絣，呈現新市一帶紡織業的發展。', 'The city museum covers archaeology, folk life and industry in northwestern Fukuyama. Its preservation of Bingo kasuri textiles offers a way into the history of weaving around Shinichi.'],
    feature: ['布の模様を先に観察し、次に製造工程の展示へ。織る前に糸を染め分けることで、織り上がった布に模様が現れる仕組みを追えます。', '先觀察布紋，再看製作流程，理解為何在織布前把紗線分段染色，就能在成品上形成圖案。', 'Start with the patterns on the finished cloth, then follow the production displays. Look for how sections of yarn are dyed before weaving so the pattern emerges in the finished fabric.'],
    access: ['JR福塩線の新市駅から徒歩約10分。中国バス「新市支所」から約7分。', '從 JR 福鹽線新市站步行約 10 分鐘，或從中國巴士「新市支所」站步行約 7 分鐘。', 'About ten minutes on foot from JR Shinichi Station or seven from the Shinichi Shisho bus stop.'],
    hours: ['9:00–17:00。月曜（祝日の場合は翌日）と年末年始休館。', '9:00–17:00。週一休館，遇國定假日順延一天；年末年初休館。', '9:00–17:00. Closed Mondays, or the next day if Monday is a holiday, and over New Year.'],
    fee: ['入館無料。特別展は有料の場合あり。', '免費入館，特展可能另行收費。', 'Free general admission. Special exhibitions may have a fee.'],
    tip: ['備後絣を見たあと、新市駅方面へ戻る時刻を先に決めておくと神社との組み合わせが楽です。展示室での撮影は入口の表示に従ってください。', '看完備後絣後，可依搭車時間安排附近神社行程。展室內攝影請遵循入口告示。', 'Set a time to head back towards Shinichi Station before pairing the museum with nearby shrines. Follow gallery photography signs.'],
  },
  {
    slug: 'susanoo-shrine',
    source: 'https://www.fukuyama-kanko.com/travel/tourist/detail.php?id=45',
    photo: ['https://note.com/open_hippo7755/n/n07433a212fd4', 1120, 746],
    names: ['素盞嗚神社', '素盞嗚神社', 'Susanoo Shrine'],
    address: ['福山市新市町戸手1-1', '福山市新市町戶手1-1', '1-1 Tode, Shinichicho, Fukuyama'],
    operator: ['素盞嗚神社', '素盞嗚神社社方', 'Susanoo Shrine'],
    about: ['戸手にある神社で「祇園さん」として親しまれ、茅の輪の伝承が残ります。七月の祇園祭の最終日には、神輿がぶつかり合う「けんか神輿」が行われます。', '戶手的素盞嗚神社在當地被稱為「祇園神社」，保留茅輪傳說。每年七月祇園祭的最後一天，可見神轎相互碰撞的「鬥神轎」。', 'Known locally as Gion-san, this shrine in Tode preserves the lore of the ritual grass ring. During the July Gion Festival, the final day features portable shrines clashing in the kenka mikoshi procession.'],
    feature: ['県道側の門は相方城から移築された城門。まず門の木組みを見て、境内で福山市の重要文化財になっている本地堂を探しましょう。', '縣道旁的門由相方城移建而來。先看城門木構，再入境內尋找列為福山市重要文化財的本地堂。', 'The roadside gate was brought here from Sagata Castle. Look at its timber framing before seeking out the Honjidō hall, a city-designated Important Cultural Property.'],
    access: ['JR福塩線の上戸手駅から徒歩約3分。', '從 JR 福鹽線上戶手站步行約 3 分鐘。', 'About three minutes’ walk from JR Kamitode Station on the Fukuen Line.'],
    hours: ['境内は常時公開。社務所8:30–17:00。', '境內全天開放，社務所 8:30–17:00。', 'Grounds open at all hours; shrine office 8:30–17:00.'],
    fee: ['参拝無料。', '參拜免費。', 'Free to visit.'],
    tip: ['城門の撮影は車道に出ず、境内側の安全な位置から。新市の吉備津神社と両方巡る場合は、ここでは上戸手駅を使います。', '拍城門請留在境內側安全位置。若同時遊覽新市的吉備津神社，素盞嗚神社這一站請用上戶手站。', 'Photograph the castle gate from a safe position inside the grounds. When combining this visit with Kibitsu Shrine in Shinichi, use Kamitode Station for this stop.'],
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
    links: entry.links?.map(link => ({ url: link.url, label: localize(link.label) })),
    ja: copy(0),
    zh: copy(1),
    en: copy(2),
  };
});
export const nearbyItineraries = [
  {
    title: localize(['鞆の浦の港町を歩く', '步行探索鞆之浦港町', 'Walk the historic harbour']),
    description: localize([
      '鞆港の水際から高台へ。常夜燈と雁木を見て、対潮楼の座敷から島々を眺め、資料館で港の仕事と暮らしをたどります。',
      '從鞆港水邊走上高地。先看常夜燈與碼頭石階，再到對潮樓眺望島嶼，最後到資料館了解港町的產業與生活。',
      'Start by the lantern and stepped landing. Take in the island view at Taichoro, then walk uphill to the museum to see how people worked and lived around the harbour.',
    ]),
    slugs: ['ota-family-residence', 'tomonoura-joyato', 'fukuzenji-taichoro', 'tomonoura-history-folklore-museum', 'nunakuma-shrine', 'bingo-ankokuji-temple'],
  },
  {
    title: localize(['渡船で仙酔島へ', '搭渡船遊仙醉島', 'Take the ferry to Sensuijima']),
    description: localize([
      '鞆町の市営渡船場から約5分。桟橋で帰りの便を確認し、海岸の公開区間を往復します。',
      '從鞆町市營渡船碼頭搭船約 5 分鐘。上島先確認回程班次，再沿海岸開放路段往返。',
      'The municipal crossing takes about five minutes. Check your return sailing, then walk the open stretch of coastal path out and back.',
    ]),
    slugs: ['sensuijima-island'],
  },
  {
    title: localize(['沼隈の岬と禅庭園', '沼隈海岬與禪庭園', 'Numakuma’s cape and Zen gardens']),
    description: localize([
      '海沿いの阿伏兎観音と、内陸の神勝寺へ。移動には車か路線バスを使います。神勝寺は2027年1月1日から休業します。',
      '走訪海岬上的阿伏兔觀音與山谷中的神勝寺，兩處之間可搭巴士或開車。神勝寺自 2027 年 1 月 1 日起暫停營業。',
      'Pair the cliffside Kannon hall with Shinshoji in the inland valley. Travel between them by car or bus. Shinshoji closes from January 1, 2027.',
    ]),
    slugs: ['abuto-kannon', 'shinshoji-zen-museum'],
  },
  {
    title: localize(['福塩線で神辺と新市へ', '搭福鹽線遊神邊與新市', 'Ride the Fukuen Line to Kannabe and Shinichi']),
    description: localize([
      '神辺宿の本陣と新市の備後一宮を組み合わせます。本陣は先に見学を予約し、その時間に合わせて列車を選びましょう。',
      '把神邊宿本陣與新市的備後一宮排在同一天。先預約本陣的參觀時間，再依預約安排火車班次。',
      'Pair Kannabe’s historic post station with Bingo’s principal shrine in Shinichi. Book the honjin first, then choose trains that fit your appointment.',
    ]),
    slugs: ['kannabe-honjin', 'renjuku-kan-chazan-residence', 'susanoo-shrine', 'shinichi-history-folklore-museum', 'bingo-kibitsu-shrine'],
  },
];
