/* « Gérer mon site » : visible seulement par le propriétaire, dans le site ouvert sur claude.ai.
   Enregistrer écrit donnees.js et les nouvelles photos dans une nouvelle version du site. */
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

const utilises=b=>new Set(b.voitures.flatMap(c=>[c.photo,...c.photos]));
async function enregistrer(neuf){
  if(occupe)return false;occupe=true;$$("button").forEach(b=>b.disabled=true);dire("Enregistrement en cours…");
  const u=utilises(neuf),files={"donnees.js":"window.GESTION="+JSON.stringify(neuf).replace(/</g,"\\u003c")+";\n"};
  for(const p in blobs)if(u.has(p))files[p]=blobs[p];
  for(const p of utilises(base))if(p.startsWith("photos/client-")&&!u.has(p))files[p]=null;
  try{
    await art.publish(files);
    base=neuf;blobs={};STOCK.splice(0,STOCK.length,...clone(neuf.voitures));window.TEXTES=Object.fromEntries(STOCK.map(c=>[c.id,c.textes]));window.SLOGANS=neuf.slogans;
    SITE.remplir();return true;
  }catch(e){
    dire({conflict:"Le site a été modifié ailleurs entre-temps. Rechargez la page, puis refaites ce changement.",
      capability_disabled:"Enregistrement impossible tant que le site est ouvert au public. Remettez-le en privé avec le bouton de partage, enregistrez, puis partagez-le de nouveau.",
      too_large:"Les photos sont trop lourdes. Enregistrez-en moins à la fois.",
      rate_limited:"Trop d'enregistrements d'un coup. Attendez une minute, puis réessayez.",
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
let cur=null,idx=-1;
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
  photos();D.scrollTop=0;
}
const nb=v=>{const n=parseInt(String(v).replace(/\D/g,""),10);return n||null},lignes=v=>v.split("\n").map(x=>x.trim()).filter(Boolean);
const reduire=f=>new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const m=new Image();m.onerror=rej;m.onload=()=>{const k=Math.min(1,1600/Math.max(m.naturalWidth,m.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(m.naturalWidth*k);c.height=Math.round(m.naturalHeight*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height);c.toBlob(b=>b?res([b,c.toDataURL("image/jpeg",.84)]):rej(),"image/jpeg",.84)};m.src=r.result};r.readAsDataURL(f)});

D.addEventListener("change",async e=>{if(e.target.type!="file")return;const c=cur,F=[...e.target.files];e.target.value="";let mal=0;dire("Préparation des photos…");
  for(const f of F)try{const [b,u]=await reduire(f),p=`photos/client-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}.jpg`;blobs[p]=b;NEUF[p]=u;if(c.photo)c.photos.push(p);else c.photo=p}catch{mal++}
  if(cur==c&&$("#g-photos")){photos();dire(mal?`${mal} photo(s) illisible(s). Essayez en JPG ou PNG.`:"Photos ajoutées. Appuyez sur Enregistrer.",mal)}});
D.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,v=n=>f.elements[n].value.trim(),n=clone(base);
  if(f.dataset.f=="site"){const t=v("tel").replace(/\D/g,"").replace(/^212/,"0");if(!/^0\d{9}$/.test(t))return dire("Le téléphone doit avoir 10 chiffres et commencer par 0.",true),D.scrollTop=0;const autre=t!=base.tel;n.tel=t;n.slogans=lignes(v("slogans"));if(await enregistrer(n))liste(autre?"Enregistré. Le nouveau numéro s'affichera à la prochaine ouverture du site.":"Enregistré.");D.scrollTop=0;return}
  if(!cur.photo)return dire("Ajoutez au moins une photo.",true);
  const c=cur;for(const k of["marque","modele","type","couleur","gen","carburant","moteur","main"])c[k]=v(k);for(const k of["annee","prix","km","cv","coffre"])c[k]=nb(v(k));
  c.dim=[0,1,2,3].map(j=>nb(v("dim"+j)));c.vendu=f.elements.vendu.checked;c.vu=lignes(v("vu"));if(f.elements.modele_ph)c.sansmodele=!f.elements.modele_ph.checked;
  c.textes={ar:v("ar"),d:v("d"),plus:lignes(v("plus")),opt:lignes(v("opt")),pour:[...f.querySelectorAll("[name=pour]:checked")].map(x=>x.value)};
  if(idx<0){const s=(c.marque+"-"+c.modele).normalize("NFD").replace(/[^\w-]+/g,"-").toLowerCase();let id="v-"+s,k=2;while(n.voitures.some(x=>x.id==id))id="v-"+s+"-"+k++;c.id=id;n.voitures.unshift(c)}else n.voitures[idx]=c;
  if(await enregistrer(clone(n))){liste("Enregistré. Le site est à jour.");D.scrollTop=0}});
D.addEventListener("click",async e=>{const b=e.target.closest("[data-a]");if(!b||occupe)return;const a=b.dataset.a,i=+b.dataset.i;
  if(a=="fermer")D.close();else if(a=="retour"){blobs={};liste()}else if(a=="ajouter")fiche(-1);else if(a=="modifier")fiche(i);
  else if(a=="monter"){const n=clone(base);n.voitures.splice(i-1,0,n.voitures.splice(i,1)[0]);if(await enregistrer(n))liste("Ordre enregistré.")}
  else if(a=="premiere"||a=="retirer"){const P=[cur.photo,...cur.photos],[p]=P.splice(+b.dataset.p,1);if(a=="premiere")P.unshift(p);placer(P);photos()}
  else if(a=="supprimer"){if(!b.dataset.sur){b.dataset.sur=1;b.textContent="Appuyez encore pour supprimer";return}const n=clone(base);n.voitures.splice(idx,1);if(await enregistrer(n)){location.hash="";liste("Voiture supprimée.");D.scrollTop=0}}});
D.addEventListener("cancel",e=>{if(occupe||$("[data-f=voiture]"))e.preventDefault()});
document.addEventListener("click",e=>{const g=e.target.closest("[data-gerer]"),m=e.target.closest("[data-edit]");if(!g&&!m)return;if(g)liste();else fiche(base.voitures.findIndex(c=>c.id==m.dataset.edit));if(!D.open)D.showModal()});
})();
