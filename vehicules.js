/* AUTO HAMZA : le stock. C'est le seul fichier à modifier pour mettre le site à jour.
   prix : en DH, sans espace (ex. 185000). null = « Prix sur appel ».
   km, moteur, carburant, cv (CV fiscaux), main : à ajouter à la voiture ; absents = « À demander ».
   vendu:true affiche la voiture comme vendue.
   photos:["photos/ma-photo.webp"] : vos autres photos de CETTE voiture (extérieur et habitacle).
   zooms : gros plans dans la photo principale [titre, x %, y %, agrandissement].
   dim : longueur, largeur, hauteur, empattement en mm (données constructeur). */
window.TEL = "0662034723";
window.STOCK = [
{id:"mercedes-classe-e",marque:"Mercedes-Benz",modele:"Classe E",annee:2021,type:"Berline",couleur:"Gris graphite",prix:null,dim:[4935,1852,1460,2939],coffre:540,gen:"Génération W213 restylée",
 vu:["Calandre à lames verticales","Phares à LED","Toit vitré","Rétroviseurs noirs","Pare-chocs sport"],zooms:[["Calandre",50,74,2.4],["Phare gauche",18,63,3],["Bouclier avant",50,92,2.2]]},
{id:"vw-tiguan",marque:"Volkswagen",modele:"Tiguan",annee:2021,type:"SUV",couleur:"Bleu nuit",prix:null,dim:[4509,1839,1675,2678],coffre:615,gen:"Deuxième génération restylée",
 vu:["Toit ouvrant panoramique","Phares à LED","Barres de toit chromées","Jantes alliage"],zooms:[["Calandre et phares",72,63,2.3],["Jante avant",39,82,3.2],["Toit ouvrant",48,22,2.4]]},
{id:"ford-kuga",marque:"Ford",modele:"Kuga",annee:2021,type:"SUV",couleur:"Bleu acier",prix:null,dim:[4614,1883,1666,2710],coffre:null,gen:"Troisième génération",
 vu:["Phares à LED","Calandre à barrettes chromées","Barres de toit","Jantes alliage bicolores"],zooms:[["Phare avant",56,57,2.8],["Calandre",30,72,2.4],["Jante avant",69,80,3]]},
{id:"skoda-octavia",marque:"Škoda",modele:"Octavia",annee:2023,type:"Berline",couleur:"Gris graphite",prix:null,dim:[4689,1829,1470,2686],coffre:600,gen:"Quatrième génération",
 vu:["Phares à LED","Calandre cerclée de chrome","Caméra de pare-brise","Vitrage arrière teinté"],zooms:[["Calandre",50,75,2.3],["Phare gauche",22,67,3],["Pare-brise",50,32,2.1]]},
{id:"renault-captur",marque:"Renault",modele:"Captur",annee:2020,type:"SUV",couleur:"Bleu, toit noir",prix:null,dim:[4227,1797,1576,2639],coffre:422,gen:"Deuxième génération",
 vu:["Peinture bicolore","Phares à LED","Barres de toit","Jantes alliage bicolores","Sabot avant argenté"],zooms:[["Phare avant",56,66,2.8],["Calandre",78,67,2.6],["Jante avant",40,82,3]]},
{id:"mercedes-classe-c",marque:"Mercedes-Benz",modele:"Classe C",annee:null,type:"Berline",couleur:"Noir métallisé",prix:null,dim:[4591,1770,1447,2760],coffre:475,gen:"Génération W204 restylée (2011 à 2014)",
 vu:["Calandre à trois lames","Phares à lentilles","Feux de jour dans le bouclier","Jantes alliage"],zooms:[["Calandre",80,68,2.5],["Phare avant",58,70,2.8],["Jante avant",41,84,3]]},
{id:"nissan-qashqai",marque:"Nissan",modele:"Qashqai",annee:null,type:"SUV",couleur:"Gris métallisé",prix:null,dim:[4394,1806,1590,2646],coffre:430,gen:"Deuxième génération restylée (2017 à 2021)",
 vu:["Calandre V-Motion chromée","Signature lumineuse à LED","Lave-phares","Barres de toit","Antibrouillards"],zooms:[["Calandre",50,65,2.4],["Phare gauche",26,58,3],["Bouclier avant",50,88,2.1]]},
{id:"kia-sportage",marque:"Kia",modele:"Sportage",annee:2019,type:"SUV",couleur:"Noir",prix:null,dim:[4485,1855,1645,2670],coffre:491,gen:"Quatrième génération restylée",
 vu:["Calandre « nez de tigre »","Barres de toit","Radars avant","Vitrage arrière teinté"],zooms:[["Calandre",50,70,2.3],["Phare gauche",26,52,3],["Pare-brise",50,30,2.1]]},
{id:"ford-kuga-vignale",marque:"Ford",modele:"Kuga Vignale",annee:null,type:"SUV",couleur:"Blanc nacré",prix:null,dim:[4531,1838,1689,2690],coffre:456,gen:"Deuxième génération restylée, finition Vignale",
 vu:["Calandre Vignale nid d'abeille","Feux de jour à LED","Lave-phares","Antibrouillards cerclés"],zooms:[["Calandre Vignale",51,66,2.4],["Phare gauche",28,57,3],["Bouclier avant",50,88,2.1]]},
{id:"renault-megane",marque:"Renault",modele:"Mégane",annee:null,type:"Compacte",couleur:"Noir",prix:null,dim:[4359,1814,1447,2669],coffre:384,gen:"Quatrième génération",
 vu:["Feux arrière à LED pleine largeur","Radars arrière","Vitrage arrière teinté","Jantes alliage","Joncs chromés"],zooms:[["Feu arrière",50,57,2.6],["Hayon",74,62,2.3],["Jante arrière",32,86,3]]},
{id:"kia-ceed",marque:"Kia",modele:"Ceed",annee:null,type:"Compacte",couleur:"Blanc",prix:null,dim:[4310,1800,1447,2650],coffre:395,gen:"Troisième génération",
 vu:["Toit vitré panoramique","Radars arrière","Vitrage arrière teinté","Jantes alliage","Becquet arrière"],zooms:[["Feu arrière",64,52,2.8],["Hayon",80,57,2.4],["Jante arrière",43,77,3]]}
];
