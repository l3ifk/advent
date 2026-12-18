/* Türchen-Daten. Antworten liegen nur als SHA-256-Hash vor.
   Neue Antworten hashen: python3 tools/make_hash.py <Antwort> ... */
window.ADVENT = {
  doors: [
  {
    day: 1,
    icon: "🎄",
    c1: "#0e3a2c", c2: "#1f6b4f", accent: "#b9e8c9",
    pattern: "stripes", tilt: -4,
    question: "Ich trage eine Krone, bin aber kein König. Ich habe Wurzeln, aber keine Blätter.",
    hint: "Du findest mich im Mund – aber ich bin kein Mensch.",
    explanation: "Zahnkrone und Zahnwurzel heißen so. Adel und Blätter sucht man an einem Zahn vergeblich.",
    reveal: "bmhhWg==",
    check: ["16137267935e2b6cb53f7b7be324b77f57ee71303bd43b9006b7606ae7758d7e", "6d42b576a2b59c87d8f14a4fda5dff1261c79623adf99f9c16583b332cdebb68", "e20793c522aa55c6debded449dd5efb81526eed02602fb7ed9f22a5d52c72081"]
  },
  {
    day: 2,
    icon: "🎁",
    c1: "#6b1220", c2: "#a52a3a", accent: "#ffd9de",
    pattern: "dots", tilt: 5,
    question: "Ich habe eine Nase, eine Zunge und eine Ferse, aber weder Kopf noch Fuß.",
    hint: "Du trägst mich am Fuß – und ich habe auch eine Sohle.",
    explanation: "Schuhnase, Schuhzunge und Ferse heißen so; ein Kopf und ein echter Fuß fehlen.",
    reveal: "aHVoY1M=",
    check: ["07d31623714b81407dc39558d755fca6a13083d37fbadbf8903f16d28e064880", "948be249ead3ef92a2dce0f3f2f2ef4bf7399509ce67bda92e710e19cee88e87", "ae64e6fd841ca23bad6819b89301cd99b13c3a821b31d9d641800072659598f6", "ebd24034df0a718dd0858c59feefc4b6adaf47cc36b1be87e311ce73a87141a3", "fc19fd71444317f867756f66cb23ab75b515bcd9ca9198a26484978a97052481"]
  },
  {
    day: 3,
    icon: "⭐",
    c1: "#1b2a55", c2: "#3a5aa8", accent: "#ffe9a8",
    pattern: "chevron", tilt: -3,
    question: "Ich habe Zähne, aber keinen Mund, und beiße doch ins Holz.",
    hint: "Ich liege in der Werkstatt und habe einen Griff.",
    explanation: "Die Zähne der Säge schneiden ins Holz – kauen kann sie nicht.",
    reveal: "ZWfDpFM=",
    check: ["2f0fe34bd13751b3133a5435dd486e5a3eafb51e3c419210d2ac681b5ea0e456", "7d9410a4aafb63c8b09dda239cafd0bc57bf081dfc0c30c1442f8f65b1c12f2c", "9c44ffe824ddee072f47b44f484efa6e5f0781fd541ffd86adcd3d67b7282c89", "ef949cc40059207df5f03a5d6b2a635a7fdb5ad0466ed565a2efcfad7a3e503b"]
  },
  {
    day: 4,
    icon: "🔔",
    c1: "#4a2c17", c2: "#8a5a2b", accent: "#ffe0a3",
    pattern: "snow", tilt: 4,
    question: "Ich habe einen Kopf, aber kein Gesicht. Man schlägt mich, damit ich singe.",
    hint: "Im Orchester und im Kindergarten bin ich zu Hause.",
    explanation: "Das Fell ist der Kopf der Trommel; geschlagen wird sie zum Klingen.",
    reveal: "bGVtbW9yVA==",
    check: ["78fd62eaa65024e1c8ea57a2e926a909cd6749a0326cd41af4f008f1c07eb480", "ec21341baab838b91c7e2370538d62297b1772b20513027eae75fdfa1d92befd"]
  },
  {
    day: 5,
    icon: "🕯️",
    c1: "#3b1f3f", c2: "#6f3b5e", accent: "#ffd9a3",
    pattern: "grid", tilt: -5,
    question: "Ich habe Tasten, aber kein Schloss. Ich habe Saiten, aber keine Federn.",
    hint: "Man sitzt davor auf einem Hocker und bewegt die Finger.",
    explanation: "Klaviertasten und -saiten: Ein Schloss zum Aufschließen und Federn zum Fliegen sucht man vergebens.",
    reveal: "cmVpdmFsSw==",
    check: ["11c0073be6cc9c0b76c925e64a7a9c878662d5c453de0b7f7f8cbcba56d045e9", "1d78e018e405ef26b7f7581336a2a4c556c3783eaa763978cbd7d2ddd0adb3ad"]
  },
  {
    day: 6,
    icon: "🦌",
    c1: "#2a1c14", c2: "#63402a", accent: "#f0c79a",
    pattern: "rays", tilt: 6,
    question: "Ich habe einen Henkel, aber keine Hand. Ich habe einen Schnabel, aber keinen Mund.",
    hint: "Ich stehe auf dem Tisch, wenn Kaffee oder Tee serviert wird.",
    explanation: "Henkel und Schnabel heißen so – eine Hand und einen Mund hat die Kanne trotzdem nicht.",
    reveal: "ZW5uYUs=",
    check: ["4de44be4f7af584aa9537ce94184c6f48361fe8171d9d15bfa5a37ef7fc47f10", "d0db885857236d0f17334c4ced8640fcb3b826b5b444676687526517b1339706", "ef3547d5275cda975199d56d0e1c95f82b74807c8a484caaaa42ef7687256224"]
  },
  {
    day: 7,
    icon: "⛄",
    c1: "#173a52", c2: "#2f6f8f", accent: "#d6f2ff",
    pattern: "waves", tilt: -4,
    question: "Ich habe einen Mund, aber keine Zähne, und fresse alles, was man mir gibt. Mein Bauch ist aus Stein.",
    hint: "Man sitzt im Winter gern davor.",
    explanation: "Die Feuerstelle ist der Mund, der Holz und Rauch verschlingt; der Kamin aus Stein hält die Glut.",
    reveal: "bmltYUs=",
    check: ["707055de5a11c8a04154bed93c3fd714a9a22fcdd370681bcfb5c372bcc59ea8", "a2acd099216d1d82264dc81a5650513209298eb42e197f2aa1f2ee90e426be49", "b6b8eae5972691b4b41d23b100bbde023a038068e56554cb538d988de9704b23"]
  },
  {
    day: 8,
    icon: "🍪",
    c1: "#5a3418", c2: "#94602c", accent: "#ffe2b0",
    pattern: "checks", tilt: 3,
    question: "Ich habe ein Haar aus Feuer und weine, während ich lebe.",
    hint: "Im Advent stehe ich auf dem Kranz.",
    explanation: "Der Docht ist das Haar, das Wachs tropft wie Tränen.",
    reveal: "ZXpyZUs=",
    check: ["43d7a174e17da8744d1776ddc65165015e43de2b1b798ac3a7ddde0ce85370d4", "7bbc3d430e14e3e05328a2c34b659c5027c4143ba884ddd6aa40bb249d5f899e", "8255d63d70b2814ed26496cb46d7acb4404330faa57f750e442a65403463383d"]
  },
  {
    day: 9,
    icon: "🧦",
    c1: "#6b1a2b", c2: "#a8373f", accent: "#ffd5d5",
    pattern: "stripes", tilt: -6,
    question: "Ich habe 64 Felder, aber keinen Bauernhof. Ich habe 32 Figuren, aber keine Menschen.",
    hint: "Man sitzt sich dabei gegenüber und zieht abwechselnd.",
    explanation: "Das Schachbrett hat 64 Felder und 32 Figuren; Bauernhöfe und Menschen sucht man vergebens.",
    reveal: "aGNhaGNT",
    check: ["2a7947e2691070a4d8796767b580c22127847914f941dbd6530676630f47ff49", "c65cf623361e7fd4516c85541a75bf7a40cd3cb6e26e8dca7af7547ef60b2e74", "ca4ef35c22f9baf1511a603e2293ff872c378f155de710323fab946ac53ebf41"]
  },
  {
    day: 10,
    icon: "🎅",
    c1: "#7a1524", c2: "#b32b35", accent: "#ffe4e4",
    pattern: "dots", tilt: 5,
    question: "Ich habe einen Kopf, aber kein Gesicht. Ich habe einen Schwanz, aber bin kein Tier. Ich steige in den Himmel, aber ich habe keine Flügel.",
    hint: "Kinder lassen mich an einer Schnur steigen.",
    explanation: "Der Drachen hat einen Kopf und einen Schwanz und steigt am Faden – Flügel braucht er nicht.",
    reveal: "bmVoY2FyRA==",
    check: ["4addb2791110e403d458977d8e4f3bc812de8d149e5a49f6f653564aa35ec27a", "be2659facbe7f1e10cb254f95e95900281e94bbfa5992695004b3affd5e48284"]
  },
  {
    day: 11,
    icon: "🤶",
    c1: "#5c2340", c2: "#963a63", accent: "#ffd7ec",
    pattern: "chevron", tilt: -3,
    question: "Ein Mann schiebt sein Auto bis vor ein Hotel und verliert dabei sein ganzes Vermögen. Wie kann das sein?",
    hint: "Es ist nur ein Spiel.",
    explanation: "Im Monopoly ist das Auto eine Spielfigur, das Hotel gehört einem Mitspieler – und das Spielgeld ist weg.",
    reveal: "eWxvcG9ub00=",
    check: ["cb3b5639a043f55b783e3f8fc58a2f6252db89b390a27c67ba199b6a897d0e30", "f57fdc060569f7ae615b7a3bf7f0d91157b58b9e4c6f9e32da463faccda2a7e0"]
  },
  {
    day: 12,
    icon: "🧝",
    c1: "#1f4030", c2: "#2f6b47", accent: "#d9f2b8",
    pattern: "snow", tilt: 4,
    question: "Ich komme immer näher, aber wenn du da bist, bin ich schon wieder weg.",
    hint: "Du sagst meinen Namen jeden Abend, bevor du schlafen gehst.",
    explanation: "Der Morgen ist immer der nächste Tag – sobald er da ist, ist er schon Gegenwart.",
    reveal: "bmVncm9N",
    check: ["eb0151501945676579bc62b124323bcd8a24151f5e30be60db312ccdf5ed9f15", "eb26d4fa531af429ed3f011d6a57fa3379590a5c83adcb93839e36cbe1599531"]
  },
  {
    day: 13,
    icon: "🍭",
    c1: "#7a2740", c2: "#c94a63", accent: "#ffdfe6",
    pattern: "grid", tilt: -5,
    question: "Ich habe keine Flügel, aber ich fliege. Ich habe keine Zähne, aber ich fresse Tage.",
    hint: "Man kann mich nicht anhalten, nur messen.",
    explanation: "Die Zeit vergeht wie im Flug und verschlingt Tage, Wochen und Jahre.",
    reveal: "dGllWg==",
    check: ["e4aafd8b490317495231d1c9ad7ada935d065aaf2afdc6d1c7a48826da3b3f08"]
  },
  {
    day: 14,
    icon: "🎀",
    c1: "#4a1f4e", c2: "#8b3b8f", accent: "#f7d2ff",
    pattern: "rays", tilt: 6,
    question: "Je mehr man mich teilt, desto mehr werde ich.",
    hint: "Man bekommt mich in der Schule und gibt mich weiter.",
    explanation: "Wissen wird nicht weniger, wenn man es teilt – im Gegenteil, es wächst.",
    reveal: "bmVzc2lX",
    check: ["1d20c4c93da80b80f2d81e6ede79e6ae6d8f13f192626b6605451eb1c0542f64", "4da686850f4912affe9d31d45fc26e816b1ade02506275adeaf786fd3236d8fc", "ed83bb1519d2dd3e9797c78adb4247381fc0d2a1c9a903729e9c30f8bce5c267"]
  },
  {
    day: 15,
    icon: "🧤",
    c1: "#3d2438", c2: "#70405f", accent: "#ffd9e7",
    pattern: "waves", tilt: -4,
    question: "Ich bin nicht mehr da, und doch kann ich dich zum Lachen oder Weinen bringen.",
    hint: "Ich lebe in deinem Kopf und werde oft stärker, je älter du wirst.",
    explanation: "Die Erinnerung bewahrt Vergangenes und kann Gefühle auslösen, obwohl der Moment vorbei ist.",
    reveal: "Z251cmVubmlyRQ==",
    check: ["6d7013497932d24271d94d20e4acfc022c5783307c0949519ba1e0ae30f8d309", "a5e80ae2f6771f492c2b6608563823058b580a087890452747910361b22f264f", "ba539f71bd1ac7b7cf86d9b86471d44caf95201821b454b149732ac94c5ece33"]
  },
  {
    day: 16,
    icon: "🧣",
    c1: "#1f3d44", c2: "#356f7a", accent: "#c9f2f5",
    pattern: "checks", tilt: 3,
    question: "Was steht in der Mitte von Paris?",
    hint: "Nicht die Stadt ist gemeint, sondern das Wort.",
    explanation: "P-a-r-i-s: Der mittlere Buchstabe ist das R.",
    reveal: "Ug==",
    check: ["36323ba67a359a85503718a7a321e805d340b64593c91fd7f9b3d653868b6c03", "454349e422f05297191ead13e21d3db520e5abef52055e4964b82fb213f593a1", "54c528097b99a7b545c4646c0724a7940ff26e1a0322fdf9c22cafbaa2588ccf"]
  },
  {
    day: 17,
    icon: "🏠",
    c1: "#4b2a16", c2: "#8a5a2a", accent: "#ffe0b3",
    pattern: "stripes", tilt: -6,
    question: "Ich habe fünf Finger, aber keine Hand. Ich bin leer, aber ich wärme dich.",
    hint: "Im Winter trage ich dich paarweise.",
    explanation: "Der Handschuh hat fünf Finger, ist aber selbst keine Hand; er wärmt, wenn er leer ist.",
    reveal: "aHVoY3NkbmFI",
    check: ["11af71a972df8be50339c70f066637bb54dd4175dc4025fda146828805e9bc0f", "75d360a6998b05ff984f545288738f0659d1314a1fa8fa100e9323740fe863eb", "9f94a83d707a195805b3b59e130b1b6bd9684266dbf89fe6b62ec85a4b3c04d9"]
  },
  {
    day: 18,
    icon: "🕊️",
    c1: "#2a3550", c2: "#556a94", accent: "#eef3ff",
    pattern: "dots", tilt: 4,
    question: "Ich zeige dir dein Gesicht, aber ich habe keins. Ich antworte dir, aber ich spreche nie.",
    hint: "Du schaust mich an, wenn du dich kämmst.",
    explanation: "Der Spiegel wirft dein Bild zurück – ohne eigenes Gesicht und ohne Stimme.",
    reveal: "bGVnZWlwUw==",
    check: ["cb3ae634eb203d73e890f95632b6abc8359312ad87e94860e18d9aa2fd09dfe3"]
  },
  {
    day: 19,
    icon: "✨",
    c1: "#2d2360", c2: "#5a44a8", accent: "#e2d7ff",
    pattern: "chevron", tilt: -3,
    question: "Ich bin nicht greifbar, aber ich helfe dir weiter, wenn alles dunkel ist. Ohne mich gibt man auf.",
    hint: "Man sagt, ich sterbe zuletzt.",
    explanation: "Die Hoffnung lässt Menschen weitergehen, auch wenn die Lage aussichtslos scheint.",
    reveal: "Z251bmZmb0g=",
    check: ["17709ae58cc4e9fb563268a4c32d6220b7d445c0b221ac3311b8dccf5a671a1e"]
  },
  {
    day: 20,
    icon: "🍊",
    c1: "#5a2c12", c2: "#a3501f", accent: "#ffd4a6",
    pattern: "snow", tilt: 5,
    question: "Ich kann dich um die Welt reisen lassen, ohne dass du dich bewegst. Ich bin nur in deinem Kopf und verschwinde, wenn du aufwachst.",
    hint: "Du erlebst mich jede Nacht.",
    explanation: "Der Traum spielt sich im Kopf ab und endet beim Aufwachen.",
    reveal: "bXVhclQ=",
    check: ["2d9bf91e5ca99ccfa8eecf26f47e2aba89e37212350037a205b8c4248203ea44", "52f1491659b27d3da5d20aaa9b08223d4adc612a6d20aa9d3f4c26df21043e99"]
  },
  {
    day: 21,
    icon: "🎶",
    c1: "#16294d", c2: "#2c4f8a", accent: "#cfe2ff",
    pattern: "grid", tilt: -4,
    question: "Ich bin noch nicht da, aber jeder plant mit mir. Wenn ich eintreffe, bin ich schon Vergangenheit.",
    hint: "Man fragt dich: „Was machst du in der …?“",
    explanation: "Die Zukunft liegt vor uns; sobald sie da ist, wird sie zur Gegenwart und dann zur Vergangenheit.",
    reveal: "dGZudWt1Wg==",
    check: ["7d0c621ce27941145b580a71cc34376d67deccb2a90243a5840b867f3959395d"]
  },
  {
    day: 22,
    icon: "🥁",
    c1: "#5a1c28", c2: "#962f3d", accent: "#ffd9c9",
    pattern: "rays", tilt: 6,
    question: "Ich wohne in deinem Kopf, bin unsichtbar und kann dich lähmen. Wenn du mir ins Auge siehst, werde ich oft kleiner.",
    hint: "Man bekommt mich vor Prüfungen oder im Dunkeln.",
    explanation: "Die Angst entsteht im Kopf, lähmt und verliert an Macht, wenn man sich ihr stellt.",
    reveal: "dHNnbkE=",
    check: ["21a6b2461c6d5c6c49abfc4ec1c6b6037bc5dce1b7f8053c03f6a896e86e0e1d", "41adc445156ecfe5482743f55d0515058aedac53ed40ab20a65a309e7d6267ea", "8bc324acda6e9a5e920aef80559f671c369d9cb2e7c83b42ae8a4af36c9e15a1"]
  },
  {
    day: 23,
    icon: "🌰",
    c1: "#3b2a16", c2: "#6e512b", accent: "#f3dfb8",
    pattern: "waves", tilt: -5,
    question: "Ich habe Haare, aber keinen Kopf. Ich stehe auf einem Fuß, aber ich habe kein Bein.",
    hint: "Man benutzt mich zum Malen oder zum Anstreichen.",
    explanation: "Der Pinsel hat Borsten (Haare) und einen Stiel (Fuß) – Kopf und Bein hat er nicht.",
    reveal: "bGVzbmlQ",
    check: ["4f7cfe04cf951d940a9690acb75437cafa7a68558e1878409ac354dd00374864", "d45fda3140a389c6258c676480652ceca87afd8cf99b0f95ad35d6683b863fe3", "e54840c80ed91875f0ded9999fba5c99201fce6889ca08d39c14ce0f64213665"]
  },
  {
    day: 24,
    icon: "🌟",
    c1: "#3a2a0f", c2: "#a8802a", accent: "#fff0bf",
    pattern: "checks", tilt: 0,
    question: "Wenn du meinen Namen aussprichst, bin ich nicht mehr da.",
    hint: "Man hört mich nicht – aber man merkt sofort, wenn ich fehle.",
    explanation: "Sobald du „Stille“ sagst, ist sie vorbei.",
    reveal: "ZWxsaXRT",
    check: ["7205db2686ea2320c22684b53aa958ca560f4293d2667baecd80ae0fb698abad", "b32b37ac883bd1d8cf26f86bf585061fa7087079e1d12bf1b135eeb7964b61da", "c1c8c21a158811695e425eb46ef1fd9093e058daf3d91d113bac762ed829f0ad"]
  }
  ]
};
