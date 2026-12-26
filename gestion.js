/* « Gérer mon site » : visible seulement par le propriétaire, dans le site ouvert sur claude.ai.
   Enregistrer crée une nouvelle version du site. */
(async()=>{
const use=async n=>{try{return await window.claude?.use(n)}catch{return null}};
const [user,art]=await Promise.all([use("user"),use("artifact")]);
let ok=false;try{ok=!!art&&!!(await user?.canEdit())}catch{}
if(!ok)return;
document.body.classList.add("owner");
const D=document.getElementById("gest"),$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt()+";"),src=SITE.src,clone=o=>JSON.parse(JSON.stringify(o));
const vide=()=>({ar:"",d:"",plus:[],opt:[],pour:[]});
const complet=c=>({...clone(c),photo:c.photo||`photos/${c.id}.webp`,photos:c.photos||[],zooms:c.zooms||[],vu:c.vu||[],dim:c.dim||[null,null,null,null],textes:{...vide(),...clone(window.TEXTES[c.id]||{})}});
let base={tel:TEL,slogans:[...SLOGANS],voitures:STOCK.map(complet)},blobs={},occupe=false;
const dire=(t,mal)=>{const e=$("#g-etat");if(e){e.textContent=t;e.classList.toggle("mal",!!mal)}};

/* Les photos vont dans le stockage du site, les textes dans index.html (d'après gabarit.txt).
   Cette façon de faire marche aussi quand le site est ouvert au public. */
const stock=use("assets"),envoyees={};
async function enregistrer(neuf,fait="Enregistré. Le site est à jour."){
  if(occupe)return false;occupe=true;$$("button").forEach(b=>b.disabled=true);dire("Enregistrement en cours…");
  try{
    for(const c of neuf.voitures){const L=[c.photo,...c.photos];for(const [i,p] of L.entries())if(blobs[p]){
      if(!envoyees[p]){const a=await stock;if(!a)throw{code:"photos"};envoyees[p]="/_blob/"+(await a.upload(blobs[p])).id}
      L[i]=envoyees[p]}
      c.photo=L[0];c.photos=L.slice(1)}
    const r=await fetch("gabarit.txt",{cache:"no-store"});if(!r.ok)throw{code:"gabarit"};
    const g=await r.text(),h=g.replace(/\/\*DONNEES\*\/[\s\S]*?\/\*FIN\*\//,()=>"/*DONNEES*/"+JSON.stringify(neuf).replace(/</g,"\\u003c")+"/*FIN*/");
    if(h==g||!/^<!doctype html>/i.test(h))throw{code:"gabarit"};
    try{sessionStorage.setItem("gestion",JSON.stringify([Date.now(),fait]))}catch{}
    await art.publish(h);
    base=neuf;blobs={};STOCK.splice(0,STOCK.length,...clone(neuf.voitures));window.TEXTES=Object.fromEntries(STOCK.map(c=>[c.id,c.textes]));window.SLOGANS=neuf.slogans;
    SITE.remplir();return true;
  }catch(e){
    try{sessionStorage.removeItem("gestion")}catch{}
    dire({conflict:"Le site a été modifié ailleurs entre-temps. Rechargez la page, puis refaites ce changement.",
      photos:"Les photos ne peuvent pas être envoyées d'ici. Ouvrez le site sur claude.ai avec votre compte.",
      quota_or_state:"Il n'y a plus de place pour de nouvelles photos.",
      too_large:"Une photo est trop lourde. Essayez-en une autre.",
      rate_limited:"Trop d'enregistrements d'un coup. Attendez une minute, puis réessayez.",
      capability_disabled:"L'enregistrement n'est pas possible d'ici. Ouvrez le site sur claude.ai avec votre compte.",
      not_writer:"Ce compte n'a pas le droit de modifier le site.",not_granted:"Ce compte n'a pas le droit de modifier le site."}[e?.code]||"L'enregistrement n'a pas marché. Vos changements sont encore ici : réessayez.",true);
    return false;
  }finally{occupe=false;$$("button").forEach(b=>b.disabled=false)}
}

/* liste */
function liste(msg){
  D.innerHTML=`<div class="g"><header><h2>Gérer mon site</h2><button class="btn line" data-a="fermer">Fermer</button></header><p id="g-etat" role="status">${esc(msg||"")}</p>
  <button class="btn" data-a="ajouter">Ajouter une voiture</button>
  <ul class="g-liste">${base.voitures.map((c,i)=>`<li><img src="${esc(src(c.photo))}" alt=""><div><b>${esc(c.marque+" "+c.modele)}</b><span>${c.vendu?"Vendue":c.prix?c.prix.toLocaleString("fr-FR")+" DH":"Prix sur appel"}</span></div><button class="btn line" data-a="monter" data-i="${i}" aria-label="Monter ${esc(c.modele)}" ${i?"":"hidden"}>↑</button><button class="btn" data-a="modifier" data-i="${i}">Modifier</button></li>`).join("")}</ul>
  <form class="g-form" data-f="site"><h3>Téléphone et phrases du bandeau</h3><label>Téléphone<input name="tel" inputmode="tel" value="${esc(base.tel)}"></label><label>Phrases du bandeau, une par ligne<textarea name="slogans" rows="4" dir="rtl">${esc(base.slogans.join("\n"))}</textarea></label><button class="btn">Enregistrer</button></form></div>`;
}

/* une voiture */
let cur=null,idx=-1,change=false;
const champ=(n,l,v,x="")=>`<label>${l}<input name="${n}" value="${esc(v)}" ${x}></label>`,zone=(n,l,v,r=4,x="")=>`<label class="large">${l}<textarea name="${n}" rows="${r}" ${x}>${esc(v)}</textarea></label>`;
const choix=(n,l,v,o)=>`<label>${l}<select name="${n}">${[...new Set([...o,v||""])].map(x=>`<option value="${esc(x)}" ${x==(v||"")?"selected":""}>${esc(x||"À demander")}</option>`).join("")}</select></label>`;
const POUR=[["famille","Famille"],["ville","Ville"],["route","Route"],["prestige","Prestige"]];
const photos=()=>{const P=[cur.photo,...cur.photos].filter(Boolean);$("#g-photos").innerHTML=P.map((p,i)=>`<li><img src="${esc(src(p))}" alt="Photo ${i+1}">${i?`<button type="button" class="btn line" data-a="premiere" data-p="${i}">Mettre en premier</button>`:"<b>Photo principale</b>"}<button type="button" class="btn line" data-a="retirer" data-p="${i}">Retirer</button></li>`).join("")||"<li>Aucune photo. Ajoutez-en au moins une.</li>"};
const placer=P=>{const a=cur.photo;cur.photo=P[0]||"";cur.photos=P.slice(1);if(cur.photo!=a)cur.zooms=[]};
function fiche(i){
  idx=i;cur=i<0?complet({id:"",marque:"",modele:"",annee:null,type:"",couleur:"",prix:null,coffre:null,gen:""}):clone(base.voitures[i]);if(i<0)cur.photo="";
  const c=cur,t=c.textes;
  D.innerHTML=`<div class="g"><header><h2>${i<0?"Nouvelle voiture":esc(c.marque+" "+c.modele)}</h2><button class="btn line" data-a="retour">Retour</button></header>
  <form class="g-form" data-f="voiture"><h3>Photos</h3><ul id="g-photos"></ul><label class="btn g-file">Ajouter des photos<input type="file" accept="image/*" multiple></label>
  ${window.MODELES?.[c.id]?`<label class="case"><input type="checkbox" name="modele_ph" ${c.sansmodele?"":"checked"}>Montrer aussi les photos du même modèle (pas votre voiture)</label>`:""}
  <h3>Textes</h3>${zone("ar","Phrase en darija",t.ar,2,'dir="rtl"')}${zone("d","Description (allez à la ligne pour un nouveau paragraphe)",t.d,9)}${zone("plus","Points forts, un par ligne",t.plus.join("\n"),3)}
  <h3>La voiture</h3><div class="g-deux">${champ("marque","Marque",c.marque,"required")}${champ("modele","Modèle",c.modele,"required")}${champ("annee","Année",c.annee,'inputmode="numeric"')}${choix("type","Carrosserie",c.type,["Berline","Compacte","SUV","Break","Coupé","Monospace"])}${champ("couleur","Couleur",c.couleur)}${champ("prix","Prix en DH (vide = prix sur appel)",c.prix,'inputmode="numeric"')}${champ("km","Kilométrage",c.km,'inputmode="numeric"')}${choix("carburant","Carburant",c.carburant,["","Diesel","Essence","Hybride","Électrique"])}${champ("moteur","Moteur",c.moteur)}${champ("cv","Puissance fiscale (CV)",c.cv,'inputmode="numeric"')}${choix("main","Première main",c.main,["","Oui","Non"])}${champ("gen","Génération",c.gen)}</div>
  <label class="case"><input type="checkbox" name="vendu" ${c.vendu?"checked":""}>Voiture vendue</label>
  <h3>Équipements</h3>${zone("vu","Présents sur la voiture, un par ligne",c.vu.join("\n"),5)}${zone("opt","Options du modèle, une par ligne (exemple : Confort : Sièges chauffants)",t.opt.join("\n"),5)}
  <h3>Rubriques</h3><div class="g-cases">${POUR.map(([k,l])=>`<label class="case"><input type="checkbox" name="pour" value="${k}" ${t.pour.includes(k)?"checked":""}>${l}</label>`).join("")}</div>
  <h3>Dimensions en mm</h3><div class="g-deux">${["Longueur","Largeur","Hauteur","Empattement"].map((l,j)=>champ("dim"+j,l,c.dim[j],'inputmode="numeric"')).join("")}${champ("coffre","Coffre en litres",c.coffre,'inputmode="numeric"')}</div>
  <div class="g-bas"><p id="g-etat" role="status"></p><button class="btn">Enregistrer</button>${i<0?"":'<button type="button" class="btn line" data-a="supprimer">Supprimer la voiture</button>'}</div></form></div>`;
  photos();D.scrollTop=0;change=false;
}
const nb=v=>{const n=parseInt(String(v).replace(/\D/g,""),10);return n||null},lignes=v=>v.split("\n").map(x=>x.trim()).filter(Boolean);
const reduire=f=>new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const m=new Image();m.onerror=rej;m.onload=()=>{const k=Math.min(1,1600/Math.max(m.naturalWidth,m.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(m.naturalWidth*k);c.height=Math.round(m.naturalHeight*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height);c.toBlob(b=>b?res([b,c.toDataURL("image/jpeg",.84)]):rej(),"image/jpeg",.84)};m.src=r.result};r.readAsDataURL(f)});

D.addEventListener("change",async e=>{if(e.target.type!="file")return;const c=cur,F=[...e.target.files];e.target.value="";let mal=0;dire("Préparation des photos…");
  for(const f of F)try{const [b,u]=await reduire(f),p=`photos/client-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}.jpg`;blobs[p]=b;NEUF[p]=u;if(c.photo)c.photos.push(p);else c.photo=p}catch{mal++}
  if(cur==c&&$("#g-photos")){photos();dire(mal?`${mal} photo(s) illisible(s). Essayez en JPG ou PNG.`:"Photos ajoutées. Appuyez sur Enregistrer.",mal)}});
D.addEventListener("input",()=>change=true);
D.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,v=n=>f.elements[n].value.trim(),n=clone(base);
  if(f.dataset.f=="site"){const t=v("tel").replace(/\D/g,"").replace(/^212/,"0");if(!/^0\d{9}$/.test(t))return dire("Le téléphone doit avoir 10 chiffres et commencer par 0.",true),D.scrollTop=0;n.tel=t;n.slogans=lignes(v("slogans"));if(await enregistrer(n))liste("Enregistré. Le site est à jour.");D.scrollTop=0;return}
  if(!cur.photo)return dire("Ajoutez au moins une photo.",true);
  const c=cur;for(const k of["marque","modele","type","couleur","gen","carburant","moteur","main"])c[k]=v(k);for(const k of["annee","prix","km","cv","coffre"])c[k]=nb(v(k));
  c.dim=[0,1,2,3].map(j=>nb(v("dim"+j)));c.vendu=f.elements.vendu.checked;c.vu=lignes(v("vu"));if(f.elements.modele_ph)c.sansmodele=!f.elements.modele_ph.checked;
  c.textes={ar:v("ar"),d:v("d"),plus:lignes(v("plus")),opt:lignes(v("opt")),pour:[...f.querySelectorAll("[name=pour]:checked")].map(x=>x.value)};
  if(idx<0){const s=(c.marque+"-"+c.modele).normalize("NFD").replace(/[^\w-]+/g,"-").toLowerCase();let id="v-"+s,k=2;while(n.voitures.some(x=>x.id==id))id="v-"+s+"-"+k++;c.id=id;n.voitures.unshift(c)}else n.voitures[idx]=c;
  if(await enregistrer(clone(n))){liste("Enregistré. Le site est à jour.");D.scrollTop=0}});
