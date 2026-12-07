import type { Locale } from '../i18n';

type Translation = readonly [string, string, string];
type Planning = readonly [type: Translation, advice: Translation, photo: Translation];
const planning: Record<string, Planning> = {
  'fukuyama-auto-clock-museum': [
    ['自動車・時計の博物館', '汽車與鐘錶博物館', 'Automobile and clock museum'],
    ['車が目当てでも時計の展示に時間を残しておきましょう。展示車に乗る体験は、当日スタッフが案内する範囲で楽しめます。', '即使主要想看車，也留一段時間給鐘錶展。想坐進展車時，先由館員指引可體驗的車輛。', 'Leave time for the clocks even if the cars are your main reason for going. Ask a staff member which vehicles visitors can sit in that day.'],
    ['撮影可能な展示では、車体を斜め前から見て、ヘッドライトと側面が収まる位置を探します。', '可攝影的展區可從車頭斜前方取景，把頭燈和車身側面一起拍進去。', 'Where photography is permitted, look for a front three-quarter angle that shows both the headlights and the side of the car.'],
  ],
  'fukuyama-museum-of-art': [
    ['公園型美術館', '公園型美術館', 'Art museum in a public park'],
    ['城との散策を組む日は、閉館時刻のある美術館を先に。特別展が目当てなら当日の展覧会名を確認して受付へ進みます。', '與福山城排在同一天時，可先看有閉館時間的美術館。專程看特展則先對照當日展名，再到櫃台購票。', 'If combining it with the castle grounds, see the museum before closing time and leave the outdoor walk for afterwards. Confirm the current show before buying a special-exhibition ticket.'],
    ['前庭では赤いアーチと館の左右の余白が入る位置まで下がり、芝生から建物までの奥行きを写します。', '在前庭退到可同時容納紅色拱門和館舍兩側的位置，讓草坪帶出畫面縱深。', 'Step back in the forecourt far enough to leave space around the red arch and use the lawn to lead the eye towards the museum.'],
  ],
  'kusado-sengen-museum': [
    ['中世の町と考古資料の博物館', '中世聚落與考古博物館', 'Museum of medieval settlement and archaeology'],
    ['子どもと回る日は、復元町並みで見つけた道具を一つ覚えてから資料ケースへ。実際の出土品と使い方を結びつけられます。', '親子同行可先在復原街景找一件工具，再去展櫃辨認原物，理解居民如何使用它。', 'With children, choose one object in the reconstructed town, then look for its counterpart in the cases to connect everyday use with archaeology.'],
    ['屋外からは入口とひさしを斜めに撮れます。屋内では撮影表示を確認し、撮影できる区画から復元町並みを見渡します。', '戶外可斜拍入口與雨棚。館內先看攝影指示，再從允許取景的區域拍復原街景。', 'Outside, use a diagonal view of the entrance and canopy. Inside, follow the gallery signs and frame the reconstruction only from an area where photography is allowed.'],
  ],
  'myooin-temple': [
    ['国宝の本堂と五重塔がある寺院', '擁有國寶本堂和五重塔的寺院', 'Temple with a National Treasure hall and pagoda'],
    ['建物を二つ続けて見るときは、先に広い場所から全体を把握し、それから軒下に近づくと造りの違いを見つけやすくなります。', '先在開闊處比較本堂與塔的全貌，再靠近看簷下細節，較容易辨認兩者的構造差別。', 'Start with a broad view of the two buildings. Then move closer to compare how the hall and pagoda are constructed under the eaves.'],
    ['境内の開けた位置から、五重塔の頂部まで入る縦構図を選びます。本堂との関係を写すなら少し引いて横位置で。', '在境內開闊處用直幅收進完整塔頂；想呈現塔與本堂的關係，可退遠改用橫幅。', 'Use a vertical frame from the open precinct for the full pagoda. Step back and switch to landscape orientation to show its relationship to the main hall.'],
  ],
  'kusado-inari-shrine': [
    ['川沿いの稲荷神社', '河岸稻荷神社', 'Riverside Inari shrine'],
    ['階段を上る前に下の参道から社殿を見上げ、同行者に無理のない範囲を決めます。明王院とは公道で行き来できます。', '上階梯前先在下方參道看社殿，再按同行者體力決定走到哪裡。前往明王院可走公共道路。', 'Look up from the lower approach before taking the stairs. Choose how far to go based on your group, and use the public road between the shrine and Myooin.'],
    ['下の参道の脇から朱色の鳥居を重ね、奥の社殿を画面上部に入れます。参拝者が通る中央は空けましょう。', '從下方參道側邊把朱紅鳥居拍成層疊畫面，並將社殿放在上方。中央通道留給參拜者。', 'From the edge of the lower approach, line up the vermilion torii and place the buildings above them in the frame. Keep the middle of the path clear.'],
  ],
  'fukuyama-rose-park': [
    ['バラを中心とする市立公園', '以玫瑰為主的市立公園', 'Municipal rose garden'],
    ['花が目当てなら、福山市の開花情報やばら祭の日程を先に確認します。花壇の見頃が違うので入口の一画だけで引き返さず、通路を一周しましょう。', '以賞花為主可先查福山市的花況和玫瑰祭日期。各花壇盛開時段不同，建議沿步道走一圈再折返。', 'If the flowers are your priority, check city bloom updates and festival dates before going. Different beds peak at different times, so make a loop rather than stopping at the entrance.'],
    ['通路が交わる場所では花壇の広がりを、名札の前では花弁の違いを撮ります。花壇には入りません。', '在步道交會處拍花壇全景，在名牌旁拍花瓣差異。請留在步道上取景。', 'Use a path junction for the layout of the beds and a variety label as your cue for a close-up. Stay on the paths.'],
  ],
  'tomonoura-joyato': [
    ['江戸時代の港の石灯台', '江戶時代港口石燈塔', 'Edo-period harbour lantern'],
    ['常夜燈は屋外から見られるため、太田家住宅など屋内施設を先に見てから港へ。夕方まで残る日は帰りのバスを先に決めます。', '常夜燈在戶外，可先參觀太田家住宅等室內景點，再走到港邊。若待到傍晚，先查回程巴士。', 'See indoor sites such as the Ota residence first, then come to the outdoor lantern. If you stay until dusk, choose your return bus in advance.'],
    ['岸壁の上から灯台を画面の端へ寄せ、船と雁木を横に入れます。濡れた石段に下りなくても港の構造を撮れます。', '站在岸上把燈塔放到畫面一側，橫向收進漁船與雁木石階。留在岸上就能拍清港口格局。', 'Stay on the quay, place the lantern to one side, and include boats and the stepped landing in the same frame.'],
  ],
  'fukuzenji-taichoro': [
    ['福禅寺の歴史的な客殿', '福禪寺歷史客殿', 'Historic temple reception hall'],
    ['座敷からの眺めが主役なので、混み合うときは柱の間を順に譲り合い、島がよく見える場所で短く立ち止まります。', '海景是參觀重點。人多時輪流使用柱間觀景位置，在看得清島嶼的地方短暫停留。', 'The view from the tatami room is the focus. When it is busy, take turns in the gaps between the columns and keep stops brief.'],
    ['撮影可能な場所では木の柱を画面の両端に置き、海面と島影を中央に。人が座る場所や通路は空けます。', '在允許攝影處，以木柱作兩側邊框，將海面與島影放在中間。座位和通道留給其他遊客。', 'Where photography is allowed, use the wooden columns as a frame for the water and islands. Leave room for people to sit or pass.'],
  ],
  'abuto-kannon': [
    ['海食崖の上に立つ観音堂', '立於海崖上的觀音堂', 'Cliffside Kannon hall'],
    ['バスで訪ねる日は往路と復路を一緒に確認。強風の日や足元が濡れている日は、下の参道から見上げるだけでも堂と岩壁の関係が分かります。', '搭巴士前往要同時查看去回程。遇強風或地面濕滑，留在下方參道也能看清殿堂與岩壁如何相接。', 'Check both bus directions. In strong wind or when steps are wet, the lower approach still lets you see how the hall sits above the rock.'],
    ['下の参道から朱塗りの堂と岩肌を縦に入れ、空を少し残すと岬の高さが伝わります。', '從下方參道以直幅拍進朱紅殿堂和岩壁，上方略留天空，便能帶出岬角高度。', 'Use a vertical frame from the lower approach for both cliff and vermilion hall, with a little sky above to show the height.'],
  ],
  'tomonoura-history-folklore-museum': [
    ['鞆城跡の歴史民俗資料館', '位於鞆城遺址的歷史民俗資料館', 'Harbour history museum on a former castle site'],
    ['帰りの船やバスが決まっている日は、高台への上り下りと最終入館時刻を別々に見込んでください。先に漁や保命酒の展示を選ぶと短時間でも鞆の暮らしがつかめます。', '回程船或巴士已排定時，把上下坡時間與最後入館時間分開計算。時間短可優先看漁業與保命酒展。', 'If you are working around a ferry or bus, account separately for the uphill walk and last admission. With limited time, start with the fishing and hōmeishu displays.'],
    ['入口前では城跡の石標を手前に置くと、資料館がかつての城の敷地に立つことが写真でも伝わります。', '在入口前把城跡石碑放在前景，照片就能交代資料館與舊城址的關係。', 'Use the castle-site marker in the foreground of an entrance photograph to show where the museum stands.'],
  ],
  'sensuijima-island': [
    ['瀬戸内海国立公園の島', '瀨戶內海國立公園島嶼', 'Island in Setonaikai National Park'],
    ['鞆で飲み物と帰りの便を確保してから渡ります。五色岩方面は公開区間を往復し、小浦から田ノ浦へ抜ける計画は立てません。', '在鞆之浦先準備飲水並查好回程船。五色岩走開放區往返，小浦至田之浦步道仍封閉。', 'Pick up water in Tomo and check the return ferry before crossing. Walk the open Five-Coloured Rocks stretch out and back. The Koura–Tanoura coastal path remains closed.'],
    ['浜の陸側から弧を描く砂浜を手前に入れ、沖の島影を奥に置きます。岩場では遊歩道を離れず撮れる位置を選びます。', '從沙灘陸側拍弧形岸線，遠景留給島影。岩岸取景時從步道上找角度。', 'From the landward side of the beach, use the curve of the sand in the foreground and the offshore islands behind it. Stay on the path when photographing the rocks.'],
  ],
  'shinshoji-zen-museum': [
    ['禅寺・庭園・現代美術施設', '禪寺、庭園與現代藝術設施', 'Zen temple, gardens and contemporary art'],
    ['2026年内に訪ねる場合は、洸庭の鑑賞回と本堂・展示室の時刻を先に確認。食事は駅周辺で済ませると庭園での時間を確保できます。', '若於 2026 年內到訪，先查洸庭場次及本堂、展室時間。在車站附近先用餐，可多留時間逛園。', 'For a visit in 2026, check both the Kōtei sessions and the hours of the halls. Eating near the station first leaves more time for the garden.'],
    ['小橋の手前から洸庭の長い屋根と庭の石を一緒に入れます。展示内部は現地の案内に従ってください。', '在小橋前把洸庭長屋頂與庭園石景一同入鏡。館內攝影依現場指示。', 'From the approach to the small bridge, frame the long pavilion roof with the garden rocks. Follow on-site instructions for indoor photography.'],
  ],
  'kannabe-honjin': [
    ['西国街道の宿場本陣', '西國街道宿場本陣', 'Historic post-town lodging for feudal lords'],
    ['本陣の週末見学を1週間前までに予約し、その時刻から逆算して神辺行きの列車を決めます。雨天非公開なので屋内の代替先も考えておくと動きやすくなります。', '至少一週前預約週末參觀，再按時段倒推神邊列車。雨天不開放，出發前可先安排備用景點。', 'Reserve the weekend tour at least a week ahead, then choose the train that fits it. Since the site closes in rain, have another stop in mind.'],
    ['街道から黒塀と御成門が重なる斜めの構図を選びます。車両や歩行者の通行を妨げない場所で立ち止まりましょう。', '從街道斜拍黑牆和御成門，把兩者收在同一畫面。選擇不妨礙人車通行的位置。', 'Use an angle along the road that includes both the dark wall and ceremonial gate. Choose a place that leaves room for traffic and pedestrians.'],
  ],
  'bingo-kibitsu-shrine': [
    ['備後国の一宮', '備後國一宮', 'Historic principal shrine of Bingo Province'],
    ['新市駅から歩くなら社務所の時間も確認し、先に本殿の屋根が見える参道を上ります。新市の博物館を組み合わせる日は、博物館の閉館時間を優先します。', '從新市站步行時，若需要社務所服務先查開放時間。若同遊新市博物館，將較早閉館的館舍放前面。', 'If you need the shrine office, check its hours before walking from Shinichi. When pairing the shrine with the museum, put the museum’s closing time first.'],
    ['参道の端から朱塗りの屋根と背景の木立を写します。正面では少し下がり、屋根の反りが切れない位置を選びます。', '從參道邊拍朱紅社殿和背景林木；正面拍攝則退後幾步，保留屋頂曲線。', 'Frame the vermilion building and surrounding trees from the side of the approach. From the front, step back to keep the curve of the roof in the picture.'],
  ],
  'ota-family-residence': [
    ['旧酒蔵を含む商家住宅', '附有舊酒藏的商家住宅', 'Merchant residence and former brewery'],
    ['常夜燈は後回しにして、最終入館までに住宅へ。町家の格子を見てから入ると、通りと奥の蔵で用途が違うことがつかみやすくなります。', '先在最後入館前抵達住宅，再看戶外常夜燈。進門前觀察臨街格柵，之後更易理解前店後藏的配置。', 'See the residence before last admission and leave the outdoor lantern for later. Study the street-side lattice on the way in to understand how the front and rear spaces served different purposes.'],
    ['通りの斜め位置から格子・瓦・隣り合う建物を入れます。人や車が近づいたら立ち止まらず、通路を譲ります。', '從街道斜向取景，把格柵、瓦頂及相連建築拍在一起。遇人車經過就讓開通道。', 'Use a diagonal street view to capture the lattice, roof tiles and adjoining buildings together. Keep the lane clear when anyone approaches.'],
  ],
  'nunakuma-shrine': [
    ['鞆祇園社と能舞台', '鞆祇園社與能舞台', 'Tomo Gion Shrine and Noh stage'],
    ['拝殿で参拝してから能舞台を見ます。備後安国寺と組み合わせるときは、寺の拝観時間とバス停の位置を先に確認します。', '先到拜殿參拜，再看能舞台。若搭配備後安國寺，先查看寺院的參觀時段和巴士站位置。', 'Start at the worship hall before looking for the Noh stage. If adding Bingo Ankokuji, check its visiting hours and the bus stop location first.'],
    ['拝殿は参道の端から斜めに、能舞台は公開部分から柱と屋根が一緒に見える角度で撮ります。', '可在參道側邊斜拍拜殿；能舞台則從公開區域找能同時拍到柱與屋頂的角度。', 'Photograph the worship hall diagonally from the side of the approach. For the stage, find a public position that shows both the posts and the roof.'],
  ],
  'bingo-ankokuji-temple': [
    ['釈迦堂と枯山水のある寺院', '保有釋迦堂與枯山水的寺院', 'Temple with a Shaka Hall and dry garden'],
    ['港側からすべて歩く必要はありません。寺を最初に見る日は「安国寺」で下車し、見学後に神社や港町へ歩くと経路が分かりやすくなります。', '若從寺院開始，可先在「安國寺」站下車，再從寺院走向神社和港町，動線更順。', 'If the temple is your first stop, get off at Ankokuji. From there you can work downhill towards the shrine precinct and harbour streets.'],
    ['通路側から石組みを手前、釈迦堂の軒を奥に置くと、庭と堂の高低差が際立ちます。', '在步道側把庭石放前景、釋迦堂屋簷放後景，表現庭園與殿堂的高度差。', 'Put the garden stones in the foreground and the Shaka Hall eaves behind them to show the contrast in height.'],
  ],
  'renjuku-kan-chazan-residence': [
    ['国指定特別史跡の学校と旧宅', '日本指定特別史蹟的學塾與舊宅', 'National Special Historic Site with academy and residence'],
    ['神辺本陣と同日に回るなら予約の必要な本陣を先に確保。廉塾では修理中の範囲を避け、ガイドの順路で講堂と生活空間を見ていきます。', '同日走訪神邊本陣時先確認本陣預約。進廉塾後避開修繕區，沿導覽動線看講堂和生活空間。', 'If seeing Kannabe Honjin on the same day, book the honjin first. At Renjuku, follow the guide’s route past the lecture hall and living spaces during conservation work.'],
    ['公開されている通路から、水路を画面下に入れて講堂の正面へ視線をつなげます。', '站在開放步道，把水道置於畫面下方，引導視線看向講堂正面。', 'From the public route, use the channel in the foreground to lead the eye towards the lecture hall.'],
  ],
  'shinichi-history-folklore-museum': [
    ['備後絣と地域史の市立博物館', '以備後絣與地方史為主的市立博物館', 'Municipal museum of Bingo kasuri and local history'],
    ['神社との組み合わせでは、先に博物館の開館日を確認します。短時間なら備後絣の完成品と製造工程を優先すると展示のつながりが分かります。', '若搭配神社行程，先確認博物館開館日。時間有限就先看備後絣成品與製程，兩者能互相對照。', 'Check museum opening days before pairing it with a shrine. If time is short, compare finished Bingo kasuri with the production display first.'],
    ['外観は玄関と館名が同時に入る位置から。館内では展示室の撮影表示に従い、可能なら織物模様を近くから写します。', '外觀可從同時看得到入口和館名的位置拍攝。室內遵守告示，允許時可近拍織物紋樣。', 'Outside, frame the entrance and museum sign together. Follow gallery signs indoors and photograph textile details only where permitted.'],
  ],
  'susanoo-shrine': [
    ['祇園祭と移築城門の神社', '以祇園祭及移建城門聞名的神社', 'Shrine with a Gion festival and relocated castle gate'],
    ['列車で神社を二つ巡る日は、素盞嗚神社は上戸手駅で降り、備後一宮吉備津神社は新市駅を使います。祭礼日は案内された動線で見学しましょう。', '一天搭火車走兩座神社時，素盞嗚神社在上戶手站下車，備後一宮吉備津神社用新市站。祭典期間依現場動線參觀。', 'On a two-shrine rail trip, use Kamitode for Susanoo Shrine and Shinichi for Kibitsu Shrine. During festivals, follow the signed visitor route.'],
    ['車道側に出ず、境内側から門の柱と瓦屋根を斜めに入れます。その後、本地堂の正面の造りと見比べます。', '留在境內，斜向拍入城門柱架和瓦頂，再與本地堂正面構造比較。', 'Stay inside the grounds and frame the gate posts and tiled roof at an angle. Then compare the gate with the front of the Honjidō hall.'],
  ],
};

