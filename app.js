{ const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],S=STOCK,MOD=window.MODELES||{};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt()+";"),telF=TEL.replace(/(\d\d)(?=\d)/g,"$1 "),wa=t=>`https://wa.me/212${TEL.slice(1)}?text=${encodeURIComponent(t)}`;
const nom=c=>c.marque+" "+c.modele,prix=c=>c.prix?c.prix.toLocaleString("fr-FR")+" DH":"Prix sur appel",main=c=>`photos/${c.id}.webp`,mm=v=>(v/1000).toLocaleString("fr-FR",{minimumFractionDigits:2})+" m";
const ask=c=>`Bonjour Auto Hamza, je suis intéressé(e) par la ${nom(c)}${c.annee?" "+c.annee:""} (${c.couleur.toLowerCase()}). Quel est son prix et est-elle disponible ?`;
$$("[data-tel]").forEach(a=>{a.href="tel:+212"+TEL.slice(1);a.querySelector("span").textContent=telF;a.setAttribute("aria-label","Appeler le "+telF)});
$$("[data-wa]").forEach(a=>{a.href=wa("Bonjour Auto Hamza, je cherche une voiture automatique.");a.target="_blank";a.rel="noopener"});

/* accueil */
const show=i=>{const c=S[i];$("#hpic img").src=main(c);$("#hpic img").alt=`${nom(c)}, ${c.couleur.toLowerCase()}`;$("#hpic").href=$("#hsee").href="#"+c.id;$("#hname").innerHTML=`<b>${esc(nom(c))}${c.annee?" "+c.annee:""}</b><br>${esc(c.couleur)}, boîte automatique`;$$("#hstrip button").forEach((b,j)=>b.setAttribute("aria-pressed",i==j))};
$("#hstrip").innerHTML=S.map(c=>`<button aria-label="${esc(nom(c))}"><img src="${main(c)}" alt="" loading="lazy" width="150" height="100"></button>`).join("");$$("#hstrip button").forEach((b,i)=>b.onclick=()=>show(i));show(0);

/* stock */
let type="",cmp=new Set();const uniq=k=>[...new Set(S.map(c=>c[k]))].sort((a,b)=>a.localeCompare(b,"fr"));
$("#types").innerHTML=["",...uniq("type")].map(t=>`<button data-t="${t}" aria-pressed="${!t}">${t||"Toutes"}</button>`).join("");
$("#marque").innerHTML='<option value="">Toutes</option>'+uniq("marque").map(m=>`<option>${esc(m)}</option>`).join("");
$("#v-auto").innerHTML='<option value="">Je ne sais pas encore</option>'+S.map(c=>`<option value="${c.id}">${esc(nom(c))}</option>`).join("");
const card=c=>`<article class="card"><a class="pic" href="#${c.id}" tabindex="-1"><img src="${main(c)}" alt="${esc(nom(c))}, ${esc(c.couleur.toLowerCase())}" loading="lazy" width="1170" height="780">${c.vendu?'<span class="sold">Vendue</span>':""}</a><div class="b"><h3><a href="#${c.id}">${esc(nom(c))}</a></h3><p>${c.annee?c.annee+", ":""}${esc(c.type)}, automatique<br>${esc(c.couleur)}${c.km?`, ${c.km.toLocaleString("fr-FR")} km`:""}</p><p class="price">${prix(c)}</p><div class="foot"><label class="cmp"><input type="checkbox" id="cmp-${c.id}" data-c="${c.id}" ${cmp.has(c.id)?"checked":""}>Comparer</label><a class="see" href="#${c.id}">Voir la fiche</a></div></div></article>`;
const plain=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const list=()=>{const q=plain($("#q").value).split(/\s+/),m=$("#marque").value,t=$("#tri").value;let r=S.filter(c=>(!type||c.type==type)&&(!m||c.marque==m)&&q.every(w=>plain([nom(c),c.annee,c.couleur,c.type,...c.vu].join(" ")).includes(w)));
 if(t)r=[...r].sort({an:(a,b)=>(b.annee||0)-(a.annee||0),nom:(a,b)=>nom(a).localeCompare(nom(b),"fr"),long:(a,b)=>a.dim[0]-b.dim[0]}[t]);
 $("#count").textContent=r.length+(r.length>1?" voitures automatiques":" voiture automatique");$("#grid").innerHTML=r.map(card).join("")||'<p class="none">Aucune voiture ne correspond. Élargissez la recherche ou appelez-nous.</p>'};
