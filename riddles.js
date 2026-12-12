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
    question: "Wie viele Neunen stehen in den Zahlen von 1 bis 100?",
    hint: "Zähle die Einer und die Zehner getrennt.",
    explanation: "In den Einern steckt zehnmal die 9 (9, 19, … 99), in den Zehnern zehnmal (90–99). Die 99 zählt doppelt – zusammen 20.",
    reveal: "MDI=",
    check: ["cd2a56ee1cb695c0678ecbcc9dd040f507a6a5ac1e0f4bdcd45b470e6eb5642c", "f5ca38f748a1d6eaf726b8a42fb575c3c71f1864a8143301782de13da2d9202b"]
  },
  {
    day: 18,
    icon: "🕊️",
    c1: "#2a3550", c2: "#556a94", accent: "#eef3ff",
    pattern: "dots", tilt: 4,
    question: "Du hast 9 Kugeln. Eine ist schwerer als die anderen acht. Mit einer Balkenwaage kannst du in wie vielen Wiegevorgängen die schwere Kugel sicher finden?",
    hint: "Teile die Kugeln in drei Gruppen zu je drei.",
    explanation: "Erst 3 gegen 3 wiegen: Ist eine Seite schwerer, liegt die Kugel dort, sonst in der dritten Gruppe. Dann 1 gegen 1 wiegen – nach zwei Wiegevorgängen ist sie sicher gefunden.",
    reveal: "Mg==",
    check: ["05d737d9fde6687288a736468b4fece8837408e87ec551f5a9914730711aa88e", "9dbe3cfc5af797f3516eb7c92f37fe507b83c13017aa9ddb57b9afe25a75a3a6", "a1dd943f76f9f3fd1f7a15fd61a0b413a21df70c2ac83837533ef5664bc92538", "b768319e38236679c86eee053d500713890bdbd7eee5ec10c37009e53dd66613", "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35", "e1edaf09586348c276f76329f1333c83b70b9797408e4aa9bd2224a1abeca274"]
  },
  {
    day: 19,
    icon: "✨",
    c1: "#2d2360", c2: "#5a44a8", accent: "#e2d7ff",
    pattern: "chevron", tilt: -3,
    question: "Eine Flasche und ein Korken kosten zusammen 1,10 Euro. Die Flasche kostet einen Euro mehr als der Korken. Wie viel kostet der Korken?",
    hint: "Die Flasche kostet nicht 1 Euro – dann wäre der Unterschied nur 90 Cent.",
    explanation: "Flasche 1,05 € + Korken 0,05 € = 1,10 €; der Unterschied ist genau 1 €.",
    reveal: "dG5lQyA1",
    check: ["1e4510442e84889a587b7a26dd6b3343b4ce27a80681c648071329958fc72f21", "322ee232200c4f9fdfc7ff1100e355056b7036d74bdd94f2cbd7d7ff22596301", "5a96acc64c72c5b2b890cf2855d036cacc054d61a360be4da12c1fa47dc0b480", "e0e80e1f7833ca93c00d171e66435c3b92995a90fcabd88a6dd9ba2dbc8a427d", "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d"]
  },
  {
    day: 20,
    icon: "🍊",
    c1: "#5a2c12", c2: "#a3501f", accent: "#ffd4a6",
    pattern: "snow", tilt: 5,
    question: "In einem Raum sind vier Ecken. In jeder Ecke sitzt eine Katze. Vor jeder Katze sitzen drei Katzen. Wie viele Katzen sind es?",
    hint: "Die Katzen sitzen im Kreis und schauen sich an.",
    explanation: "Jede Katze sieht die drei anderen – also sind es nur vier Katzen.",
    reveal: "NA==",
    check: ["4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a", "6b8baccb2f21e7cc3496c963c276d3ecab2562cf5c7cb1cc1ce525139f9a8d38", "8bc5340163a9241dbbc5a722f3bbf888375511905ca08b969e9b3343f636cb25"]
  },
  {
    day: 21,
    icon: "🎶",
    c1: "#16294d", c2: "#2c4f8a", accent: "#cfe2ff",
    pattern: "grid", tilt: -4,
    question: "Eine Schnecke fällt in einen 10 Meter tiefen Brunnen. Tagsüber klettert sie 3 Meter hoch, nachts rutscht sie 2 Meter zurück. Wie viele Tage braucht sie, bis sie oben ist?",
    hint: "Nach jeder Nacht hat sie netto einen Meter geschafft – aber am letzten Tag rutscht sie nicht mehr.",
    explanation: "Nach 7 Nächten ist sie auf 7 Metern. Am 8. Tag klettert sie von 7 auf 10 Meter und ist oben.",
    reveal: "OA==",
    check: ["2c624232cdd221771294dfbb310aca000a0df6ac8b66b696d90ef06fdefb64a3", "50623aa57ca3ad87ab1f040a9bddf57df8cd02e374987630cfff5d11da120793", "5d9aec5a1b1465c263984792acc104c13ab3b5a6c01468f959e3165c9706dd67", "fb33ab7105db46d8a43042ad35f9c42eb4f1eb4cb7ae1cf4b1490c4cb2a5d585"]
  },
  {
    day: 22,
    icon: "🥁",
    c1: "#5a1c28", c2: "#962f3d", accent: "#ffd9c9",
    pattern: "rays", tilt: 6,
    question: "Seerosen verdoppeln ihre Fläche jeden Tag. Am 48. Tag ist der ganze Teich bedeckt. An welchem Tag war er zur Hälfte bedeckt?",
    hint: "Am Tag davor war es halb so viel.",
    explanation: "Wenn sich die Fläche täglich verdoppelt, war der Teich am 47. Tag zur Hälfte bedeckt.",
    reveal: "NzQ=",
    check: ["31489056e0916d59fe3add79e63f095af3ffb81604691f21cad442a85c7be617", "45af9c0ce6a606acee92d628da540913c119cb0b815985f3ef0669b96c013498", "ab8e06e8bf570e09f63b853f62e78eff54b21766796b3b44da6c2d247983fcb4"]
  },
  {
    day: 23,
    icon: "🌰",
    c1: "#3b2a16", c2: "#6e512b", accent: "#f3dfb8",
    pattern: "waves", tilt: -5,
    question: "Zwei Väter und zwei Söhne teilen drei Brötchen, und jeder bekommt ein ganzes. Wie viele Personen sind es?",
    hint: "Einer der Männer ist gleichzeitig Vater und Sohn.",
    explanation: "Es sind Großvater, Vater und Sohn – drei Personen, zwei Väter und zwei Söhne.",
    reveal: "Mw==",
    check: ["37c13adbf9753bd50d18b5c62b271b0bd103fb97ffbadc04280cad6760e7a90a", "4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce", "6b70e2d592dd17196b7940574ee89f31c354435338179245457ad54064ba7f77"]
  },
  {
    day: 24,
    icon: "🌟",
    c1: "#3a2a0f", c2: "#a8802a", accent: "#fff0bf",
    pattern: "checks", tilt: 0,
    question: "Fünf Personen geben sich einmal die Hand – jeder mit jedem. Wie viele Handschläge sind es?",
    hint: "Die erste Person schüttelt vier Hände, die nächste nur noch drei – und so weiter.",
    explanation: "4 + 3 + 2 + 1 = 10 Handschläge.",
    reveal: "MDE=",
    check: ["4a44dc15364204a80fe80e9039455cc1608281820fe2b24f1e5233ade6af1dd5", "bedd6f98909f0da2622f39ce0312e19bf85886fef4fcbe81aee8a343fc0aa763"]
  }
  ]
};
