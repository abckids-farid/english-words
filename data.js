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
]},
{g:5,name:"خامسة ابتدائي",stage:"المرحلة الابتدائية",sets:[
 {n:"الطبيعة",icon:"🌳",words:[
  {en:"river",ar:"النهر",ex:"The Nile is a long river.",exAr:"النيل نهر طويل."},
  {en:"sea",ar:"البحر",ex:"We swim in the sea.",exAr:"بنعوم في البحر."},
  {en:"mountain",ar:"الجبل",ex:"The mountain is very high.",exAr:"الجبل عالي جدًا."},
  {en:"tree",ar:"الشجرة",ex:"The tree is green.",exAr:"الشجرة خضرا."},
  {en:"flower",ar:"الزهرة",ex:"This flower is yellow.",exAr:"الزهرة دي صفرا."},
  {en:"grass",ar:"النجيلة",ex:"The children sit on the grass.",exAr:"الأطفال بيقعدوا على النجيلة."},
  {en:"stone",ar:"الحجر",ex:"The stone is heavy.",exAr:"الحجر تقيل."},
  {en:"sky",ar:"السما",ex:"The sky is blue today.",exAr:"السما زرقا النهاردة."},
  {en:"forest",ar:"الغابة",ex:"The forest is very big.",exAr:"الغابة كبيرة جدًا."},
  {en:"island",ar:"الجزيرة",ex:"We go to a small island.",exAr:"بنروح جزيرة صغيرة."}
 ]},
 {n:"الصحة",icon:"🩺",words:[
  {en:"sick",ar:"عيان",ex:"My brother is sick today.",exAr:"أخويا عيان النهاردة."},
  {en:"medicine",ar:"الدوا",ex:"Take your medicine after food.",exAr:"خد دواك بعد الأكل."},
  {en:"tooth",ar:"الضرس",ex:"My tooth hurts.",exAr:"ضرسي بيوجعني."},
  {en:"dentist",ar:"دكتور الأسنان",ex:"I go to the dentist.",exAr:"بروح لدكتور الأسنان."},
  {en:"exercise",ar:"التمرين",ex:"Exercise is good for you.",exAr:"التمرين مفيد ليك."},
  {en:"rest",ar:"الراحة",ex:"You need some rest.",exAr:"محتاج شوية راحة."},
  {en:"pain",ar:"الوجع",ex:"I have pain in my back.",exAr:"عندي وجع في ضهري."},
  {en:"strong",ar:"قوي",ex:"My father is strong.",exAr:"بابا قوي."},
  {en:"healthy",ar:"صحيح",ex:"Vegetables keep me healthy.",exAr:"الخضار بتخليني صحيح."},
  {en:"hurt",ar:"يوجع",ex:"My leg hurts.",exAr:"رجلي بتوجعني."}
 ]},
 {n:"أفعال أكتر",icon:"🤝",words:[
  {en:"help",ar:"يساعد",ex:"I help my mother at home.",exAr:"بساعد أمي في البيت."},
  {en:"listen",ar:"يستمع",ex:"Listen to the teacher.",exAr:"استمع للمستر."},
  {en:"speak",ar:"يتكلم",ex:"I speak English at school.",exAr:"بتكلم إنجليزي في المدرسة."},
  {en:"think",ar:"يفكر",ex:"I think this is easy.",exAr:"أنا شايف ده ساهل."},
  {en:"buy",ar:"يشتري",ex:"My father buys fruit.",exAr:"بابا بيشتري فاكهة."},
  {en:"sell",ar:"يبيع",ex:"They sell bread in the shop.",exAr:"بيبيعوا عيش في الدكان."},
  {en:"give",ar:"يدّي",ex:"Give me the pen, please.",exAr:"اديني القلم، لو سمحت."},
  {en:"take",ar:"ياخد",ex:"Take your bag with you.",exAr:"خد شنطتك معاك."},
  {en:"choose",ar:"يختار",ex:"Choose a book, please.",exAr:"اختار كتاب، لو سمحت."},
  {en:"build",ar:"يبني",ex:"We build a small house.",exAr:"بنبني بيت صغير."}
 ]},
 {n:"وصف",icon:"📏",words:[
  {en:"long",ar:"طويل",ex:"The street is long.",exAr:"الشارع طويل."},
  {en:"short",ar:"قصير",ex:"My hair is short.",exAr:"شعري قصير."},
  {en:"fast",ar:"سريع",ex:"The car is very fast.",exAr:"العربية سريعة جدًا."},
  {en:"slow",ar:"بطيء",ex:"The old bus is slow.",exAr:"الأتوبيس القديم بطيء."},
  {en:"easy",ar:"ساهل",ex:"The test is easy.",exAr:"الامتحان ساهل."},
  {en:"hard",ar:"صعب",ex:"This question is hard.",exAr:"السؤال ده صعب."},
  {en:"new",ar:"جديد",ex:"I have a new book.",exAr:"عندي كتاب جديد."},
  {en:"old",ar:"قديم",ex:"My bike is old.",exAr:"عجلتي قديمة."},
  {en:"heavy",ar:"تقيل",ex:"The bag is heavy.",exAr:"الشنطة تقيلة."},
  {en:"light",ar:"خفيف",ex:"The box is light.",exAr:"العلبة خفيفة."}
 ]},
 {n:"البيت والأثاث",icon:"🛋",words:[
  {en:"fridge",ar:"التلاجة",ex:"The milk is in the fridge.",exAr:"اللبن في التلاجة."},
  {en:"sofa",ar:"الكنبة",ex:"We sit on the sofa.",exAr:"بنقعد على الكنبة."},
  {en:"curtain",ar:"الستارة",ex:"Close the curtain, please.",exAr:"اقفل الستارة، لو سمحت."},
  {en:"mirror",ar:"المراية",ex:"I look in the mirror.",exAr:"ببص في المراية."},
  {en:"cupboard",ar:"الدولاب",ex:"My clothes are in the cupboard.",exAr:"هدومي في الدولاب."},
  {en:"blanket",ar:"البطانية",ex:"The blanket is warm.",exAr:"البطانية دافية."},
  {en:"towel",ar:"الفوطة",ex:"I dry my hands with a towel.",exAr:"بنشف إيديا بالفوطة."},
  {en:"plate",ar:"الطبق",ex:"The plate is clean.",exAr:"الطبق نضيف."},
  {en:"spoon",ar:"المعلقة",ex:"I eat rice with a spoon.",exAr:"بكل الرز بالمعلقة."},
  {en:"fork",ar:"الشوكة",ex:"Use a fork, please.",exAr:"استخدم الشوكة، لو سمحت."}
 ]},
 {n:"المدرسة والحصة",icon:"📚",words:[
  {en:"lesson",ar:"الدرس",ex:"The lesson is easy.",exAr:"الدرس ساهل."},
  {en:"homework",ar:"الواجب",ex:"I do my homework at night.",exAr:"بعمل واجبي بالليل."},
  {en:"exam",ar:"الامتحان",ex:"The exam is next week.",exAr:"الامتحان الأسبوع الجاي."},
  {en:"notebook",ar:"الكشكول",ex:"Write in your notebook.",exAr:"اكتب في كشكولك."},
  {en:"ruler",ar:"المسطرة",ex:"My ruler is long.",exAr:"مسطرتي طويلة."},
  {en:"eraser",ar:"الأستيكة",ex:"Can I use your eraser?",exAr:"أقدر أستخدم الأستيكة بتاعتك؟"},
  {en:"board",ar:"السبورة",ex:"Look at the board.",exAr:"بص على السبورة."},
  {en:"classroom",ar:"الفصل",ex:"Our classroom is big.",exAr:"فصلنا كبير."},
  {en:"library",ar:"المكتبة",ex:"I read in the library.",exAr:"بقرا في المكتبة."},
  {en:"break",ar:"الفسحة",ex:"We play at break.",exAr:"بنلعب في الفسحة."}
 ]},
 {n:"الوقت والروتين",icon:"⏰",words:[
  {en:"early",ar:"بدري",ex:"I wake up early.",exAr:"بصحى بدري."},
  {en:"late",ar:"متأخر",ex:"The bus is late.",exAr:"الأتوبيس متأخر."},
  {en:"always",ar:"دايمًا",ex:"I always drink milk.",exAr:"أنا دايمًا بشرب لبن."},
  {en:"never",ar:"أبدًا",ex:"He never eats fish.",exAr:"هو أبدًا ما بياكل سمك."},
  {en:"sometimes",ar:"أحيانًا",ex:"Sometimes I walk to school.",exAr:"أحيانًا بمشي للمدرسة."},
  {en:"today",ar:"النهاردة",ex:"Today is Friday.",exAr:"النهاردة الجمعة."},
  {en:"tomorrow",ar:"بكرة",ex:"We have a test tomorrow.",exAr:"عندنا امتحان بكرة."},
  {en:"yesterday",ar:"إمبارح",ex:"Yesterday was hot.",exAr:"إمبارح كان حر."},
  {en:"soon",ar:"قريب",ex:"The bus comes soon.",exAr:"الأتوبيس بييجي قريب."},
  {en:"wait",ar:"يستنى",ex:"Wait for me, please.",exAr:"استنيني، لو سمحت."}
 ]},
 {n:"المدينة والخدمات",icon:"🏙",words:[
  {en:"bank",ar:"البنك",ex:"My father works in a bank.",exAr:"بابا بيشتغل في بنك."},
  {en:"bakery",ar:"الفرن",ex:"We buy bread from the bakery.",exAr:"بنشتري العيش من الفرن."},
  {en:"pharmacy",ar:"الصيدلية",ex:"The pharmacy is open.",exAr:"الصيدلية مفتوحة."},
  {en:"garage",ar:"الجراج",ex:"The car is in the garage.",exAr:"العربية في الجراج."},
  {en:"factory",ar:"المصنع",ex:"My uncle works in a factory.",exAr:"عمي بيشتغل في مصنع."},
  {en:"cinema",ar:"السينما",ex:"We watch a film at the cinema.",exAr:"بنشوف فيلم في السينما."},
  {en:"club",ar:"النادي",ex:"We swim at the club.",exAr:"بنعوم في النادي."},
  {en:"playground",ar:"الملعب",ex:"The children run in the playground.",exAr:"الأطفال بيجروا في الملعب."},
  {en:"bridge",ar:"الكوبري",ex:"We walk on the bridge.",exAr:"بنمشي على الكوبري."},
  {en:"tunnel",ar:"النفق",ex:"The train goes in a tunnel.",exAr:"القطر بيمشي في نفق."}
 ]},
 {n:"أفعال الحركة",icon:"🏃",words:[
  {en:"carry",ar:"يشيل",ex:"I carry my bag.",exAr:"بشيل شنطتي."},
  {en:"push",ar:"يزق",ex:"Push the door, please.",exAr:"زُق الباب، لو سمحت."},
  {en:"pull",ar:"يشد",ex:"Pull the rope.",exAr:"اشد الحبل."},
  {en:"throw",ar:"يرمي",ex:"Throw the ball to me.",exAr:"ارمي الكورة عليّا."},
  {en:"catch",ar:"يمسك",ex:"Catch the ball!",exAr:"امسك الكورة!"},
  {en:"climb",ar:"يطلع",ex:"We climb the mountain.",exAr:"بنطلع الجبل."},
  {en:"draw",ar:"يرسم",ex:"I draw a cat.",exAr:"برسم قطة."},
  {en:"sing",ar:"يغني",ex:"She sings a song.",exAr:"هي بتغني أغنية."},
  {en:"dance",ar:"يرقص",ex:"We dance at the party.",exAr:"بنرقص في الحفلة."},
  {en:"laugh",ar:"يضحك",ex:"The baby laughs.",exAr:"البيبي بيضحك."}
 ]},
 {n:"كلمات وصفية",icon:"🎨",words:[
  {en:"beautiful",ar:"جميل",ex:"The garden is beautiful.",exAr:"الجنينة جميلة."},
  {en:"quiet",ar:"هادي",ex:"The street is quiet.",exAr:"الشارع هادي."},
  {en:"loud",ar:"عالي",ex:"The music is loud.",exAr:"الموسيقى عالية."},
  {en:"dirty",ar:"وسخ",ex:"My shoes are dirty.",exAr:"جزمتي وسخة."},
  {en:"empty",ar:"فاضي",ex:"The box is empty.",exAr:"العلبة فاضية."},
  {en:"full",ar:"مليان",ex:"The bus is full.",exAr:"الأتوبيس مليان."},
  {en:"funny",ar:"مضحك",ex:"The story is funny.",exAr:"الحكاية مضحكة."},
  {en:"kind",ar:"طيب",ex:"My teacher is kind.",exAr:"المستر بتاعي طيب."},
  {en:"brave",ar:"شجاع",ex:"The boy is brave.",exAr:"الولد شجاع."},
  {en:"polite",ar:"مؤدب",ex:"Be polite, please.",exAr:"خليك مؤدب، لو سمحت."}
 ]}
]},
{g:6,name:"سادسة ابتدائي",stage:"المرحلة الابتدائية",sets:[
 {n:"السفر",icon:"✈",words:[
  {en:"travel",ar:"يسافر",ex:"We travel in summer.",exAr:"بنسافر في الصيف."},
  {en:"holiday",ar:"الأجازة",ex:"The holiday is next week.",exAr:"الأجازة الأسبوع الجاي."},
  {en:"hotel",ar:"الأوتيل",ex:"We sleep in a hotel.",exAr:"بننام في أوتيل."},
  {en:"beach",ar:"الشط",ex:"The beach is near the hotel.",exAr:"الشط جنب الأوتيل."},
  {en:"luggage",ar:"الشنط",ex:"My luggage is heavy.",exAr:"شنطي تقيلة."},
  {en:"map",ar:"الخريطة",ex:"Look at the map.",exAr:"بص على الخريطة."},
  {en:"camera",ar:"الكاميرا",ex:"He takes photos with his camera.",exAr:"بيصوّر بالكاميرا بتاعته."},
  {en:"passport",ar:"الباسبور",ex:"My passport is in the bag.",exAr:"الباسبور بتاعي في الشنطة."},
  {en:"journey",ar:"الرحلة",ex:"The journey is long.",exAr:"الرحلة طويلة."},
  {en:"suitcase",ar:"الشنطة الكبيرة",ex:"My suitcase is heavy.",exAr:"شنطتي تقيلة."}
 ]},
 {n:"التكنولوجيا",icon:"💻",words:[
  {en:"phone",ar:"الموبايل",ex:"My phone is new.",exAr:"موبايلي جديد."},
  {en:"computer",ar:"الكمبيوتر",ex:"I do my homework on the computer.",exAr:"بعمل واجبي على الكمبيوتر."},
  {en:"internet",ar:"النت",ex:"The internet is slow today.",exAr:"النت بطيء النهاردة."},
  {en:"message",ar:"الرسالة",ex:"I send a message to my friend.",exAr:"ببعت رسالة لصاحبي."},
  {en:"screen",ar:"الشاشة",ex:"The screen is big.",exAr:"الشاشة كبيرة."},
  {en:"video",ar:"الفيديو",ex:"We watch a video in class.",exAr:"بنشوف فيديو في الحصة."},
  {en:"password",ar:"الباسورد",ex:"Do not tell anyone your password.",exAr:"ماتقولش الباسورد لحد."},
  {en:"email",ar:"الإيميل",ex:"I check my email every day.",exAr:"بشيّك على الإيميل كل يوم."},
  {en:"website",ar:"الموقع",ex:"This website is useful.",exAr:"الموقع ده مفيد."},
  {en:"download",ar:"ينزّل",ex:"I download the video.",exAr:"بنزّل الفيديو."}
 ]},
 {n:"الرياضة",icon:"🏆",words:[
  {en:"football",ar:"الكورة",ex:"We play football after school.",exAr:"بنلعب كورة بعد المدرسة."},
  {en:"game",ar:"الماتش",ex:"The game starts at five.",exAr:"الماتش بيبدأ الساعة خمسة."},
  {en:"team",ar:"الفريق",ex:"My team has eleven players.",exAr:"فريقي فيه حداشر لاعب."},
  {en:"win",ar:"يكسب",ex:"Our team wins every week.",exAr:"فريقنا بيكسب كل أسبوع."},
  {en:"lose",ar:"يخسر",ex:"We do not like to lose.",exAr:"مش بنحب نخسر."},
  {en:"player",ar:"اللاعب",ex:"The player is very fast.",exAr:"اللاعب سريع جدًا."},
  {en:"match",ar:"المباراة",ex:"The match is on Friday.",exAr:"المباراة يوم الجمعة."},
  {en:"hobby",ar:"الهواية",ex:"Reading is my favourite hobby.",exAr:"القراية هوايتي المفضلة."},
  {en:"referee",ar:"الحكم",ex:"The referee is fair.",exAr:"الحكم عادل."},
  {en:"score",ar:"النتيجة",ex:"What is the score?",exAr:"إيه النتيجة؟"}
 ]},
 {n:"كلمات نافعة",icon:"💡",words:[
  {en:"important",ar:"مهم",ex:"English is important for work.",exAr:"الإنجليزي مهم للشغل."},
  {en:"difficult",ar:"صعب",ex:"This lesson is difficult.",exAr:"الدرس ده صعب."},
  {en:"question",ar:"سؤال",ex:"I have a question.",exAr:"عندي سؤال."},
  {en:"answer",ar:"الإجابة",ex:"Your answer is correct.",exAr:"إجابتك صح."},
  {en:"idea",ar:"الفكرة",ex:"That is a good idea.",exAr:"دي فكرة حلوة."},
  {en:"plan",ar:"الخطة",ex:"We have a plan for the trip.",exAr:"عندنا خطة للرحلة."},
  {en:"ready",ar:"جاهز",ex:"I am ready for the test.",exAr:"أنا جاهز للامتحان."},
  {en:"careful",ar:"حريص",ex:"Be careful on the road.",exAr:"خد بالك في الطريق."},
  {en:"decide",ar:"يقرر",ex:"I decide to go now.",exAr:"قررت أمشي دلوقتي."},
  {en:"explain",ar:"يشرح",ex:"Please explain the lesson.",exAr:"اشرح الدرس، لو سمحت."}
 ]},
 {n:"العمل والمال",icon:"💼",words:[
  {en:"job",ar:"الوظيفة",ex:"My father has a good job.",exAr:"بابا عنده وظيفة حلوة."},
  {en:"salary",ar:"المرتب",ex:"He gets his salary every month.",exAr:"بياخد مرتبه كل شهر."},
  {en:"money",ar:"الفلوس",ex:"I need some money.",exAr:"محتاج شوية فلوس."},
  {en:"price",ar:"السعر",ex:"What is the price?",exAr:"إيه السعر؟"},
  {en:"cheap",ar:"رخيص",ex:"This bag is cheap.",exAr:"الشنطة دي رخيصة."},
  {en:"expensive",ar:"غالي",ex:"That phone is expensive.",exAr:"الموبايل ده غالي."},
  {en:"customer",ar:"الزبون",ex:"The customer wants bread.",exAr:"الزبون عايز عيش."},
  {en:"manager",ar:"المدير",ex:"The manager is in his office.",exAr:"المدير في مكتبه."},
  {en:"office",ar:"المكتب",ex:"Our office is small.",exAr:"مكتبنا صغير."},
  {en:"meeting",ar:"الاجتماع",ex:"The meeting is at ten.",exAr:"الاجتماع الساعة عشرة."}
 ]},
 {n:"البيئة",icon:"🌍",words:[
  {en:"environment",ar:"البيئة",ex:"We must keep the environment clean.",exAr:"لازم نحافظ على البيئة نضيفة."},
  {en:"pollution",ar:"التلوث",ex:"Pollution is a big problem.",exAr:"التلوث مشكلة كبيرة."},
  {en:"rubbish",ar:"الزبالة",ex:"Put the rubbish in the bin.",exAr:"حط الزبالة في السلة."},
  {en:"recycle",ar:"نعيد التدوير",ex:"We recycle paper.",exAr:"بنعيد تدوير الورق."},
  {en:"plastic",ar:"البلاستيك",ex:"Do not use plastic bags.",exAr:"ماتستخدمش شنط بلاستيك."},
  {en:"energy",ar:"الطاقة",ex:"The sun gives us energy.",exAr:"الشمس بتدينا طاقة."},
  {en:"save",ar:"يوفّر",ex:"Save water, please.",exAr:"وفّر الميّة، لو سمحت."},
  {en:"waste",ar:"يضيّع",ex:"Do not waste food.",exAr:"ماتضيعش الأكل."},
  {en:"protect",ar:"يحمي",ex:"We protect the animals.",exAr:"بنحمي الحيوانات."},
  {en:"planet",ar:"الكوكب",ex:"The earth is our planet.",exAr:"الأرض كوكبنا."}
 ]},
 {n:"أفعال متقدمة",icon:"⚡",words:[
  {en:"describe",ar:"يوصف",ex:"Describe your house.",exAr:"اوصف بيتك."},
  {en:"compare",ar:"يقارن",ex:"Compare the two books.",exAr:"قارن بين الكتابين."},
  {en:"improve",ar:"يحسّن",ex:"I improve my English.",exAr:"بحسّن إنجليزي."},
  {en:"prepare",ar:"يجهّز",ex:"I prepare my bag.",exAr:"بجهّز شنطتي."},
  {en:"arrive",ar:"يوصل",ex:"We arrive at nine.",exAr:"بنوصل الساعة تسعة."},
  {en:"leave",ar:"يمشي",ex:"We leave school at two.",exAr:"بنمشي من المدرسة الساعة اتنين."},
  {en:"return",ar:"يرجع",ex:"He returns at night.",exAr:"هو بيرجع بالليل."},
  {en:"follow",ar:"يتبع",ex:"Follow me, please.",exAr:"اتبعني، لو سمحت."},
  {en:"avoid",ar:"يتجنّب",ex:"Avoid the busy road.",exAr:"اتجنّب الطريق الزحمة."},
  {en:"allow",ar:"يسمح",ex:"My father allows me to go.",exAr:"بابا بيسمحلي أروح."}
 ]},
 {n:"صفات متقدمة",icon:"⭐",words:[
  {en:"possible",ar:"ممكن",ex:"It is possible to finish today.",exAr:"ممكن نخلص النهاردة."},
  {en:"impossible",ar:"مستحيل",ex:"This is impossible.",exAr:"ده مستحيل."},
  {en:"useful",ar:"مفيد",ex:"This book is useful.",exAr:"الكتاب ده مفيد."},
  {en:"dangerous",ar:"خطر",ex:"The road is dangerous.",exAr:"الطريق خطر."},
  {en:"safe",ar:"آمن",ex:"The place is safe.",exAr:"المكان آمن."},
  {en:"simple",ar:"بسيط",ex:"The idea is simple.",exAr:"الفكرة بسيطة."},
  {en:"modern",ar:"حديث",ex:"This phone is modern.",exAr:"الموبايل ده حديث."},
  {en:"ancient",ar:"قديم جدًا",ex:"The temple is ancient.",exAr:"المعبد قديم جدًا."},
  {en:"popular",ar:"منتشر",ex:"Football is popular in Egypt.",exAr:"الكورة منتشرة في مصر."},
  {en:"famous",ar:"مشهور",ex:"He is a famous player.",exAr:"هو لاعب مشهور."}
 ]},
 {n:"التواصل والرأي",icon:"💬",words:[
  {en:"opinion",ar:"الرأي",ex:"What is your opinion?",exAr:"إيه رأيك؟"},
  {en:"agree",ar:"يوافق",ex:"I agree with you.",exAr:"أنا موافقك."},
  {en:"disagree",ar:"يختلف",ex:"I disagree with this idea.",exAr:"أنا مختلف مع الفكرة دي."},
  {en:"discuss",ar:"يناقش",ex:"We discuss the lesson.",exAr:"بنناقش الدرس."},
  {en:"suggest",ar:"يقترح",ex:"I suggest this plan.",exAr:"أنا باقترح الخطة دي."},
  {en:"prefer",ar:"يفضّل",ex:"I prefer tea.",exAr:"أنا بفضّل الشاي."},
  {en:"promise",ar:"يوعد",ex:"I promise to help.",exAr:"بوعدك أساعد."},
  {en:"invite",ar:"يعزم",ex:"I invite my friends.",exAr:"بعزم أصحابي."},
  {en:"thank",ar:"يشكر",ex:"I thank my teacher.",exAr:"بشكر المستر."},
  {en:"apologize",ar:"يعتذر",ex:"I apologize for being late.",exAr:"أنا بعتذر إني اتأخرت."}
 ]},
 {n:"العلوم والطبيعة",icon:"🔭",words:[
  {en:"earth",ar:"الأرض",ex:"The earth goes round the sun.",exAr:"الأرض بتلف حوالين الشمس."},
  {en:"moon",ar:"القمر",ex:"The moon is bright.",exAr:"القمر منوّر."},
  {en:"star",ar:"النجمة",ex:"I see one star.",exAr:"شايف نجمة."},
  {en:"space",ar:"الفضاء",ex:"The rocket goes to space.",exAr:"الصاروخ بيروح الفضاء."},
  {en:"seed",ar:"البذرة",ex:"The seed grows fast.",exAr:"البذرة بتكبر بسرعة."},
  {en:"root",ar:"الجذر",ex:"The root is under the ground.",exAr:"الجذر تحت الأرض."},
  {en:"insect",ar:"الحشرة",ex:"This insect is small.",exAr:"الحشرة دي صغيرة."},
  {en:"weather",ar:"الجو",ex:"The weather is nice today.",exAr:"الجو حلو النهاردة."},
  {en:"temperature",ar:"الحرارة",ex:"The temperature is high.",exAr:"الحرارة عالية."},
  {en:"machine",ar:"الآلة",ex:"This machine is new.",exAr:"الآلة دي جديدة."}
 ]}
]}
];
