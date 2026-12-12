/* Türchen-Daten. Antworten liegen nur als SHA-256-Hash vor.
   Neue Antworten hashen: python3 tools/make_hash.py <Antwort> ... */
window.ADVENT = {
  doors: [
  {
    day: 1,
    icon: "🎄",
    c1: "#0e3a2c", c2: "#1f6b4f", accent: "#b9e8c9",
    pattern: "stripes", tilt: -4,
    question: "Was wird nass, wenn es trocknet?",
    hint: "Du nimmst es nach dem Duschen in die Hand – und danach ist es feucht.",
    explanation: "Ein Handtuch saugt das Wasser auf, das von deiner Haut trocknet. Dabei wird es selbst nass.",
    reveal: "aGN1dGRuYUg=",
    check: ["16444a353e9c65e33665b82004cf480d973e011ec9651cb30f6336aa2404d375", "2092babb03dabd5f283efe0924387e18c03b64c0cf1b88e9b8cbe588104bf334", "3ef2fefae6b2f60523db4643888b40605f2f1fa6de608b28936440c518ed8607", "b4eb1b8799f3c37c55f0832fa92d2e469f000f0bb424579fdf94023fcddb9e5b"]
  },
  {
    day: 2,
    icon: "🎁",
    c1: "#6b1220", c2: "#a52a3a", accent: "#ffd9de",
    pattern: "dots", tilt: 5,
    question: "Je mehr du von mir wegnimmst, desto größer werde ich. Was bin ich?",
    hint: "Du findest mich im Garten, im Socken oder mitten im Käse.",
    explanation: "Jede Schaufel Erde mehr macht das Loch größer – wegnehmen lässt es wachsen.",
    reveal: "aGNvTA==",
    check: ["4c6fa1d763ec82223a3face28bbc6d396713877049177f6939b5662934c837aa", "5f8b67a0bb370867697dde2aa64e3ac330c59732f2e8cda53c08492727239be6", "df67b71504de6013f1053370b257356076a3ca8530b3ff4eac7384a35e62781e"]
  },
  {
    day: 3,
    icon: "⭐",
    c1: "#1b2a55", c2: "#3a5aa8", accent: "#ffe9a8",
    pattern: "chevron", tilt: -3,
    question: "Ich laufe jeden Tag und komme doch nie von der Stelle.",
    hint: "Ich habe Zeiger, aber keine Finger.",
    explanation: "Der Uhrzeiger dreht Runde um Runde, bleibt aber immer am selben Ort.",
    reveal: "cmhV",
    check: ["6a4bdfba1c53097613e0ac9dacaeecd3c79e9a9f29364f5af5ccd70f4ad846b8", "78902e2f313a80664534aae204dceeeb70a0495bc14deb6974ad66740699ca36", "9c4b150849d929ccab518be1d01b82134f95f53a92dbd61acd34ba79fcc65d08", "d0521774d20a903588513cf60d7defdba9bcacfff759d3eb157c3538c59df1b1"]
  },
  {
    day: 4,
    icon: "🔔",
    c1: "#4a2c17", c2: "#8a5a2b", accent: "#ffe0a3",
    pattern: "snow", tilt: 4,
    question: "Ich reise um die ganze Welt und bleibe trotzdem in meiner Ecke.",
    hint: "Klein, gezackt und klebt oben rechts auf einem Umschlag.",
    explanation: "Eine Briefmarke klebt in der Ecke des Umschlags, während der Brief um die Welt reist.",
    reveal: "ZWtyYW1mZWlyQg==",
    check: ["5d12ef9cf74e61f03325922ac6004c71fd7ca25c9493d9c98e1f3d845f423979", "9d9f68cb7ced4eef7ed0391a5ba665c0c7192b84e8d546ea932978ba110be89f", "b28ac3180e553cdca268c820177d50483c3406d4049212c88f1c4e640dc3051f"]
  },
  {
    day: 5,
    icon: "🕯️",
    c1: "#3b1f3f", c2: "#6f3b5e", accent: "#ffd9a3",
    pattern: "grid", tilt: -5,
    question: "Ich antworte dir, aber ich stelle niemals eine Frage.",
    hint: "Ruf einmal in einen leeren Raum oder in die Berge.",
    explanation: "Der Schall prallt zurück – das Echo wiederholt nur, was du gesagt hast.",
    reveal: "b2hjRQ==",
    check: ["092c79e8f80e559e404bcf660c48f3522b67aba9ff1484b0367e1a4ddef7431d"]
  },
  {
    day: 6,
    icon: "🦌",
    c1: "#2a1c14", c2: "#63402a", accent: "#f0c79a",
    pattern: "rays", tilt: 6,
    question: "Ich habe ein Bett, aber ich schlafe nie.",
    hint: "Mein Bett besteht aus Ufern, Kies und Wasser.",
    explanation: "Das Flussbett ist kein Möbelstück – und ein Fluss ruht nie.",
    reveal: "c3N1bEY=",
    check: ["18f5054d93cd7c3af34b2af33fdaa255a57bf819630eea159ee6f8de49ce5953", "6710a75e653eff59b88584b1e8c356afbd75f90c29b74c6fff97c51e3804af50", "9214532619c021f511e545812a7bb73908d6e43a75eda839a413f52a71f0d91c"]
  },
  {
    day: 7,
    icon: "⛄",
    c1: "#173a52", c2: "#2f6f8f", accent: "#d6f2ff",
    pattern: "waves", tilt: -4,
    question: "Ich habe ein Auge, aber ich kann nicht sehen.",
    hint: "Ein winziges Öhr am Ende von etwas Spitzem.",
    explanation: "Das Öhr einer Nadel ist kein Auge – es ist das Loch für den Faden.",
    reveal: "bGVkYU4=",
    check: ["68abb1e22216fc62fd9ad18cee82224521fa04a1b6091cfe70e10d0bfa0335ce", "9b95a6d57758244949b3c08aaabc9238cca6ce51063ef8935a6ac37d52342239", "b839672277daaf672b680d52eb3b7c0225f42838eeba5edc0bbdbdc5fd32edc6", "cce5fb8487fa0a5c59d76b3e85dd2625b6dbc03d4e78aa43e8abcc6c45c1fdeb"]
  },
  {
    day: 8,
    icon: "🍪",
    c1: "#5a3418", c2: "#94602c", accent: "#ffe2b0",
    pattern: "checks", tilt: 3,
    question: "Ich bin voller Löcher und halte trotzdem Wasser.",
    hint: "In der Küche oder im Bad bin ich zu Hause.",
    explanation: "Die vielen kleinen Poren saugen Wasser auf – obwohl der Schwamm von Löchern durchzogen ist.",
    reveal: "bW1hd2hjUw==",
    check: ["3df827317ec6f5abf5eaa48d9837c3ff826af8ccc1693fb6a6653c0d04b9dbaf", "70b6fb24adfcbd363d8a209a7c365a39b881d542599fb6a448c813b3ee8d26ff", "8d4cd5d12f13d29b43b2eb14b6a1fe5d35eba5e4dfc3f41007bdef19fa06071a"]
  },
  {
    day: 9,
    icon: "🧦",
    c1: "#6b1a2b", c2: "#a8373f", accent: "#ffd5d5",
    pattern: "stripes", tilt: -6,
    question: "Ich bin nicht aus Glas, und doch kann ich zerbrechen. Man gibt mich jemandem und hofft, dass man mich hält.",
    hint: "Man gibt mich mit Worten – und bricht mich, wenn man sich nicht daran hält.",
    explanation: "Ein Versprechen zerbricht nicht aus Glas, sondern durch einen Vertrauensbruch.",
    reveal: "bmVoY2VycHNyZVY=",
    check: ["19870fe086cf78a7b0add88c4088c60ab343112c114da128d7be761b661a07f7", "20f69846cc8358c6124d208861f57e8812a7bec53fe0536df345c1845be660eb", "303222cf4d612e10399e5c8569ba4589413a5019607842ff2a66f4f195c369c2", "a7340e44c747eac6bf34d5537c3ed2ed153d05bf0e1855e09148ecbe49e2318e"]
  },
  {
    day: 10,
    icon: "🎅",
    c1: "#7a1524", c2: "#b32b35", accent: "#ffe4e4",
    pattern: "dots", tilt: 5,
    question: "Ich bin so groß wie ein Berg und wiege doch nichts.",
    hint: "Du findest mich nur, wenn Licht auf dich fällt.",
    explanation: "Der Schatten hat die Form des Berges, aber keine Masse.",
    reveal: "bmV0dGFoY1M=",
    check: ["a567e9516d3666fde0971199d94f27c1066bcf7679f63a37318a5ccf6ce5471c"]
  },
  {
    day: 11,
    icon: "🤶",
    c1: "#5c2340", c2: "#963a63", accent: "#ffd7ec",
    pattern: "chevron", tilt: -3,
    question: "Ich habe Städte, aber keine Häuser; Berge, aber keine Bäume; Flüsse, aber kein Wasser.",
    hint: "Gefaltet im Handschuhfach oder als Poster an der Wand.",
    explanation: "Eine Karte zeigt Orte als Zeichen – ohne die echten Dinge zu enthalten.",
    reveal: "ZXRyYWtkbmFM",
    check: ["31ed3a14fc4a2c8ee3bb91f9053df22dfb1f6574022afc1c9517578065ea5691", "64f24b204ee36409252eccaf6bdfead5eb57aef07fc502e837364ed8221d10df", "7d0f2129772d43e8893ba89f4c3d96790e8722e3e7578aab552fcb99e982590e", "c3d35dbcf61092d8ecd3490e1458cdede5c58166df080316d33b8d03857cf1bf"]
  },
  {
    day: 12,
    icon: "🧝",
    c1: "#1f4030", c2: "#2f6b47", accent: "#d9f2b8",
    pattern: "snow", tilt: 4,
    question: "Ich habe vier Finger und einen Daumen, aber keine Knochen.",
    hint: "Bei Frost ziehst du mich an – meistens ein Paar.",
    explanation: "Die Finger eines Handschuhs sind aus Stoff, nicht aus Knochen.",
    reveal: "aHVoY3NkbmFI",
    check: ["3059b33bbdf0729412615280569e30f198f65e8f89f41a16f8d7dc65c1f1bd75", "75d360a6998b05ff984f545288738f0659d1314a1fa8fa100e9323740fe863eb", "9f94a83d707a195805b3b59e130b1b6bd9684266dbf89fe6b62ec85a4b3c04d9", "cc585d08f1844c24101b30dc9b607e18320653cf2d01e2ef4e4b8f1b9772fdc2"]
  },
  {
    day: 13,
    icon: "🍭",
    c1: "#7a2740", c2: "#c94a63", accent: "#ffdfe6",
    pattern: "grid", tilt: -5,
    question: "Ich gehe über das Wasser, aber meine Füße werden nicht nass.",
    hint: "Autos, Züge und Fußgänger benutzen mich täglich.",
    explanation: "Eine Brücke überspannt das Wasser, ohne es zu berühren.",
    reveal: "ZWtjw7xyQg==",
    check: ["69c4044e34df5b5bb600d95b14a81242f1673a473d2338e89fa826d192cef0c3", "d914f6f7393f591b8ed432db48f0654059cbe33ca4cf741eef82dd43125bd7a4"]
  },
  {
    day: 14,
    icon: "🎀",
    c1: "#4a1f4e", c2: "#8b3b8f", accent: "#f7d2ff",
    pattern: "rays", tilt: 6,
    question: "Ich kann fliegen und weinen, aber ich habe weder Flügel noch Augen.",
    hint: "Grau am Himmel – und unten kommt der Regen an.",
    explanation: "Wolken schweben ohne Flügel, und ihr Regen wirkt wie Tränen.",
    reveal: "ZWtsb1c=",
    check: ["c9f14870b1f677c09ead2247811e767443c5abc9dfee79b75dc3e85db9b7a7a3", "d7c4666377f593e6b06bc5c769105944dedc5e49ae8d6e5bc52ef8b89ad62b54", "e52d6761f779eb5c6e5758050eb609da2a8eca108c9a260a1dc9613bc9fb1a2b"]
  },
  {
    day: 15,
    icon: "🧤",
    c1: "#3d2438", c2: "#70405f", accent: "#ffd9e7",
    pattern: "waves", tilt: -4,
    question: "Ich habe einen Kopf und eine Zahl, aber keinen Körper.",
    hint: "Klein, rund, klimpernd – und man wirft mich, um zu entscheiden.",
    explanation: "Kopf und Zahl sind die beiden Seiten einer Münze.",
    reveal: "ZXpuw7xN",
    check: ["ad6d7902e8abb38eb5be6d7334f9f4f18a91ca1c8702c2ac5775cd7991f5d4d2", "b54124f069a39c825ff04eabd8b8ccbe81264179e1783d4046a9eece93eb8cc7", "b585a9d9270df40d4e8f5f9c225898643f1c65f68c50fae2ce6d119395d0cdb2", "c388fa9a52705a2ce0ee414de2bdd55377569ef14dc4a51e024f2d9d1e0038d0", "c75d19fb05eb961cdcbfc46ac84104ef3fa322b61ed2846b6e12b876ed52bf6f"]
  },
  {
    day: 16,
    icon: "🧣",
    c1: "#1f3d44", c2: "#356f7a", accent: "#c9f2f5",
    pattern: "checks", tilt: 3,
    question: "Wenn man mich braucht, wirft man mich weg. Wenn man mich nicht mehr braucht, holt man mich zurück.",
    hint: "Ich halte ein Schiff fest – tief unten am Grund.",
    explanation: "Der Anker wird ausgeworfen, damit das Schiff hält, und später wieder eingeholt.",
    reveal: "cmVrbkE=",
    check: ["c6a1a953ad8d46f514417eebe8b45715796a1a6bf523f9bf6a066106bd7369d7"]
  },
  {
    day: 17,
    icon: "🏠",
    c1: "#4b2a16", c2: "#8a5a2a", accent: "#ffe0b3",
    pattern: "stripes", tilt: -6,
    question: "Wenn du meinen Namen aussprichst, bin ich nicht mehr da.",
    hint: "Man hört mich nicht – aber man merkt sofort, wenn ich fehle.",
    explanation: "Sobald du „Stille“ sagst, ist sie vorbei.",
    reveal: "ZWxsaXRT",
    check: ["7205db2686ea2320c22684b53aa958ca560f4293d2667baecd80ae0fb698abad", "b32b37ac883bd1d8cf26f86bf585061fa7087079e1d12bf1b135eeb7964b61da", "c1c8c21a158811695e425eb46ef1fd9093e058daf3d91d113bac762ed829f0ad"]
  },
  {
    day: 18,
    icon: "🕊️",
    c1: "#2a3550", c2: "#556a94", accent: "#eef3ff",
    pattern: "dots", tilt: 4,
    question: "Ich gehöre dir, aber andere benutzen mich viel häufiger als du selbst.",
    hint: "Ich stehe auf deinem Briefkasten und auf deinem Zeugnis.",
    explanation: "Deinen Namen sprechen andere ständig aus – du selbst eher selten.",
    reveal: "ZW1hTg==",
    check: ["090619b489809864a1b781cae706342dc2e0d5c2e80ceee2d851eee93517d8f4", "7ec94f59e9a47d3fc4478d3934101f66f935d4743db304e6d0ca0debef16316f", "82a3537ff0dbce7eec35d69edc3a189ee6f17d82f353a553f9aa96cb0be3ce89", "f5df0b3de314cc4ee6facf610387e7b52004f6edf51e2a975f874cf2cc9b52b5"]
  },
  {
    day: 19,
    icon: "✨",
    c1: "#2d2360", c2: "#5a44a8", accent: "#e2d7ff",
    pattern: "chevron", tilt: -3,
    question: "Ich habe einen Rücken und viele Seiten, aber keine Knochen.",
    hint: "Aufgeschlagen erzähle ich dir eine Geschichte.",
    explanation: "Buchrücken und Buchseiten sind keine Knochen – aber sie halten alles zusammen.",
    reveal: "aGN1Qg==",
    check: ["4eaae75f1df2f52bda44f6b18a400542d51c81bd7c00b0e720be5dc2c997575d", "b5762da7830fb1691ce29c20900d1bcd7b2a86186f724b7df5efe5f0d738605b", "f4a4fb00137111b69650a0931b1df1b2bdca482a6a486fc29065498572567ddb"]
  },
  {
    day: 20,
    icon: "🍊",
    c1: "#5a2c12", c2: "#a3501f", accent: "#ffd4a6",
    pattern: "snow", tilt: 5,
    question: "Ich habe Zähne, die sich ineinander verbeißen, und wenn man an mir zieht, öffne ich mich.",
    hint: "Du findest mich an Jacken, Rucksäcken und Stiefeln.",
    explanation: "Die Zähnchen des Reißverschlusses greifen ineinander – zieht man am Griff, trennen sie sich.",
    reveal: "c3N1bGhjc3JldsOfaWVS",
    check: ["5827d8b677972a2621c128e87f772c045958e5f84b7e44ac80d362dbf014a6bf", "c0ec53091d72e0d40c80686d4e5eef29a828d43b9755508ea608e1833d52c811"]
  },
  {
    day: 21,
    icon: "🎶",
    c1: "#16294d", c2: "#2c4f8a", accent: "#cfe2ff",
    pattern: "grid", tilt: -4,
    question: "Ich habe einen Mund, aber keine Stimme – und trotzdem hört man mich weit.",
    hint: "Im Kirchturm oder am Schlitten – sie läutet das Fest ein.",
    explanation: "Der Mund ist die Öffnung der Glocke; der Klöppel macht den Klang.",
    reveal: "ZWtjb2xH",
    check: ["4658db7e2793ed8d0130001c20998478dca9d3253e8c341cf71912fe7f9896c4", "6503a0d32d4d6bdd28e939131535c93bd1ef8a35f6d80e0296231b59ea956bf6", "8971063bc3e094d99a3f26caf2b0f5049524290311ab40443e75222c6a6951fe"]
  },
  {
    day: 22,
    icon: "🥁",
    c1: "#5a1c28", c2: "#962f3d", accent: "#ffd9c9",
    pattern: "rays", tilt: 6,
    question: "Ein Vater und sein Sohn sind zusammen 60 Jahre alt. Der Vater ist viermal so alt wie der Sohn. Wie alt ist der Sohn?",
    hint: "Zusammen sind es fünf gleiche Teile – vier für den Vater, eins für den Sohn.",
    explanation: "Der Sohn ist 12, der Vater 48. Zusammen 60 – und 48 ist viermal 12.",
    reveal: "MjE=",
    check: ["6b51d431df5d7f141cbececcf79edf3dd861c3b4069f0b11661a3eefacbba918", "fb70ba265872a7640649f628ae57a3dae87c2cb21b49f078558379a232e50968"]
  },
  {
    day: 23,
    icon: "🌰",
    c1: "#3b2a16", c2: "#6e512b", accent: "#f3dfb8",
    pattern: "waves", tilt: -5,
    question: "Ich trage Nadeln, aber ich nähe nicht; ich trage Lichter, aber ich sehe nicht.",
    hint: "Im Dezember stehe ich geschmückt in vielen Wohnzimmern.",
    explanation: "Nadeln und Lichter gehören zum geschmückten Baum – genäht und gesehen wird dabei nichts.",
    reveal: "bXVhYm5lbm5hVA==",
    check: ["8ab9e8a41495dc97bbbeca573bd092c920de5d83220693cb92636f4d36bda7c9", "8b6a0e1be884793da8e497cbfcfbf177a02dc7e6c460edf6731d5b4d65c33229", "d42fdcbcb4efba752ce481beebc51b60bccb55a0bf7c4317f7b21035c7391e9f", "f5c9316b207a8ef9f5af6ed010f8c6725a91cfcbd1431bc42b67e7edb532636c"]
  },
  {
    day: 24,
    icon: "🌟",
    c1: "#3a2a0f", c2: "#a8802a", accent: "#fff0bf",
    pattern: "checks", tilt: 0,
    question: "Ich habe 24 kleine Türen, aber kein Haus – und wer Süßes erwartet, bekommt bei mir ein Rätsel.",
    hint: "Du hast mich gerade geöffnet – im übertragenen Sinn.",
    explanation: "Dieser Adventskalender: 24 Türchen, aber statt Schokolade gibt es Rätsel.",
    reveal: "cmVkbmVsYWtzdG5ldmRB",
    check: ["92e97c1d4b51557b25e11a81210d32853dab420c97518e52007ed7c46637f65e", "aef4ff8b7373a58c78f7cb8319a92fb1a99f6bbb28e90eae93dbd46f2ad4df03"]
  }
  ]
};
