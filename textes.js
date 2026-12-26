/* Textes de vente. d : description. plus : trois arguments.
   opt : équipements qui existent sur ce modèle selon la finition. Quand vous avez vérifié une option sur VOTRE voiture,
   déplacez-la dans « vu » (vehicules.js) : elle sera alors affichée comme présente. pour : famille, ville, route, prestige.
   ar : accroche, en darija seule, sans traduction française. Darija dictée par Auto Hamza ou copiée d'une source marocaine. Ne rien inventer, ne rien traduire. */
window.TEXTES = {
"mercedes-classe-e":{ar:"هادي اللي تجي مع سيادتكم، أناقة وجمال لأصحاب الذوق الرفيع",pour:["prestige","route"],
 d:"Grande berline de direction, longue de 4,94 m, la Classe E est faite pour avaler l'autoroute dans le silence. Celle-ci ajoute une présence rare : calandre à lames verticales, regard à LED et bouclier sport, sur un gris graphite qui va à toutes les occasions.",
 plus:["Confort de grande routière","Coffre de 540 litres","Face avant au style sport"],opt:["Double écran MBUX","Caméra de recul","Sièges chauffants","Aide au stationnement","Éclairage d'ambiance","Régulateur adaptatif"]},
"vw-tiguan":{ar:"ها أنت مولاي، ركّب وتبرّع أنت والوليدات",pour:["famille","route"],
 d:"Le Tiguan fait tout bien : position haute, grand coffre, habitacle lumineux sous son toit ouvrant. En bleu nuit, avec ses barres chromées et sa signature à LED, il reste élégant du lundi à l'école au dimanche à Ifrane.",
 plus:["Toit ouvrant panoramique","Jusqu'à 615 litres de coffre","Position de conduite haute"],opt:["Compteurs numériques","Régulateur adaptatif","Hayon électrique","Caméra de recul","Climatisation trois zones","Apple CarPlay et Android Auto"]},
"ford-kuga":{ar:"إلا كنتي كتقلّب على شي طونوبيلة ليك ولا للمدام، ها أنا لقيت لك الحديدة اللي توالمك",pour:["famille","route"],
 d:"Ligne basse, épaules larges, grande calandre chromée : ce Kuga a l'allure d'un sportif et l'espace d'un familial. Sa banquette arrière coulissante laisse choisir entre plus de jambes et plus de bagages.",
 plus:["Banquette arrière coulissante","Phares à LED","Jantes bicolores"],opt:["Écran SYNC 3","Affichage tête haute","Hayon mains libres","Caméra de recul","Sièges chauffants","Audio B&O"]},
"skoda-octavia":{ar:"النخوة والأناقة، وبثمن معقول",pour:["famille","route"],
 d:"Modèle 2023, la plus récente de notre vitrine. L'Octavia est la voiture de ceux qui comptent bien : 600 litres de coffre, de la place aux jambes à l'arrière, une planche de bord moderne et une ligne qui ne vieillira pas vite.",
 plus:["Année 2023","600 litres de coffre","Beaucoup de place à l'arrière"],opt:["Compteurs numériques","Grand écran central","Hayon électrique","Caméra de recul","Régulateur adaptatif","Climatisation automatique"]},
"renault-captur":{ar:"هادي اللي تصلح ليك، مدام",pour:["ville","famille"],
 d:"Bleu profond, toit noir, regard à LED en forme de C : le Captur met de la couleur dans la ville. Haut perché mais court (4,23 m), il se gare facilement et accueille quand même toute la famille.",
 plus:["Peinture bicolore bleu et noir","4,23 m : facile à garer","Banquette arrière coulissante"],opt:["Écran EASY LINK","Caméra de recul","Climatisation automatique","Clé mains libres","Chargeur sans fil","Apple CarPlay et Android Auto"]},
"mercedes-classe-c":{ar:"إلا كنتي باغي تركب على المرسيدس، أنا جبت لك الهوتة وبثمن مناسب",pour:["prestige","route"],
 d:"Une vraie Mercedes à propulsion, compacte et solide de ligne. Sa robe noire, ses trois lames argentées et sa grande étoile dans la calandre lui donnent une élégance classique qui traverse les modes.",
 plus:["Élégance intemporelle","Coffre de 475 litres","Accès à l'univers Mercedes"],opt:["Système COMAND","Sièges à réglage électrique","Aide au stationnement","Régulateur de vitesse","Climatisation automatique","Phares directionnels"]},
"nissan-qashqai":{ar:"جبت لك طونوبيلة عائلية تهزك نتا والوليدات والفاليزات",pour:["famille","ville"],
 d:"Le Qashqai a lancé la mode des SUV familiaux et reste une référence. Assez haut pour voir loin, assez compact pour la médina et ses alentours, avec une calandre en V et des feux à LED qui lui gardent un air moderne.",
 plus:["Valeur sûre du marché","Compact et haut perché","Signature lumineuse à LED"],opt:["Caméra panoramique 360°","Toit vitré","Clé mains libres","Aide au maintien de voie","Sièges chauffants","Navigation NissanConnect"]},
"kia-sportage":{ar:"بلا ما تخاف تقيس لك المدام الطوموبيل. عندك الطوموبيل أوتوماتيك، كتسوق غير بوحدها",pour:["famille","route"],
 d:"Entièrement noir, ce Sportage 2019 a du caractère sans en faire trop. Dedans, le modèle est réputé pour son espace et sa planche de bord claire ; dehors, sa calandre « nez de tigre » se reconnaît de loin.",
 plus:["Tout de noir vêtu","491 litres de coffre","Cinq vraies places"],opt:["Toit panoramique","Caméra de recul","Sièges chauffants","Navigation","Climatisation deux zones","Clé mains libres"]},
"ford-kuga-vignale":{ar:"باقي ما تزوجتي؟ العروسة عندنا، وبالكسوة البيضا حتى هي",pour:["prestige","famille"],
 d:"Vignale est la finition la plus raffinée de Ford. On la reconnaît à sa calandre en nid d'abeille cerclée de chrome et à ce blanc nacré qui change avec la lumière. Un SUV familial, avec un vrai supplément d'élégance.",
 plus:["Finition haut de gamme Vignale","Blanc nacré","Habitacle familial"],opt:["Sellerie cuir Vignale","Hayon mains libres","Écran SYNC 3","Sièges et volant chauffants","Caméra de recul","Audio Sony"]},
"renault-megane":{ar:"تهلا فراسك، وتكايس على جيبك",pour:["ville","route"],
 d:"Son grand trait de lumière rouge, d'un bord à l'autre du coffre, suffit à la reconnaître la nuit. Basse, large et noire, cette Mégane a une allure de sportive et la facilité d'une compacte de tous les jours.",
 plus:["Signature arrière à LED","Ligne basse et large","À l'aise en ville"],opt:["Affichage tête haute","Modes de conduite Multi-Sense","Caméra de recul","Grand écran tactile","Climatisation automatique","Éclairage d'ambiance"]},
"kia-ceed":{ar:"جودة وأمان، وحنا نعطيوك عليها الضمان",pour:["ville","famille"],
 d:"Carrosserie blanche, toit vitré noir, petit becquet : la Ceed a du style sans être capricieuse. Courte dehors, spacieuse dedans, c'est la compacte que l'on prend pour aller travailler et que l'on garde pour partir en week-end.",
 plus:["Toit vitré panoramique","Radars arrière","4,31 m : pratique partout"],opt:["Caméra de recul","Sièges et volant chauffants","Aide au maintien de voie","Écran tactile","Climatisation automatique","Clé mains libres"]}
};

/* Bandeau en darija seule, sans traduction. Éviter tout proverbe qui parle de cher, de pas cher ou de mauvaise qualité. */
window.SLOGANS = [
"مرحبا بكم وقت ما بغيتو",
"عينيك ميزانك",
"الله يجعل البركة"
];
/* Darija affichée sous « Nos voitures », selon le besoin choisi. */
window.BESOINS = {
prestige:"إيوا هادي هي الطوموبيل اللي تجي معاك، مولاي"
};
