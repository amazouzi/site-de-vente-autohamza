/* Textes de vente. fr : accroche. d : description. plus : trois arguments.
   opt : équipements qui existent sur ce modèle selon la finition. Quand vous avez vérifié une option sur VOTRE voiture,
   déplacez-la dans « vu » (vehicules.js) : elle sera alors affichée comme présente. pour : famille, ville, route, prestige.
   ar : accroche en darija, courte, parlée, avec le sourire (« هادي هي اللي... »). Ne jamais traduire le français. */
window.TEXTES = {
"mercedes-classe-e":{fr:"Arrivez. Tout le monde a déjà compris.",ar:"هادي تجي مع سيادتكم، حتى العساس غادي يوقف ليك",pour:["prestige","route"],
 d:"Grande berline de direction, longue de 4,94 m, la Classe E est faite pour avaler l'autoroute dans le silence. Celle-ci ajoute une présence rare : calandre à lames verticales, regard à LED et bouclier sport, sur un gris graphite qui va à toutes les occasions.",
 plus:["Confort de grande routière","Coffre de 540 litres","Face avant au style sport"],opt:["Double écran MBUX","Caméra de recul","Sièges chauffants","Aide au stationnement","Éclairage d'ambiance","Régulateur adaptatif"]},
"vw-tiguan":{fr:"La famille devant, les soucis derrière.",ar:"كتهز المدام، الوليدات، وحتى النسيبة",pour:["famille","route"],
 d:"Le Tiguan fait tout bien : position haute, grand coffre, habitacle lumineux sous son toit ouvrant. En bleu nuit, avec ses barres chromées et sa signature à LED, il reste élégant du lundi à l'école au dimanche à Ifrane.",
 plus:["Toit ouvrant panoramique","Jusqu'à 615 litres de coffre","Position de conduite haute"],opt:["Compteurs numériques","Régulateur adaptatif","Hayon électrique","Caméra de recul","Climatisation trois zones","Apple CarPlay et Android Auto"]},
"ford-kuga":{fr:"Un SUV qui a du muscle et de belles manières.",ar:"غادي تولي نتا اللي كتقلب على السخرة",pour:["famille","route"],
 d:"Ligne basse, épaules larges, grande calandre chromée : ce Kuga a l'allure d'un sportif et l'espace d'un familial. Sa banquette arrière coulissante laisse choisir entre plus de jambes et plus de bagages.",
 plus:["Banquette arrière coulissante","Phares à LED","Jantes bicolores"],opt:["Écran SYNC 3","Affichage tête haute","Hayon mains libres","Caméra de recul","Sièges chauffants","Audio B&O"]},
"skoda-octavia":{fr:"Tout d'une grande. Sauf l'addition d'une grande.",ar:"كوفر ديال 600 لتر… غير ما تقولهاش للمدام",pour:["famille","route"],
 d:"Modèle 2023, la plus récente de notre vitrine. L'Octavia est la voiture de ceux qui comptent bien : 600 litres de coffre, de la place aux jambes à l'arrière, une planche de bord moderne et une ligne qui ne vieillira pas vite.",
 plus:["Année 2023","600 litres de coffre","Beaucoup de place à l'arrière"],opt:["Compteurs numériques","Grand écran central","Hayon électrique","Caméra de recul","Régulateur adaptatif","Climatisation automatique"]},
"renault-captur":{fr:"Petit format, grande allure.",ar:"هادي اللي تصلاح ليك ألمدام، وراجلك يشد الطاكسي",pour:["ville","famille"],
 d:"Bleu profond, toit noir, regard à LED en forme de C : le Captur met de la couleur dans la ville. Haut perché mais court (4,23 m), il se gare facilement et accueille quand même toute la famille.",
 plus:["Peinture bicolore bleu et noir","4,23 m : facile à garer","Banquette arrière coulissante"],opt:["Écran EASY LINK","Caméra de recul","Climatisation automatique","Clé mains libres","Chargeur sans fil","Apple CarPlay et Android Auto"]},
"mercedes-classe-c":{fr:"L'étoile, sans attendre.",ar:"مرسيديس أسيدي، من غدا غادي يوليو يقولو ليك الشاف",pour:["prestige","route"],
 d:"Une vraie Mercedes à propulsion, compacte et solide de ligne. Sa robe noire, ses trois lames argentées et sa grande étoile dans la calandre lui donnent une élégance classique qui traverse les modes.",
 plus:["Élégance intemporelle","Coffre de 475 litres","Accès à l'univers Mercedes"],opt:["Système COMAND","Sièges à réglage électrique","Aide au stationnement","Régulateur de vitesse","Climatisation automatique","Phares directionnels"]},
"nissan-qashqai":{fr:"Le SUV que tout le monde connaît. Pour de bonnes raisons.",ar:"سول عليها نسيبك، راه كيعرف كلشي",pour:["famille","ville"],
 d:"Le Qashqai a lancé la mode des SUV familiaux et reste une référence. Assez haut pour voir loin, assez compact pour la médina et ses alentours, avec une calandre en V et des feux à LED qui lui gardent un air moderne.",
 plus:["Valeur sûre du marché","Compact et haut perché","Signature lumineuse à LED"],opt:["Caméra panoramique 360°","Toit vitré","Clé mains libres","Aide au maintien de voie","Sièges chauffants","Navigation NissanConnect"]},
"kia-sportage":{fr:"Noir. Net. Prêt à partir.",ar:"كحلة بحال القهوة، وكتفيق كثر منها",pour:["famille","route"],
 d:"Entièrement noir, ce Sportage 2019 a du caractère sans en faire trop. Dedans, le modèle est réputé pour son espace et sa planche de bord claire ; dehors, sa calandre « nez de tigre » se reconnaît de loin.",
 plus:["Tout de noir vêtu","491 litres de coffre","Cinq vraies places"],opt:["Toit panoramique","Caméra de recul","Sièges chauffants","Navigation","Climatisation deux zones","Clé mains libres"]},
"ford-kuga-vignale":{fr:"Le Kuga en tenue de soirée.",ar:"تمشي بيها للعرس، ينساو العروسة",pour:["prestige","famille"],
 d:"Vignale est la finition la plus raffinée de Ford. On la reconnaît à sa calandre en nid d'abeille cerclée de chrome et à ce blanc nacré qui change avec la lumière. Un SUV familial, avec un vrai supplément d'élégance.",
 plus:["Finition haut de gamme Vignale","Blanc nacré","Habitacle familial"],opt:["Sellerie cuir Vignale","Hayon mains libres","Écran SYNC 3","Sièges et volant chauffants","Caméra de recul","Audio Sony"]},
"renault-megane":{fr:"On se retourne quand elle arrive. Et quand elle part.",ar:"من غدا الجيران غادي يوليو يسلمو عليك",pour:["ville","route"],
 d:"Son grand trait de lumière rouge, d'un bord à l'autre du coffre, suffit à la reconnaître la nuit. Basse, large et noire, cette Mégane a une allure de sportive et la facilité d'une compacte de tous les jours.",
 plus:["Signature arrière à LED","Ligne basse et large","À l'aise en ville"],opt:["Affichage tête haute","Modes de conduite Multi-Sense","Caméra de recul","Grand écran tactile","Climatisation automatique","Éclairage d'ambiance"]},
"kia-ceed":{fr:"Blanche, vive, et facile à vivre.",ar:"بيضا بحال الحليب، غير بعد عليها الحمام",pour:["ville","famille"],
 d:"Carrosserie blanche, toit vitré noir, petit becquet : la Ceed a du style sans être capricieuse. Courte dehors, spacieuse dedans, c'est la compacte que l'on prend pour aller travailler et que l'on garde pour partir en week-end.",
 plus:["Toit vitré panoramique","Radars arrière","4,31 m : pratique partout"],opt:["Caméra de recul","Sièges et volant chauffants","Aide au maintien de voie","Écran tactile","Climatisation automatique","Clé mains libres"]}
};