D.addEventListener("click",async e=>{const b=e.target.closest("[data-a]");if(!b||occupe)return;const a=b.dataset.a,i=+b.dataset.i;
  if(a=="fermer")D.close();else if(a=="retour"){if(change&&!b.dataset.sur){b.dataset.sur=1;b.textContent="Quitter sans enregistrer";return}blobs={};liste()}else if(a=="ajouter")fiche(-1);else if(a=="modifier")fiche(i);
  else if(a=="monter"){const n=clone(base);n.voitures.splice(i-1,0,n.voitures.splice(i,1)[0]);if(await enregistrer(n,"Ordre enregistré."))liste("Ordre enregistré.")}
  else if(a=="premiere"||a=="retirer"){const P=[cur.photo,...cur.photos],[p]=P.splice(+b.dataset.p,1);if(a=="premiere")P.unshift(p);placer(P);photos();change=true}
  else if(a=="supprimer"){if(!b.dataset.sur){b.dataset.sur=1;b.textContent="Appuyez encore pour supprimer";return}const n=clone(base);n.voitures.splice(idx,1);if(await enregistrer(n,"Voiture supprimée.")){location.hash="";liste("Voiture supprimée.");D.scrollTop=0}}});
D.addEventListener("cancel",e=>{if(occupe||$("[data-f=voiture]"))e.preventDefault()});
document.addEventListener("click",e=>{const g=e.target.closest("[data-gerer]"),m=e.target.closest("[data-edit]");if(!g&&!m)return;if(g)liste();else fiche(base.voitures.findIndex(c=>c.id==m.dataset.edit));if(!D.open)D.showModal()});
/* après un enregistrement, le site se recharge : on revient à la liste */
try{const [q,m]=JSON.parse(sessionStorage.getItem("gestion")||"[0]");sessionStorage.removeItem("gestion");if(Date.now()-q<60000){liste(m);D.showModal()}}catch{}
})();
