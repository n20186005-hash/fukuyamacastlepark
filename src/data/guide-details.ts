import type { Locale } from '../i18n';

type Translation = readonly [string, string, string];
type GuideDetail = {
  context: Translation;
  route: readonly [Translation, Translation, Translation];
  question: Translation;
  answer: Translation;
};

const details: Record<string, GuideDetail> = {
  'fukuyama-auto-clock-museum': {
    context: ['珍しい車両を収集し保存するだけでなく、道具が使われていた時代を伝える博物館です。車と時計の間に生活用品の展示を挟むと、移動、時間、娯楽を支えた機械を一緒に比較できます。', '館方收藏並保存古董車，也介紹各種工具的使用年代。把生活用品展插在車輛與鐘錶之間，可比較過去的機械如何服務交通、計時和娛樂。', 'The collection preserves unusual vehicles alongside the everyday technologies of their era. Look at the household objects between the cars and clocks to compare the machines people used for transport, timekeeping and entertainment.'],
    route: [['駅北口から徒歩で館へ。クラシックカーと時計の展示を巡り、体験できる範囲は係員に確認。', '從車站北口步行至館內，參觀古董車與鐘錶；可體驗範圍請詢問工作人員。', 'Walk from the station’s north exit, explore the classic cars and clocks, and ask staff which exhibits can be experienced.'], ['車両の計器や操作部を、時計の文字盤と見比べる。', '比較車輛儀錶、操控裝置與鐘錶錶面。', 'Compare vehicle instruments and controls with the faces of the clocks.'], ['蓄音機やカメラの展示で、当時の暮らしの道具を見る。', '在留聲機與相機展區，認識昔日的日常用品。', 'Finish with the gramophones and cameras to see objects used in daily life.']],
    question: ['展示車に乗れますか？', '可以坐進展示車嗎？', 'Can I sit in a display vehicle?'],
    answer: ['乗車できる車両は現地の表示や係員の案内に従ってください。見学だけの場合も車体の計器や操作部に注目できます。', '可入座的車輛依現場標示及工作人員指引。只觀看也可留意儀錶與操控裝置。', 'Follow signs and staff instructions to find vehicles that visitors can sit in. You can still study the instruments and controls from outside the other cars.'],
  },
  'fukuyama-museum-of-art': {
    context: ['城郭に隣接する公園型美術館です。城の石垣から芝生の前庭へ移ると、赤いアーチが館への目印になります。常設の所蔵品展は時期ごとに作品が入れ替わります。', '這座公園型美術館緊鄰城郭。從城牆走到草坪前庭，紅色拱門就是入館地標。館藏展會定期輪換作品。', 'Designed as a museum in a park beside the castle, the building opens onto a lawn marked by a red arch. The collection galleries rotate their displays, so the program shapes what you will see indoors.'],
    route: [['駅北口から文化ゾーンへ西進。', '從車站北口往西走進文化區。', 'Walk west from the station’s north exit into the cultural district.'], ['正面広場で赤いアーチと館の位置を確認。', '在前庭找紅色拱門與館舍的位置。', 'Use the forecourt to see the red arch in relation to the building.'], ['所蔵品展を見たあと、県立歴史博物館へ。', '看完館藏展後，前往縣立歷史博物館。', 'See the collection galleries, then continue to the prefectural history museum.']],
    question: ['所蔵品展と特別展を同じ料金で見られますか？', '館藏展和特展可以用同一票價參觀嗎？', 'Does the collection ticket cover special exhibitions?'],
    answer: ['特別展は別料金です。両方見る日は入口で開催中の展示と料金を選びましょう。', '特展另計。若要兩個都看，入館時先確認當日展覽與票價。', 'Special exhibitions are priced separately. Check which shows are running before buying tickets.'],
  },
  'kusado-sengen-museum': {
    context: ['草戸千軒の実物資料と復元展示を往復すると、川の水運と家々の暮らしのつながりが見えてきます。城の展示と組み合わせれば、中世の港町と近世の城下町を一日で比較できます。', '來回對照草戶千軒出土實物和復原街景，可理解河運如何連結居民生活。搭配福山城，可在一天內比較中世紀河港聚落與近世城下町。', 'Compare archaeological objects with the reconstructed streetscape to see how river traffic shaped household life. Together with the castle, the museum shows how a medieval port settlement differed from a later castle town.'],
    route: [['文化ゾーンで県立歴史博物館の入口へ。', '沿文化區走到縣立歷史博物館入口。', 'Find the history museum entrance in the cultural district.'], ['復元町並みで船着き場から家の並びへ視線を移す。', '在復原街景中，順著碼頭看到房屋排列。', 'In the reconstruction, trace the route from the landing to the houses.'], ['展示の器や道具を見てから、城または美術館へ。', '看完器皿、工具，再前往福山城或美術館。', 'Finish with the excavated vessels and tools, then head to the castle or art museum.']],
    question: ['閉館30分前に入れますか？', '閉館前半小時還能入館嗎？', 'When is the last entry?'],
    answer: ['最終入館は16:30です。復元町並みと出土品を両方見る日は、その前に時間を確保してください。', '最後入館為 16:30。若想兼看復原街景和文物，請提早抵達。', 'Last entry is at 16:30. Arrive earlier if you want time for both the reconstructed town and the artifacts.'],
  },
  'myooin-temple': {
    context: ['本堂と五重塔を同じ境内で見られるのが明王院の魅力です。本堂では軒下の細部へ目を寄せ、塔では各層の軒が上に向かって小さくなる輪郭を離れた位置から読み取れます。', '明王院可在同一院落欣賞本堂與五重塔。看本堂時靠近觀察簷下細節，看塔時退後幾步，辨認逐層收窄的輪廓。', 'Myooin lets you compare the hall and pagoda in one precinct. Approach the hall to study the joinery, then step back from the pagoda to see its eaves narrow with each storey.'],
    route: [['草戸町の寺の入口から境内へ。', '從草戶町的寺院入口進入。', 'Enter the temple grounds from the Kusadocho approach.'], ['本堂の軒下から五重塔の全景へ。', '從本堂簷下移到可看五重塔全景的位置。', 'Move from the main hall’s eaves to a full view of the pagoda.'], ['公道へ戻り、草戸稲荷神社へ。', '回到公共道路，前往草戶稻荷神社。', 'Return to the public road for Kusado Inari Shrine.']],
    question: ['草戸稲荷神社も一緒に回れますか？', '可以順遊草戶稻荷神社嗎？', 'Can I combine the temple with Kusado Inari Shrine?'],
    answer: ['草戸町の散策で組み合わせられます。建物を見終えたら公共の道に戻って移動します。', '可排在同一段草戶町散步行程。看完寺院後，走公共道路前往神社。', 'Yes. Return to the public road between the temple precinct and the shrine.'],
  },
  'kusado-inari-shrine': {
    context: ['川から山へ迫る狭い地形のなかで、鳥居と社殿が奥に向かって重なります。明王院を合わせて歩くと、朱塗りの神社と塔・本堂を中心とした寺院の空間の違いが分かります。', '河岸與山坡之間的窄地上，鳥居和社殿層層向內。搭配明王院，可比較朱紅神社與以塔、本堂為中心的佛寺格局。', 'Torii and shrine buildings rise in layers in the narrow space between river and hillside. A paired visit to Myooin brings out the difference between this vermilion approach and the Buddhist hall-and-pagoda precinct.'],
    route: [['草戸大橋方面から参道へ。', '從草戶大橋方向接上參道。', 'Approach from the Kusado Ohashi side.'], ['鳥居の列と社殿の高低差を見る。', '沿鳥居列觀察社殿的高低變化。', 'Follow the torii and note how the halls rise with the slope.'], ['参道を戻り、明王院へは公道で移動。', '沿參道折返，走公共道路去明王院。', 'Retrace the approach and take the public road to Myooin.']],
    question: ['鳥居の写真はどこから撮るとよいですか？', '鳥居從哪個位置拍較好？', 'Where should I stand to photograph the torii?'],
    answer: ['参道の端から狙うと列を入れつつ、階段や参拝者の通り道を空けられます。', '站在參道側邊可拍進連續鳥居，也能讓開階梯與參拜通道。', 'Use the side of the approach so you can frame several gates while keeping steps and paths clear.'],
  },
  'fukuyama-rose-park': {
    context: ['戦後の住民の植栽から育った公園です。入口近くでは通路と花壇の配置を見渡し、花のそばでは同じ色でも花弁の形や咲き方が違うことに注目しましょう。', '這座公園從戰後居民種植玫瑰發展而來。入口可看清步道和花壇配置，走近花壇則可比較同色玫瑰的花瓣與花型。', 'The park grew from neighbourhood planting after the war. Start with the layout of the paths and beds, then compare petal shapes and flower forms among varieties of the same colour.'],
    route: [['ばら公園前から花壇へ。', '從玫瑰公園前站進入花壇區。', 'Enter from the Bara Koen-mae stop.'], ['通路の交差点から全景を見て、名札で品種を確かめる。', '在步道交會處看全景，再讀名牌辨認品種。', 'Use a path junction for the wide view, then read the variety labels.'], ['好きな花壇を一つ選び、通路側から花の細部を見る。', '挑一處喜歡的花壇，從步道側看花朵細節。', 'Choose a favourite bed and look closely from the path.']],
    question: ['子ども連れで使えるトイレはありますか？', '帶幼兒時有可用的洗手間嗎？', 'Is there a toilet with a baby-changing table?'],
    answer: ['多目的トイレにおむつ交換台があります。循環バスなら「ばら公園前」が入口に近い停留所です。', '無障礙洗手間有尿布更換台。搭循環巴士可在靠近入口的「玫瑰公園前」下車。', 'The accessible toilet has a changing table. Bara Koen-mae is the closest stop on the loop bus.'],
  },
  'tomonoura-joyato': {
    context: ['常夜燈と雁木は、潮位が変化する港を使うための施設です。石段の上から灯台だけを見るより、港を回って船と岸の高低差を眺めると、水面の変化に対応した形がよく分かります。', '常夜燈與雁木都是因應港口潮位變動的設施。沿岸走一段，觀察船舷、石階及水位落差，更能看懂這套構造。', 'The lantern and stepped landing belong to a harbour shaped by tides. Walk around the quay to compare the boats’ height with the stone steps and see how the landing worked at different water levels.'],
    route: [['鞆港バス停から港の西側へ。', '從鞆港巴士站走到港口西側。', 'From the Tomoko bus stop, walk to the western quay.'], ['常夜燈と雁木を一緒に見渡す。', '一併觀察常夜燈與雁木石階。', 'Find a view that includes both lantern and landing.'], ['岸壁沿いを引き返し、太田家住宅か対潮楼へ向かう。', '沿港岸折返，再前往太田家住宅或對潮樓。', 'Retrace the quay and continue to the Ota residence or Taichoro.']],
    question: ['夕方に寄るなら何を先に見ますか？', '傍晚到訪，適合先去哪裡？', 'What should I visit first in the late afternoon?'],
    answer: ['有料施設を先に見て、屋外の常夜燈を最後に回すと閉館時刻に縛られません。バスの最終便を先に確認しましょう。', '先看有閉館時間的室內景點，再到戶外常夜燈。出發前先確認末班巴士。', 'Visit any indoor venue first, then leave the outdoor lantern for last. Check your return bus before heading to the waterfront.'],
  },
  'fukuzenji-taichoro': {
    context: ['対潮楼の海景は、外交の場だった座敷と一体です。柱の手前から見ると島の位置が変わり、屋外の展望とは異なる木造建築ならではの切り取り方が楽しめます。', '對潮樓的海景與曾接待使節的座敷密不可分。移動觀看位置，木柱會把海島切成不同畫面，和室外觀景的感受很不一樣。', 'The diplomatic guest room and the sea view are inseparable. As you move between the wooden columns, the islands shift within the frame, giving a view quite different from an outdoor lookout.'],
    route: [['鞆港側から福禅寺へ上る。', '從鞆港一側走上福禪寺。', 'Walk up to Fukuzenji from the harbour side.'], ['対潮楼の座敷で弁天島と仙酔島の重なりを見る。', '在座敷觀察弁天島與仙醉島的相對位置。', 'From the guest room, compare the silhouettes of Bentenjima and Sensuijima.'], ['港へ下り、常夜燈または渡船場へ。', '走回港邊，接往常夜燈或渡船碼頭。', 'Descend to the harbour for the lantern or ferry pier.']],
    question: ['島を眺めるには船に乗る必要がありますか？', '看島景一定要搭船嗎？', 'Do I need a ferry to see the islands?'],
    answer: ['対潮楼の座敷から弁天島と仙酔島が見えます。仙酔島を歩きたい場合は港の市営渡船を利用します。', '座敷就能看到弁天島和仙醉島；想登上仙醉島散步才需搭市營渡船。', 'You can see both islands from the guest room. Take the municipal ferry if you want to walk on Sensuijima itself.'],
  },
  'abuto-kannon': {
    context: ['断崖の上に立つ観音堂は、海から陸を見たときの目印にもなる位置にあります。下の参道から柱と岩の接点を見て、上では足元に気を配りながら瀬戸内海の水面を眺めましょう。', '觀音堂立於斷崖上，從海上望向陸地也很醒目。先從下方步道觀察柱架和岩壁的接點，再在上方留意腳下、眺望瀨戶內海。', 'The cliff-top hall occupies a conspicuous point when viewed from the water. See where its columns meet the rock from below, then watch your footing as you look out over the Inland Sea from above.'],
    route: [['阿伏兎観音入口から岬の参道へ。', '從阿伏兔觀音入口站走往岬角參道。', 'Follow the approach from the Abuto Kannon Iriguchi stop.'], ['下の参道から岩と朱塗りの堂を見上げる。', '在下方步道仰望岩壁與朱紅殿堂。', 'Look up at the rock and vermilion hall from the lower path.'], ['公開区間を往復し、帰りのバス停へ戻る。', '沿開放路段往返，回到回程巴士站。', 'Retrace the public route to your return bus stop.']],
    question: ['階段の下でも観音堂の写真は撮れますか？', '在階梯下方也能拍到觀音堂嗎？', 'Can I photograph the hall without climbing all the steps?'],
    answer: ['下の参道から堂と岩壁を一緒に写せます。強風の日も足場の安定した場所を選びましょう。', '下方參道可把殿堂和岩壁同時入鏡。風大時選擇腳下平穩的位置。', 'Yes. The lower approach puts the hall and cliff in the same frame. Choose stable footing, especially in wind.'],
  },
  'tomonoura-history-folklore-museum': {
    context: ['地元有志の資料収集がきっかけとなり、福山市制70周年事業として鞆城跡に建てられました。館内の漁具や祭礼資料と、外から見下ろす港を組み合わせて見学できます。', '資料館源於地方志工的收藏與調查，後作為福山市制七十周年紀念事業建於鞆城遺址。館內漁具、祭禮文物和戶外港景適合一起看。', 'Local volunteers began collecting the material, and the city built the museum on the castle site for its 70th anniversary. Connect the fishing and festival displays inside with the layout of the harbour below.'],
    route: [['鞆の浦バス停から坂を上る。', '從鞆之浦巴士站沿坡上行。', 'Walk uphill from the Tomonoura bus stop.'], ['鯛網と保命酒の展示を続けて見る。', '接著看捕鯛漁法與保命酒展區。', 'See the sea-bream fishing and hōmeishu displays together.'], ['高台から港を見て、水際の常夜燈へ下りる。', '從高地看港灣，再走下坡到常夜燈。', 'Take in the hilltop view, then walk down to the lantern.']],
    question: ['高校生も入館料がかかりますか？', '高中生需要買票嗎？', 'Do high-school students pay admission?'],
    answer: ['高校生以下は無料です。団体や減免の手続きは館の案内を確認してください。', '高中生及以下免費。團體或其他減免的程序見館方說明。', 'High-school students and younger visitors enter free. The museum lists separate arrangements for groups and exemptions.'],
  },
  'sensuijima-island': {
    context: ['鞆から数分で港町の建物が砂浜と岩岸に変わります。五色岩の公開区間と小浦から田ノ浦の閉鎖区間は別なので、現地分岐で標示を確認して往復を組み立てましょう。', '從鞆之浦搭幾分鐘船，景色便從港町轉為沙灘和岩岸。五色岩的開放路段與小浦至田之浦的封閉路段不同，到了岔路請按標示安排折返。', 'A few minutes from Tomo, harbour buildings give way to beach and rock. The opened Five-Coloured Rocks section and the closed Koura–Tanoura stretch are distinct, so use signs at junctions to plan the return.'],
    route: [['市営渡船場で往復の運航を確認して乗船。', '到市營渡船碼頭確認去回程班次後上船。', 'Check sailings in both directions at the municipal pier.'], ['島の桟橋から浜と公開中の五色岩方面へ。', '從島上碼頭步行到沙灘與五色岩開放區。', 'Walk from the island pier towards the beach and the open Five-Coloured Rocks section.'], ['立入規制の手前で折り返し、帰りの便に余裕を持って戻る。', '在管制區前折返，預留回碼頭的時間。', 'Turn back before restricted sections and leave time to reach the return ferry.']],
    question: ['小浦から田ノ浦へ海沿いに抜けられますか？', '可以沿海岸從小浦走到田之浦嗎？', 'Can I walk the coast from Koura to Tanoura?'],
    answer: ['その区間は通行止めです。五色岩へ続く公開区間を往復してください。', '這段仍封閉。請沿通往五色岩的開放路段往返。', 'That section remains closed. Use the reopened section towards the Five-Coloured Rocks as an out-and-back walk.'],
  },
  'shinshoji-zen-museum': {
    context: ['洸庭の水平に伸びる木の外観を、谷の庭と伝統的な堂宇の間で見比べます。現代美術の鑑賞回と堂内の公開時間が異なるので、入場後にその日の順路を決めましょう。', '洸庭橫向延伸的木造外觀，與山谷庭園及傳統寺院各有層次。藝術展館場次和殿堂開放時間不同，入園後先安排順序。', 'Compare the pavilion’s long timber exterior with the valley garden and traditional halls. The installation runs in sessions while the halls have separate opening hours, so set your order after checking both.'],
    route: [['受付で洸庭の鑑賞回を決める。', '在入口確認洸庭場次。', 'Check the Kōtei session times at reception.'], ['谷の庭と橋を巡り、船のような外観を見る。', '沿山谷庭園走到橋旁看船形外觀。', 'Walk the valley garden to see the boat-like exterior from the bridge approach.'], ['鑑賞後、時間内に荘厳堂の禅画へ。', '看完裝置後，在開放時間內到莊嚴堂觀賞禪畫。', 'After the installation, visit the Zen paintings in the Sōgondō during its opening hours.']],
    question: ['2027年1月に拝観できますか？', '2027 年 1 月還能參觀嗎？', 'Can I visit in January 2027?'],
    answer: ['公式案内では2027年1月1日から休業です。再開の案内は公式サイトで確認できます。', '官方公告自 2027 年 1 月 1 日起休業，重新開放資訊請見官網。', 'The museum announces a closure from January 1, 2027. Check the official site for any reopening announcement.'],
  },
  'kannabe-honjin': {
    context: ['宿場の西本陣にあたる建物です。通りの御成門、見張りの番所、客を迎えた座敷の役割を順に比較すると、参勤交代の宿泊施設に必要だった格式と動線が分かります。', '這座建築是宿場西本陣。依次比較臨街御成門、番所與接待座敷，可理解參勤交代時大名住宿的規格與動線。', 'This was the western honjin of the post town. Compare the ceremonial gate, guardhouse and reception rooms to understand the hierarchy and circulation of a lodging for travelling lords.'],
    route: [['予約時刻に川北の御成門へ。', '依預約時間抵達川北的御成門。', 'Reach the Kawakita gate at your booked time.'], ['見学で番所と座敷の位置を比べる。', '參觀時比較番所與座敷的位置。', 'During the visit, compare the positions of guardhouse and reception rooms.'], ['街道へ戻って、公開日に廉塾へ。', '回到古街，於開放日前往廉塾。', 'Return to the historic road and continue to Renjuku on a public visiting day.']],
    question: ['予約なしで館内を見学できますか？', '可以不預約直接入內嗎？', 'Can I tour the interior without a booking?'],
    answer: ['館内見学は1週間前までに予約します。雨天は非公開です。', '入內須至少一週前預約，雨天暫停開放。', 'Reserve the indoor tour at least one week ahead. The site closes in rain.'],
  },
  'bingo-kibitsu-shrine': {
    context: ['備後の一宮として地域の信仰を集めてきた神社です。参道の高低差を進むと社殿が木立の中に現れます。本殿の屋根を少し離れて眺めてから、柱と軒下の彩色に目を移しましょう。', '神社以備後一宮身分承接地方信仰。沿有高低差的參道走上去，社殿便從林間出現。先退後看本殿屋頂，再觀察柱與簷下的色彩。', 'As Bingo’s ichinomiya, the shrine has long drawn regional worshippers. The rising approach reveals the hall among trees. Step back for the sanctuary roofline before looking at the colour beneath the eaves.'],
    route: [['新市駅から宮内の参道へ。', '從新市站走向宮內參道。', 'Walk from Shinichi Station to the Miyauchi approach.'], ['参道を上り、社殿と木立の位置を眺める。', '沿參道上行，看社殿與林木的相對位置。', 'Go uphill and see how the shrine sits among the trees.'], ['本殿の屋根と柱を見てから新市方面へ戻る。', '看完本殿屋頂與柱列後，折返新市方向。', 'Study the sanctuary roof and columns, then return towards Shinichi.']],
    question: ['岡山の同名神社とどう見分けますか？', '如何和岡山同名神社區分？', 'How do I distinguish it from the shrine in Okayama?'],
    answer: ['目的地は広島県福山市新市町宮内400です。JR福塩線の最寄りは新市駅です。', '目的地是廣島縣福山市新市町宮內 400，最近車站為 JR 福鹽線新市站。', 'Use 400 Miyauchi, Shinichicho, Fukuyama, Hiroshima. The nearest rail station is Shinichi on the JR Fukuen Line.'],
  },
  'ota-family-residence': {
    context: ['通りの商売と敷地奥の製造を一つの屋敷で支えた建物です。格子のある正面と醸造蔵の違いを意識すると、鞆の港で保命酒を造り、販売した商家の構えが分かります。', '屋宅同時容納臨街買賣與後院釀造。對照格柵店面和酒藏，便能讀出鞆港商家如何在一處生產、銷售保命酒。', 'Street trade and brewing shared this property. Compare the latticed frontage with the stores behind it to understand how a Tomo merchant household made and sold hōmeishu.'],
    route: [['鞆港から鞆842の町家へ。', '從鞆港走到鞆 842 號町屋。', 'Walk from the harbour to the house at 842 Tomo.'], ['格子の外観を見てから公開順路で蔵へ。', '先看格柵外觀，再沿開放動線走往酒藏。', 'See the lattice outside, then follow the public route towards the stores.'], ['見学後は水際の常夜燈へ。', '參觀後走到水邊常夜燈。', 'Finish at the lantern on the quay.']],
    question: ['常夜燈とどちらを先に見るとよいですか？', '太田家住宅和常夜燈先看哪個？', 'Should I visit the house or lantern first?'],
    answer: ['最終入館16:30の住宅を先に。屋外から見られる常夜燈は、そのあと水際を歩いて訪ねられます。', '住宅 16:30 停止入館，建議先看住宅，再步行到水邊看常夜燈。', 'Visit the house first because last admission is 16:30. The outdoor lantern can follow along the quay.'],
  },
  'nunakuma-shrine': {
    context: ['海の神を祀る神社に能舞台が残るのは、鞆の文化の幅が見える組み合わせです。拝殿の正面と舞台の開いた柱間を見比べると、同じ木造でも建物の使い方が違います。', '祭祀海神的神社保存能舞台，呈現鞆之浦的多層文化。比較拜殿正面與舞台開敞的柱間，可看出兩座木構的不同用途。', 'A Noh stage in a shrine to a sea deity reflects the breadth of Tomo’s culture. Compare the worship hall frontage with the open bays of the performance stage.'],
    route: [['鞆の浦バス停から後地1225の参道へ。', '從鞆之浦巴士站走向後地 1225 號參道。', 'Walk from the Tomonoura bus stop to the approach at 1225 Ushiroji.'], ['拝殿を参拝し、境内の能舞台を見る。', '先到拜殿參拜，再看境內能舞台。', 'Visit the worship hall, then find the Noh stage.'], ['参道に戻り、備後安国寺へ続ける。', '走回參道，接著前往備後安國寺。', 'Retrace the approach and continue to Bingo Ankokuji.']],
    question: ['能舞台はどんなところに注目するとよいですか？', '看能舞台時可留意什麼？', 'What should I look for at the Noh stage?'],
    answer: ['柱と屋根で区切る開いた舞台の形です。拝殿の閉じた正面と比べると用途の違いが伝わります。', '看柱與屋頂界定的開敞舞台，再與拜殿正面比較，兩者的用途更清楚。', 'Look at the open performance space defined by posts and roof. Compare it with the enclosed frontage of the worship hall.'],
  },
  'bingo-ankokuji-temple': {
    context: ['釈迦堂と仏像は中世の鞆を伝える文化財です。海辺から少し内側にある庭では、水を使わず組んだ石と低い地面が、堂の重い屋根を引き立てます。', '釋迦堂與佛像保留了中世紀鞆之浦的文化。離海岸稍遠的庭園不用水景，低矮石組更襯出殿堂厚重的屋頂。', 'The Shaka Hall and sculptures preserve traces of medieval Tomo. Inland from the water, dry stone groupings and a low garden plane set off the hall’s substantial roof.'],
    route: [['安国寺バス停から後地990-1へ。', '從安國寺巴士站走到後地 990-1 號。', 'Walk from the Ankokuji bus stop to 990-1 Ushiroji.'], ['釈迦堂の軒から庭の石組みに目を移す。', '從釋迦堂屋簷看到庭園石組。', 'Move from the hall’s eaves to the rock arrangements.'], ['境内を出て、沼名前神社か港町へ向かう。', '離開寺院後可繼續走往沼名前神社或港町。', 'Leave the grounds for Nunakuma Shrine or the harbour streets.']],
    question: ['福山駅からは鞆港まで乗る必要がありますか？', '從福山站出發要坐到鞆港嗎？', 'Should I stay on the bus until Tomoko?'],
    answer: ['備後安国寺へは「安国寺」停留所が近く、下車後約3分です。', '備後安國寺靠近「安國寺」站，下車步行約 3 分鐘。', 'Use the Ankokuji stop for the temple. It is about three minutes away on foot.'],
  },
  'renjuku-kan-chazan-residence': {
    context: ['講堂の近くに寮舎と居宅があり、学ぶ時間と生活が同じ敷地にありました。水路、菜園、養魚池の配置も、講義だけで終わらない学びの場だったことを伝えます。', '講堂附近就是宿舍與居宅，學習與生活共用這片院落。水道、菜園和養魚池的配置，也呈現課堂以外的日常。', 'Dormitories and living quarters stood close to the lecture hall. The channel, vegetable garden and fish pond show the daily life that took place alongside formal study.'],
    route: [['神辺駅から川北の史跡へ歩く。', '從神邊站步行前往川北史跡。', 'Walk from Kannabe Station to the Kawakita historic site.'], ['公開範囲で講堂と水路を見比べる。', '在開放範圍比較講堂與水道。', 'Compare the hall and channel along the open route.'], ['係員の案内で生活空間を見て、街道へ戻る。', '依現場人員指引看生活空間，再回到街道。', 'Follow the guide’s directions around the living spaces, then return to the historic road.']],
    question: ['平日に個人で見学できますか？', '平日個人可以參觀嗎？', 'Can an individual visit on a weekday?'],
    answer: ['平日の見学は1週間前までに予約が必要で、有料です。土日祝は個人見学が無料です。', '平日須提前一週預約，並收費。週末及國定假日個人參觀免費。', 'Weekday visits are paid and must be reserved a week ahead. Individual visits on weekends and holidays are free.'],
  },
  'shinichi-history-folklore-museum': {
    context: ['新市の織物文化を知るには、完成した布の模様から製造の順序へさかのぼるのが分かりやすい見方です。考古・民俗資料も合わせて見ると、地域の暮らしの中で織物が占めた位置が見えてきます。', '理解新市織物，可先看成品圖案，再回頭追製程。接著看考古與民俗展品，便能把織造放回地方生活的脈絡。', 'Work backwards from the finished pattern to the manufacturing process to understand Shinichi’s textile culture. The archaeology and folk displays put weaving in the context of local life.'],
    route: [['新市駅から新市916の博物館へ。', '從新市站走到新市 916 號博物館。', 'Walk from Shinichi Station to the museum at 916 Shinichi.'], ['備後絣の模様と製造工程を続けて観察。', '連著看備後絣成品與製造過程。', 'Compare finished Bingo kasuri with the production displays.'], ['地域資料を見てから駅か次の神社へ向かう。', '看完地方文物後，返回車站或前往下一座神社。', 'Finish with the regional collections, then head back to the station or onwards to a shrine.']],
    question: ['企画展もすべて無料ですか？', '特展也都免費嗎？', 'Are all special exhibitions free?'],
    answer: ['通常の入館は無料です。特別展には別料金が設定されることがあります。', '一般入館免費。部分特展會另行收費。', 'General admission is free. Some special exhibitions may have a separate charge.'],
  },
  'susanoo-shrine': {
    context: ['相方城から移された門は、神社の参道に城郭の建築を残しています。通り側から門の屋根を見て、境内では市指定文化財の本地堂と見比べると、用途の違う二つの建物が見えてきます。', '由相方城移建的門，讓神社參道保留了城郭建築。先看路旁城門屋頂，再到境內比較列為市文化財的本地堂。', 'The relocated Sagata Castle gate brings castle architecture to a shrine approach. Examine its roof from the roadside area, then compare it with the city-designated Honjidō inside.'],
    route: [['上戸手駅から戸手1-1へ。', '從上戶手站步行到戶手 1-1。', 'Walk from Kamitode Station to 1-1 Tode.'], ['県道側の門を境内の安全な場所から見る。', '從境內安全位置觀察縣道旁的城門。', 'See the roadside gate from a safe spot inside the grounds.'], ['本地堂を探し、参道から上戸手駅方面へ戻る。', '找本地堂，再沿參道回上戶手站方向。', 'Find the Honjidō, then retrace the approach towards Kamitode Station.']],
    question: ['吉備津神社と同じ駅で下車しますか？', '和吉備津神社在同一站下車嗎？', 'Does Kibitsu Shrine use the same train stop?'],
    answer: ['素盞嗚神社は上戸手駅、備後一宮吉備津神社は新市駅が最寄りです。', '素盞嗚神社最近是上戶手站；備後一宮吉備津神社最近是新市站。', 'Use Kamitode for Susanoo Shrine and Shinichi for Bingo Ichinomiya Kibitsu Shrine.'],
  },
};

export function guideDetail(slug: string, locale: Locale) {
  const detail = details[slug];
  if (!detail) throw new Error(`Missing visitor guide details for ${slug}`);
  const index = locale === 'ja' ? 0 : locale === 'zh' ? 1 : 2;
  return {
    context: detail.context[index],
    route: detail.route.map(step => step[index]),
    question: detail.question[index],
    answer: detail.answer[index],
  };
}
