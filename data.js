/* كلمات المنهج — English with Farid
   كل سنة: g, name, stage, sets[ {n, icon, words[ {en, ar, ex, exAr, lp?} ]} ]
   lp:1 = الملفات الصوتية في الفولدرات القديمة audio/w|ex|ar */
const YEARS=[
{g:1,name:"أولى ابتدائي",stage:"المرحلة الابتدائية",sets:[
 {n:"في المدرسة",icon:"🎒",words:[
  {en:"school",ar:"المدرسة",ex:"I go to school every day.",exAr:"بروح المدرسة كل يوم.",lp:1},
  {en:"teacher",ar:"المستر / المدرسة",ex:"My teacher is very kind.",exAr:"المستر بتاعي طيب جدًا.",lp:1},
  {en:"book",ar:"الكتاب",ex:"This is my English book.",exAr:"ده كتاب الإنجليزي بتاعي.",lp:1},
  {en:"pen",ar:"القلم الجاف",ex:"I write with a pen.",exAr:"أنا بكتب بالقلم الجاف.",lp:1},
  {en:"pencil",ar:"القلم الرصاص",ex:"My pencil is short.",exAr:"القلم الرصاص بتاعي قصير.",lp:1},
  {en:"bag",ar:"الشنطة",ex:"My bag is heavy today.",exAr:"شنطتي تقيلة النهاردة.",lp:1},
  {en:"desk",ar:"المكتب",ex:"My desk is near the window.",exAr:"مكتبي جنب الشباك.",lp:1},
  {en:"chair",ar:"الكرسي",ex:"Sit on the chair, please.",exAr:"اقعد على الكرسي لو سمحت.",lp:1}
 ]},
 {n:"العيلة والبيت",icon:"🏠",words:[
  {en:"mother",ar:"ماما / الأم",ex:"My mother cooks very well.",exAr:"ماما بتطبخ حلو أوي.",lp:1},
  {en:"father",ar:"بابا / الأب",ex:"My father works in a bank.",exAr:"بابا بيشتغل في بنك.",lp:1},
  {en:"sister",ar:"أختي",ex:"My sister is six years old.",exAr:"أختي عندها ست سنين.",lp:1},
  {en:"brother",ar:"أخويا",ex:"My brother plays football.",exAr:"أخويا بيلعب كورة.",lp:1},
  {en:"house",ar:"البيت",ex:"Our house is big.",exAr:"بيتنا كبير.",lp:1},
  {en:"door",ar:"الباب",ex:"Please close the door.",exAr:"اقفل الباب لو سمحت.",lp:1},
  {en:"window",ar:"الشباك",ex:"Open the window, please.",exAr:"افتح الشباك لو سمحت.",lp:1},
  {en:"bed",ar:"السرير",ex:"I sleep in my bed.",exAr:"أنا بنام على سريري.",lp:1}
 ]},
 {n:"الحيوانات",icon:"🐈",words:[
  {en:"cat",ar:"القطة",ex:"The cat is under the table.",exAr:"القطة تحت الترابيزة.",lp:1},
  {en:"dog",ar:"الكلب",ex:"The dog is very big.",exAr:"الكلب كبير أوي.",lp:1},
  {en:"bird",ar:"العصفورة",ex:"The bird can fly.",exAr:"العصفورة بتعرف تطير.",lp:1},
  {en:"fish",ar:"السمكة",ex:"The fish lives in water.",exAr:"السمكة بتعيش في المية.",lp:1},
  {en:"cow",ar:"البقرة",ex:"The cow gives us milk.",exAr:"البقرة بتدينا لبن.",lp:1},
  {en:"duck",ar:"البطة",ex:"The duck can swim.",exAr:"البطة بتعرف تعوم.",lp:1},
  {en:"horse",ar:"الحصان",ex:"The horse runs fast.",exAr:"الحصان بيجري بسرعة.",lp:1},
  {en:"rabbit",ar:"الأرنب",ex:"The rabbit likes carrots.",exAr:"الأرنب بيحب الجزر.",lp:1}
 ]},
 {n:"جسمي",icon:"🧍",words:[
  {en:"hand",ar:"اليد",ex:"My hands are clean.",exAr:"إيديا نضيفة."},
  {en:"head",ar:"الراس",ex:"My head hurts.",exAr:"دماغي بتوجعني."},
  {en:"eye",ar:"العين",ex:"I see with my eyes.",exAr:"أنا بشوف بعيني."},
  {en:"ear",ar:"الودن",ex:"I hear with my ears.",exAr:"بسمع بوداني."},
  {en:"nose",ar:"المناخير",ex:"My nose is small.",exAr:"مناخيري صغيرة."},
  {en:"mouth",ar:"البق",ex:"Open your mouth, please.",exAr:"افتح بقك، لو سمحت."},
  {en:"foot",ar:"الرجل",ex:"My foot is cold.",exAr:"رجلي ساقعة."},
  {en:"hair",ar:"الشعر",ex:"Her hair is long.",exAr:"شعرها طويل."}
 ]}
]},
{g:2,name:"تانية ابتدائي",stage:"المرحلة الابتدائية",sets:[
 {n:"الأكل والشرب",icon:"🍞",words:[
  {en:"bread",ar:"العيش",ex:"I eat bread every morning.",exAr:"بكل عيش كل صباح."},
  {en:"milk",ar:"اللبن",ex:"I drink milk at night.",exAr:"بشرب لبن بالليل."},
  {en:"water",ar:"الميّة",ex:"Drink water every day.",exAr:"اشرب ميّة كل يوم."},
  {en:"egg",ar:"البيضة",ex:"I eat one egg for breakfast.",exAr:"بفطر بيضة."},
  {en:"rice",ar:"الرز",ex:"We eat rice for lunch.",exAr:"بنتغدى رز."},
  {en:"apple",ar:"التفاحة",ex:"This apple is red.",exAr:"التفاحة دي حمرا."},
  {en:"banana",ar:"الموزة",ex:"The banana is sweet.",exAr:"الموزة حلوة."},
  {en:"cake",ar:"الكيكة",ex:"My mother makes a cake.",exAr:"أمي بتعمل كيكة."}
 ]},
 {n:"الهدوم",icon:"👕",words:[
  {en:"shirt",ar:"القميص",ex:"My shirt is blue.",exAr:"قميصي أزرق."},
  {en:"shoe",ar:"الجزمة",ex:"My shoe is new.",exAr:"جزمتي جديدة."},
  {en:"sock",ar:"الشراب",ex:"I wear white socks.",exAr:"بلبس شراب أبيض."},
  {en:"hat",ar:"الطاقية",ex:"He wears a black hat.",exAr:"هو لابس طاقية سودا."},
  {en:"dress",ar:"الفستان",ex:"Her dress is pretty.",exAr:"فستانها حلو."},
  {en:"trousers",ar:"البنطلون",ex:"My trousers are long.",exAr:"البنطلون بتاعي طويل."},
  {en:"jacket",ar:"الجاكيت",ex:"I wear a jacket in winter.",exAr:"بلبس جاكيت في الشتا."},
  {en:"coat",ar:"البالطو",ex:"The coat is warm.",exAr:"البالطو دافي."}
 ]},
 {n:"أوضة البيت",icon:"🛋",words:[
  {en:"room",ar:"الأوضة",ex:"My room is clean.",exAr:"أوضتي نضيفة."},
  {en:"kitchen",ar:"المطبخ",ex:"My mother is in the kitchen.",exAr:"أمي في المطبخ."},
  {en:"table",ar:"الترابيزة",ex:"The book is on the table.",exAr:"الكتاب على الترابيزة."},
  {en:"box",ar:"العلبة",ex:"The toys are in the box.",exAr:"اللعب في العلبة."},
  {en:"key",ar:"المفتاح",ex:"This is my house key.",exAr:"ده مفتاح بيتنا."},
  {en:"lamp",ar:"اللمبة",ex:"Turn on the lamp.",exAr:"ولّع اللمبة."},
  {en:"wall",ar:"الحيطة",ex:"The picture is on the wall.",exAr:"الصورة على الحيطة."},
  {en:"floor",ar:"الأرضية",ex:"The floor is cold.",exAr:"الأرضية ساقعة."}
 ]},
 {n:"لعب وأفعال",icon:"⚽",words:[
  {en:"ball",ar:"الكورة",ex:"I play with the ball.",exAr:"بلعب بالكورة."},
  {en:"toy",ar:"اللعبة",ex:"This toy is for my sister.",exAr:"اللعبة دي لأختي."},
  {en:"doll",ar:"العروسة",ex:"She has a new doll.",exAr:"عندها عروسة جديدة."},
  {en:"bike",ar:"العجلة",ex:"I ride my bike.",exAr:"بركب العجلة بتاعتي."},
  {en:"play",ar:"يلعب",ex:"We play in the park.",exAr:"بنلعب في الجنينة."},
  {en:"run",ar:"يجري",ex:"I run very fast.",exAr:"بجري بسرعة."},
  {en:"jump",ar:"ينط",ex:"The cat can jump.",exAr:"القطة بتعرف تنط."},
  {en:"swim",ar:"يعوم",ex:"Fish swim in water.",exAr:"السمك بيعوم في الميّة."}
 ]}
]},
{g:3,name:"تالتة ابتدائي",stage:"المرحلة الابتدائية",sets:[
 {n:"أيام ووقت",icon:"🕐",words:[
  {en:"day",ar:"اليوم",ex:"I read every day.",exAr:"بقرا كل يوم."},
  {en:"week",ar:"الأسبوع",ex:"There are seven days in a week.",exAr:"الأسبوع فيه سبع أيام."},
  {en:"month",ar:"الشهر",ex:"This month is May.",exAr:"الشهر ده مايو."},
  {en:"year",ar:"السنة",ex:"A year has twelve months.",exAr:"السنة فيها اتناشر شهر."},
  {en:"morning",ar:"الصبح",ex:"I wake up in the morning.",exAr:"بصحى الصبح."},
  {en:"night",ar:"الليل",ex:"We sleep at night.",exAr:"بنام بالليل."},
  {en:"clock",ar:"الساعة",ex:"The clock is on the wall.",exAr:"الساعة على الحيطة."},
  {en:"time",ar:"الوقت",ex:"It is time for school.",exAr:"ده وقت المدرسة."}
 ]},
 {n:"الجو والفصول",icon:"☀",words:[
  {en:"sun",ar:"الشمس",ex:"The sun is very hot.",exAr:"الشمس حر جدًا."},
  {en:"rain",ar:"المطر",ex:"The rain is heavy today.",exAr:"المطر غزير النهاردة."},
  {en:"wind",ar:"الهوا",ex:"The wind is strong.",exAr:"الهوا شديد."},
  {en:"cloud",ar:"السحابة",ex:"There is one cloud in the sky.",exAr:"فيه سحابة في السما."},
  {en:"hot",ar:"حر",ex:"It is hot in summer.",exAr:"الجو حر في الصيف."},
  {en:"cold",ar:"ساقع",ex:"The water is cold.",exAr:"الميّة ساقعة."},
  {en:"summer",ar:"الصيف",ex:"We swim in summer.",exAr:"بنعوم في الصيف."},
  {en:"winter",ar:"الشتا",ex:"Winter is cold.",exAr:"الشتا برد."}
 ]},
 {n:"أماكن في البلد",icon:"🏙",words:[
  {en:"shop",ar:"الدكان",ex:"The shop is near my house.",exAr:"الدكان جنب بيتنا."},
  {en:"street",ar:"الشارع",ex:"The street is wide.",exAr:"الشارع واسع."},
  {en:"park",ar:"الجنينة",ex:"We walk in the park.",exAr:"بنتمشى في الجنينة."},
  {en:"market",ar:"السوق",ex:"My mother goes to the market.",exAr:"أمي بتروح السوق."},
  {en:"hospital",ar:"المستشفى",ex:"The doctor works in the hospital.",exAr:"الدكتور بيشتغل في المستشفى."},
  {en:"bus",ar:"الأتوبيس",ex:"I go to school by bus.",exAr:"بروح المدرسة بالأتوبيس."},
  {en:"car",ar:"العربية",ex:"My father has a car.",exAr:"بابا عنده عربية."},
  {en:"farm",ar:"المزرعة",ex:"The farmer works on the farm.",exAr:"الفلاح بيشتغل في المزرعة."}
 ]},
 {n:"أفعال كل يوم",icon:"✍",words:[
  {en:"eat",ar:"ياكل",ex:"I eat lunch at two.",exAr:"بتغدى الساعة اتنين."},
  {en:"drink",ar:"يشرب",ex:"She drinks water.",exAr:"هي بتشرب ميّة."},
  {en:"sleep",ar:"ينام",ex:"The baby sleeps a lot.",exAr:"البيبي بينام كتير."},
  {en:"read",ar:"يقرا",ex:"I read a book every night.",exAr:"بقرا كتاب كل ليلة."},
  {en:"write",ar:"يكتب",ex:"I write my name.",exAr:"بكتب اسمي."},
  {en:"wash",ar:"يغسل",ex:"Wash your face.",exAr:"اغسل وشك."},
  {en:"open",ar:"يفتح",ex:"Open the door, please.",exAr:"افتح الباب، لو سمحت."},
  {en:"close",ar:"يقفل",ex:"Close the window, please.",exAr:"اقفل الشباك، لو سمحت."}
 ]}
]},
{g:4,name:"رابعة ابتدائي",stage:"المرحلة الابتدائية",sets:[
 {n:"شغل الناس",icon:"👷",words:[
  {en:"doctor",ar:"الدكتور",ex:"The doctor helps sick people.",exAr:"الدكتور بيساعد المرضى."},
  {en:"nurse",ar:"الممرضة",ex:"The nurse is in the hospital.",exAr:"الممرضة في المستشفى."},
  {en:"farmer",ar:"الفلاح",ex:"The farmer has a big farm.",exAr:"الفلاح عنده مزرعة كبيرة."},
  {en:"driver",ar:"السواق",ex:"The bus driver is my uncle.",exAr:"سواق الأتوبيس عمي."},
  {en:"engineer",ar:"المهندس",ex:"My father is an engineer.",exAr:"بابا مهندس."},
  {en:"police",ar:"الشرطي",ex:"The police officer helps us.",exAr:"الشرطي بيساعدنا."},
  {en:"cook",ar:"الطباخ",ex:"The cook makes good food.",exAr:"الطباخ بيعمل أكل حلو."},
  {en:"seller",ar:"البياع",ex:"The seller works in a shop.",exAr:"البياع بيشتغل في دكان."}
 ]},
 {n:"المواصلات",icon:"🚌",words:[
  {en:"train",ar:"القطر",ex:"The train is fast.",exAr:"القطر سريع."},
  {en:"plane",ar:"الطيارة",ex:"The plane flies high.",exAr:"الطيارة بتطير عالي."},
  {en:"ship",ar:"المركب",ex:"The ship is in the sea.",exAr:"المركب في البحر."},
  {en:"taxi",ar:"التاكسي",ex:"We take a taxi to the station.",exAr:"بناخد تاكسي للمحطة."},
  {en:"road",ar:"الطريق",ex:"The road is long.",exAr:"الطريق طويل."},
  {en:"ticket",ar:"التذكرة",ex:"I have a train ticket.",exAr:"عندي تذكرة قطر."},
  {en:"station",ar:"المحطة",ex:"The bus stops at the station.",exAr:"الأتوبيس بيقف في المحطة."},
  {en:"airport",ar:"المطار",ex:"The plane is at the airport.",exAr:"الطيارة في المطار."}
 ]},
 {n:"مواد دراسية",icon:"📚",words:[
  {en:"English",ar:"الإنجليزي",ex:"I like English very much.",exAr:"أنا بحب الإنجليزي جدًا."},
  {en:"Arabic",ar:"العربي",ex:"Arabic is my first language.",exAr:"العربي لغتي الأولى."},
  {en:"maths",ar:"الحساب",ex:"Maths is easy for me.",exAr:"الحساب ساهل عندي."},
  {en:"science",ar:"العلوم",ex:"We do science in the lab.",exAr:"بنعمل العلوم في المعمل."},
  {en:"history",ar:"التاريخ",ex:"History is interesting.",exAr:"التاريخ مشوّق."},
  {en:"art",ar:"الرسم",ex:"I draw in the art class.",exAr:"برسم في حصة الرسم."},
  {en:"music",ar:"الموسيقى",ex:"She likes music.",exAr:"هي بتحب الموسيقى."},
  {en:"sport",ar:"الرياضة",ex:"We play sport at school.",exAr:"بنلعب رياضة في المدرسة."}
 ]},
 {n:"إحساس وشكل",icon:"😊",words:[
  {en:"happy",ar:"مبسوط",ex:"I am happy today.",exAr:"أنا مبسوط النهاردة."},
  {en:"sad",ar:"زعلان",ex:"She is sad today.",exAr:"هي زعلانة النهاردة."},
  {en:"tired",ar:"تعبان",ex:"I am tired after school.",exAr:"أنا تعبان بعد المدرسة."},
  {en:"hungry",ar:"جعان",ex:"The baby is hungry.",exAr:"البيبي جعان."},
  {en:"thirsty",ar:"عطشان",ex:"I am thirsty.",exAr:"أنا عطشان."},
  {en:"big",ar:"كبير",ex:"My school is big.",exAr:"مدرستي كبيرة."},
  {en:"small",ar:"صغير",ex:"My room is small.",exAr:"أوضتي صغيرة."},
  {en:"clean",ar:"نضيف",ex:"My hands are clean.",exAr:"إيديا نضيفة."}
 ]}
]}
];