$("#types").onclick=e=>{const b=e.target.closest("button");if(!b)return;type=b.dataset.t;$$("#types button").forEach(x=>x.setAttribute("aria-pressed",x==b));list()};
["#q","#marque","#tri"].forEach(i=>$(i).oninput=list);list();

/* comparaison */
const bar=()=>{$("#cmpbar").hidden=!cmp.size;$("#cmpbar span").textContent=cmp.size<2?"Choisissez une deuxième voiture":cmp.size+" voitures choisies";$("#cmpgo").disabled=cmp.size<2;$$("[data-c]").forEach(i=>{i.checked=cmp.has(i.dataset.c);i.disabled=cmp.size>2&&!i.checked})};
$("#grid").addEventListener("change",e=>{const id=e.target.dataset.c;if(id){cmp[e.target.checked?"add":"delete"](id);bar()}});
$("#cmpx").onclick=()=>{cmp.clear();bar()};
$("#cmpgo").onclick=()=>{const C=S.filter(c=>cmp.has(c.id)),R=[["Prix",prix],["Année",c=>c.annee||"À demander"],["Carrosserie",c=>c.type],["Couleur",c=>c.couleur],["Longueur",c=>mm(c.dim[0])],["Hauteur",c=>mm(c.dim[2])],["Coffre",c=>c.coffre?c.coffre+" L":"À demander"],["Équipements visibles",c=>c.vu.join(", ")]];
 $("#dlg").innerHTML=`<h2>Comparaison</h2><div class="scroll"><table><thead><tr><td></td>${C.map(c=>`<th><img src="${main(c)}" alt="">${esc(nom(c))}</th>`).join("")}</tr></thead><tbody>${R.map(([n,f])=>`<tr><th>${n}</th>${C.map(c=>`<td>${esc(f(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div><button class="btn">Fermer</button>`;$("#dlg").showModal();$("#dlg .btn").onclick=()=>$("#dlg").close()};

/* fiche */
const fiche=c=>{const own=[[main(c),"Notre voiture","Photo d'Auto Hamza"],...(c.photos||[]).map(p=>[p,"Notre voiture","Photo d'Auto Hamza"]),...c.zooms.map(([t,x,y,z])=>[main(c),t,"Gros plan de notre voiture",`transform-origin:${x}% ${y}%;transform:scale(${z})`])],mod=(MOD[c.id]||[]),P=[...own,...mod.map(m=>[m.f,m.t,"Même modèle, pas cette voiture : couleur et équipement peuvent différer. "+m.a+", "+m.l])];
 const im=(p,l)=>`<img src="${esc(p[0])}" alt="${esc(p[1]+", "+nom(c))}" ${l?'loading="lazy"':""} style="${p[3]||""}">`,d=(n,v)=>`<div><dt>${n}</dt><dd${v?"":' class="ask"'}>${esc(v||"À demander")}</dd></div>`;
 $("#fiche").innerHTML=`<div class="car"><a class="back" href="#stock">Retour aux voitures</a><div class="top"><div><div class="gal" id="gal" tabindex="0" aria-label="Photos">${P.map((p,i)=>`<figure>${im(p,i)}<figcaption><b>${esc(p[1])}</b>${esc(p[2])}</figcaption></figure>`).join("")}</div><div class="ctl"><span id="pos"></span><div><button aria-label="Photo précédente">←</button><button aria-label="Photo suivante">→</button></div></div><div class="chips jump">${[["Notre voiture",0],["Extérieur du modèle",mod.findIndex(m=>!m.i)],["Intérieur du modèle",mod.findIndex(m=>m.i)]].filter(x=>x[1]>=0).map(([t,j],k)=>`<button data-j="${k?own.length+j:0}">${t}</button>`).join("")}</div><div class="th">${P.map((p,i)=>`<button aria-label="${esc(p[1])}"><span>${im(p,1)}</span></button>`).join("")}</div></div>
 <aside class="buy"><h1>${esc(nom(c))}</h1><p>${c.annee?c.annee+", ":""}${esc(c.couleur.toLowerCase())}, boîte automatique</p><p class="price">${c.vendu?"Vendue":prix(c)}</p><a class="btn" target="_blank" rel="noopener" href="${wa(ask(c))}">Demander sur WhatsApp</a><a class="btn line" href="tel:+212${TEL.slice(1)}">Appeler le ${telF}</a><p>Paiement au comptant. Visible à Marjane, Meknès.</p></aside></div>
 <div class="tabs"><section><h2>Fiche technique</h2><dl>${d("Année",c.annee)}${d("Modèle",c.gen)}${d("Kilométrage",c.km&&c.km.toLocaleString("fr-FR")+" km")}${d("Boîte","Automatique")}${d("Carburant",c.carburant)}${d("Moteur",c.moteur)}${d("Puissance fiscale",c.cv&&c.cv+" CV")}${d("Première main",c.main)}</dl></section>
 <section><h2>Visible sur la photo</h2><ul class="ticks">${c.vu.map(v=>`<li>${esc(v)}</li>`).join("")}</ul><h2>Dimensions du modèle</h2><dl>${d("Longueur",mm(c.dim[0]))}${d("Largeur",mm(c.dim[1]))}${d("Hauteur",mm(c.dim[2]))}${d("Empattement",mm(c.dim[3]))}${d("Coffre",c.coffre&&c.coffre+" litres")}</dl></section></div>
 <section class="sim"><h2>À voir aussi</h2><div class="grid">${S.filter(x=>x!=c).sort((a,b)=>(b.type==c.type)-(a.type==c.type)).slice(0,3).map(card).join("")}</div></section>
 ${mod.length?`<details class="cred"><summary>Crédits des photos du modèle</summary>${mod.map(m=>`<p>${esc(m.t)} : ${esc(m.a)}, <a href="${esc(m.u)}" target="_blank" rel="noopener">Wikimedia Commons</a>, ${m.lu?`<a href="${esc(m.lu)}" target="_blank" rel="noopener">${esc(m.l)}</a>`:esc(m.l)}, photo recadrée et compressée</p>`).join("")}</details>`:""}</div>`;
 $("#fiche").querySelectorAll(".cmp").forEach(e=>e.remove());
 const g=$("#gal"),T=$$(".th button");let i=0;const go=n=>g.scrollTo({left:(n+P.length)%P.length*g.clientWidth,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}),mark=()=>{i=Math.round(g.scrollLeft/g.clientWidth)||0;$("#pos").textContent=`Photo ${i+1} sur ${P.length}`;T.forEach((b,j)=>b.setAttribute("aria-current",i==j))};
 g.onscroll=mark;mark();T.forEach((b,j)=>b.onclick=()=>go(j));$$(".jump button").forEach(b=>b.onclick=()=>go(+b.dataset.j));const [p,n]=$$(".ctl button");p.onclick=()=>go(i-1);n.onclick=()=>go(i+1);g.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();go(i+k)}};$("#v-auto").value=c.id;msg()};