/* Bandeau en darija seule, sans traduction. Éviter tout proverbe qui parle de cher, de pas cher ou de mauvaise qualité. */
window.SLOGANS = [
"«غير جاي نشوف»… هكا كيقولو كاملين",
"الشوفة فابور، الضحكة فابور، غير الطوموبيل اللي بالفلوس",
"رجلك ليسرية خرجات للتقاعد",
"المدام وافقات؟ إيوا شنو كتسنى؟"
];
/* Titre au-dessus des voitures, selon le besoin choisi. */
window.BESOINS = {
"":["Laquelle vous ressemble ?","اختار على خاطرك، وإلا حصلتي عيط للمدام"],
famille:["De la place pour tous, et pour les valises","ركبو كاملين، وخليو الصداع فالدار"],
ville:["La ville rétrécit, votre stress aussi","الزحام كاين، ولكن نتا كتسمع الشعبي"],
route:["Le plus beau du voyage, c'est déjà la route","عمر أتاي فالطيرموس ويالاه"],
prestige:["Certaines voitures se garent. Celles-ci font leur entrée.","هادو ديال سيادتكم، وقف نيشان"]
};
/* « Vous vous reconnaissez ? » : [phrase, darija, voiture] */
window.SITUATIONS = [
["Trois enfants, deux valises et une poussette ?","الوليدات كيدابزو اللور؟ راه كاينة البلاصة","vw-tiguan"],
["Vous tournez dix minutes pour vous garer ?","هادي كتباركا فبلاصة ديال موطور","renault-captur"],
["Un rendez-vous qui compte ?","دخل بيها للعرس، يسحاب ليهم نتا العريس","mercedes-classe-e"],
["Vous rêvez d'une étoile depuis longtemps ?","النجمة فالطوموبيل، والنجم هو نتا","mercedes-classe-c"],
["Vous voulez du récent ?","موديل 2023، حتى ولدك كبر منها","skoda-octavia"],
["Le noir, sinon rien ?","الكحل كيضعف، حتى فالطوموبيلات","kia-sportage"]
];
/* Dernière phrase de chaque fiche, juste avant le bouton WhatsApp. */
window.FINALES = {
"mercedes-classe-e":"Vous l'avez regardée deux fois. Venez l'essayer une fois.",
"vw-tiguan":"Les enfants ont déjà choisi leur place.",
"ford-kuga":"Elle a tout pour vous plaire. Il ne manque que vous.",
"skoda-octavia":"La raison dit oui. Le cœur aussi, pour une fois.",
"renault-captur":"Avouez : vous vous voyez déjà dedans.",
"mercedes-classe-c":"Un jour, vous aurez une Mercedes. Et si c'était cette semaine ?",
"nissan-qashqai":"Tout le monde en dit du bien. Venez vérifier.",
"kia-sportage":"Elle est prête. Et vous ?",
"ford-kuga-vignale":"Faites-vous plaisir, et emmenez toute la famille.",
"renault-megane":"Attention : on risque de vous demander où vous l'avez trouvée.",
"kia-ceed":"Simple à conduire, difficile à oublier."
};