const stayOptions = {
  station: [
    '福山駅周辺を拠点にすると、新幹線から荷物を置いて歩き始めやすく、城周辺の施設と別の日のバス観光を組み合わせられます。',
    '以福山站周邊為住宿據點，可在新幹線抵達後先放行李再步行，並將城周邊和隔日巴士景點分開安排。',
    'Stay near Fukuyama Station if you want to drop your luggage after the Shinkansen and explore on foot, with bus excursions on a separate day.',
  ],
  coast: [
    '朝夕の港を歩くなら鞆の浦の宿が便利です。翌朝の新幹線や複数方面への乗り継ぎを優先するなら福山駅周辺を拠点にします。',
    '想在清晨或傍晚散步，可住鞆之浦港町；隔天需搭新幹線或轉乘多個方向時，以福山站周邊為據點更方便。',
    'Stay in Tomonoura for an early or late harbour walk. Choose Fukuyama Station if a morning Shinkansen or transfers in several directions matter more.',
  ],
  numakuma: [
    '沼隈への路線バスを利用するなら福山駅周辺に泊まると朝の便を選びやすくなります。車で鞆と岬を組み合わせる日は、宿の駐車条件も先に確認します。',
    '搭路線巴士往返沼隈，可住福山站周邊以方便選早班車。若開車串遊鞆之浦與海岬，訂房前也可確認旅館停車條件。',
    'For buses to Numakuma, a base near Fukuyama Station makes morning departures simpler. If driving between the cape and Tomonoura, check parking when choosing accommodation.',
  ],
  rail: [
    '福山駅周辺に泊まり、福塩線の往復便を先に組みます。見学予約が必要な施設がある日は予約時刻を軸にし、駅からの徒歩時間も見込んでください。',
    '可住福山站附近，先排好福鹽線去回程。遇須預約的景點，以預約時段為主，再預留從車站步行的時間。',
    'Base yourself near Fukuyama Station and plan both Fukuen Line trains. If a visit requires a reservation, build your day around it and allow for the walk from the local station.',
  ],
} satisfies Record<string, Translation>;

const areas: Record<string, keyof typeof stayOptions> = {
  'tomonoura-joyato': 'coast', 'fukuzenji-taichoro': 'coast', 'tomonoura-history-folklore-museum': 'coast',
  'sensuijima-island': 'coast', 'ota-family-residence': 'coast', 'nunakuma-shrine': 'coast', 'bingo-ankokuji-temple': 'coast',
  'abuto-kannon': 'numakuma', 'shinshoji-zen-museum': 'numakuma',
  'kannabe-honjin': 'rail', 'bingo-kibitsu-shrine': 'rail', 'renjuku-kan-chazan-residence': 'rail',
  'shinichi-history-folklore-museum': 'rail', 'susanoo-shrine': 'rail',
};

export function visitPlanning(slug: string, locale: Locale) {
  const index = locale === 'ja' ? 0 : locale === 'zh' ? 1 : 2;
  const [type, advice, photo] = planning[slug];
  return { type: type[index], advice: advice[index], photo: photo[index], stay: stayOptions[areas[slug] ?? 'station'][index] };
}