/* visite */
const txt=()=>{const c=S.find(x=>x.id==$("#v-auto").value),j=$("#v-jour").value.split("-");return`Bonjour Auto Hamza${$("#v-nom").value?", je suis "+$("#v-nom").value.trim():""}. Je voudrais venir voir ${c?"la "+nom(c):"vos voitures automatiques"}${j[2]?` le ${j[2]}/${j[1]}/${j[0]}`:""}.${$("#v-msg").value?" "+$("#v-msg").value.trim():""}`},msg=()=>$("#v-go").href=wa(txt());
$("#visite").addEventListener("input",msg);$("#visite").onsubmit=e=>e.preventDefault();msg();
$("#v-copy").onclick=()=>navigator.clipboard.writeText(txt()).then(()=>$("#v-ok").textContent="Message copié.",()=>$("#v-ok").textContent=txt());

/* une adresse par voiture */
const route=()=>{const h=location.hash.slice(1),c=S.find(x=>x.id==h),shared=h=="achat"||h=="contact";if(c){$("#home").hidden=true;$("#fiche").hidden=false;fiche(c);scrollTo({top:0,behavior:"instant"})}else if(!shared||$("#fiche").hidden){$("#fiche").hidden=true;$("#home").hidden=false;if(h)document.getElementById(h)?.scrollIntoView()}};
addEventListener("hashchange",route);route(); }
