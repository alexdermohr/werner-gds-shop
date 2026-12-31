import {art} from './kunst.js'

const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const main=$('main'), dialog=$('#modal'), euro=n=>(n/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'})
const escape=s=>String(s??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]))
const uid=()=>crypto.randomUUID().replaceAll('-','')
const icon=key=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({
 heart:'<path d="M12 21S2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-10 13-10 13Z"/>',
 bag:'<path d="M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 wall:'<rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="9" cy="8" r="2"/><path d="m3 17 6-5 4 3 4-6 4 4"/>'
})[key]}</svg>`
const arrow=icon('arrow')
const cfg={
  "products": {
    "plakat": {
      "name": "Plakatdruck",
      "info": "DIN A1 hoch · 594 × 841 mm · 135 g/m² matt · 4/0-farbig. Die Auflage bestimmt den Staffelpreis.",
      "sizes": [
        [
          "a1",
          "DIN A1 hoch",
          594,
          841
        ]
      ],
      "active": true
    },
    "laden": {
      "name": "Geschäftsplakat",
      "info": "Text und Anlass für den lokalen Aushang wählen. Die Vorschau zeigt eine Gestaltungsidee. Gestaltungskosten werden angefragt.",
      "sizes": [
        [
          "a1",
          "DIN A1 hoch",
          594,
          841
        ],
        [
          "a2",
          "DIN A2 hoch",
          420,
          594
        ]
      ],
      "active": true
    },
    "frei": {
      "name": "Sonderformat",
      "info": "Breite und Höhe selbst festlegen. Papier, Druckverfahren und Machbarkeit nach Rücksprache.",
      "sizes": [
        [
          "frei",
          "Freies Maß",
          0,
          0
        ]
      ],
      "active": true
    },
    "leinwand": {
      "name": "Leinwand",
      "info": "Quadratische Leinwand auf Keilrahmen. Motiv auswählen oder ein eigenes Bild vor Ort ausprobieren.",
      "sizes": [
        [
          "l80",
          "80 × 80 cm",
          800,
          800
        ],
        [
          "l100",
          "100 × 100 cm",
          1000,
          1000
        ],
        [
          "l120",
          "120 × 120 cm",
          1200,
          1200
        ],
        [
          "l140",
          "140 × 140 cm",
          1400,
          1400
        ]
      ],
      "active": true
    },
    "poster": {
      "name": "Kunstdruck",
      "info": "Quadratischer Motivdruck auf Papier. Rahmen und Aufhängung sind nicht eingeplant.",
      "sizes": [
        [
          "p40",
          "40 × 40 cm",
          400,
          400
        ],
        [
          "p50",
          "50 × 50 cm",
          500,
          500
        ],
        [
          "p70",
          "70 × 70 cm",
          700,
          700
        ],
        [
          "p100",
          "100 × 100 cm",
          1000,
          1000
        ]
      ],
      "active": true
    },
    "trio": {
      "name": "Dreiteiler",
      "info": "Ein Motiv über drei gleich breite Leinwände. Die Maße gelten für alle drei Teile zusammen, ohne Wandabstand.",
      "sizes": [
        [
          "t90",
          "90 × 60 cm gesamt",
          900,
          600
        ],
        [
          "t120",
          "120 × 80 cm gesamt",
          1200,
          800
        ],
        [
          "t150",
          "150 × 100 cm gesamt",
          1500,
          1000
        ]
      ],
      "active": true
    },
    "wand": {
      "name": "Wandbild",
      "info": "Individuelle Breite und Höhe. Wahlweise Tapete oder selbstklebender Druck. Die Eignung des Untergrunds wird vorab geklärt.",
      "sizes": [
        [
          "vlies",
          "Fototapete",
          0,
          0
        ],
        [
          "folie",
          "Wandfolie",
          0,
          0
        ]
      ],
      "active": true
    }
  },
  "tiers": {
    "1": 2100,
    "5": 3600,
    "10": 5300,
    "20": 9700,
    "50": 13000,
    "75": 13500,
    "100": 14000,
    "150": 15000,
    "200": 16000,
    "300": 18000
  },
  "art": [
    "Frequenz",
    "Blüte",
    "Balance",
    "Horizont",
    "Gezeiten",
    "Morgenrot",
    "Bogen",
    "Orbit",
    "Kiesel",
    "Fächer",
    "Terrassen",
    "Nachtschwärmer"
  ],
  "version": 1,
  "unitPrices": {
    "l80": null,
    "l100": null,
    "l120": null,
    "l140": null,
    "p40": null,
    "p50": null,
    "p70": null,
    "p100": null,
    "t90": null,
    "t120": null,
    "t150": null
  }
}
let cart=[],fav=[],files=new Map(),toast,configCleanup=null
const imgFile=f=>f&&['image/jpeg','image/webp','image/png','image/avif','image/heic','image/heif'].includes(f.type)
const isPrint=k=>['plakat','laden','frei'].includes(k)
const name=k=>escape(cfg.products[k].name)
const enabled=k=>Object.hasOwn(cfg.products,k)&&cfg.products[k].active
const firstWall=()=>Object.keys(cfg.products).find(k=>enabled(k)&&!isPrint(k))
const where=()=>location.hash.slice(1).split('/')[0]||'start'
const tile=(url,label,style='btn')=>`<a href="#${url}" class="${style}">${escape(label)} ${arrow}</a>`
const options=(a,v)=>a.map(x=>`<option ${x===v?'selected':''}>${escape(x)}</option>`).join('')
const opt=(k,s,v)=>`<option value="${escape(k)}" ${k===v?'selected':''}>${escape(s)}</option>`
const val=(s,def)=>$(s)?.value??def
function notify(s){clearTimeout(toast);$('.toast').textContent=s;$('.toast').classList.add('visible');toast=setTimeout(()=>$('.toast').classList.remove('visible'),4500)}
function show(s){
 dialog.innerHTML=`<div class="row"><b class="eyebrow" id="modalHeading">GDS · Druckstudio</b><button class="x" aria-label="Schließen">×</button></div>${s}`
 dialog.querySelector('.x').onclick=()=>dialog.close()
 dialog.showModal()
}
function badges(){
 $('#basket').innerHTML=icon('bag')+`<span>Warenkorb</span><b>${cart.length}</b>`
 $('#basket').setAttribute('aria-label','Warenkorb, '+cart.length+' Positionen')
 $('#faves').innerHTML=icon('heart')+(fav.length?`<b>${fav.length}</b>`:'')
}
function navigation(){
 $('#nav').innerHTML=[['druck','Plakate'],['motive','Wandbilder'],['service','Druckservice']].map(([k,t])=>`<a href="#${k}" ${where()===k?'aria-current="page"':''}>${t}</a>`).join('')
 $('#nav').classList.remove('open')
 $('#menu').setAttribute('aria-expanded','false')
 badges()
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')))
const families=['Grafik','Landschaft','Grafik','Landschaft','Landschaft','Landschaft','Grafik','Geometrie','Grafik','Geometrie','Landschaft','Geometrie']
const heart=i=>`<button class="like" data-fav="${i}" aria-label="${escape(cfg.art[i])} merken" aria-pressed="${fav.includes(i)}">${icon('heart')}</button>`
const cards=indices=>indices.map(i=>`<article class="card"><a href="#produkt/${firstWall()}/${i}"><div class="swatch">${art(i)}</div><div class="row"><h3>${escape(cfg.art[i])}</h3>${arrow}</div><span class="sub">${families[i]} · ${String(i+1).padStart(2,'0')}</span></a>${heart(i)}</article>`).join('')
function intro(label,title,body){return `<div class="intro"><span class="eyebrow">${label}</span><h1>${title}</h1><p>${body}</p></div>`}
function landing(){
 const target=enabled('plakat')?'produkt/plakat':Object.keys(cfg.products).some(k=>enabled(k)&&isPrint(k))?'druck':'motive'
 return `<section class="wrap hero"><div class="heroCopy"><span class="eyebrow"><i></i> Druckstudio aus Buxtehude</span><h1>Großes <br>vor<span class="accent">.</span></h1>
 <p>Plakate für den Laden um die Ecke und Kunst für die eigenen vier Wände.</p>
 <div class="actions">${tile(target,enabled('plakat')?'Plakat gestalten':'Produkte entdecken')}${firstWall()?'<a class="quiet" href="#motive">Wandbilder ansehen</a>':''}</div></div>
 <figure class="photo"><img src="./assets/atelier.webp" alt="Farbintensive Plakate in Rot, Gelb und Flieder" fetchpriority="high"><figcaption>GDS &nbsp; / &nbsp; Druckstudien</figcaption></figure></section>
 ${printCards()}
 ${firstWall()?`<section class="smoke"><div class="wrap gridRoom"><figure class="living"><img src="./assets/raum.webp" alt="Wohnraum mit rostbraunem Sofa"><div>${art(3)}</div></figure><div><span class="eyebrow">Für zu Hause</span><h2>Passt das<br>über mein Sofa?</h2><p>Probieren Sie Motive und Größen direkt an Ihrer Wand aus. Das Raumfoto bleibt in Ihrem Browser.</p>${tile('produkt/'+firstWall()+'/3/raum','Raumvorschau öffnen')}</div></div></section>
 <section class="wrap section"><div class="row heading"><h2>Aus dem Atelier</h2>${tile('motive','Alle Motive','link')}</div><div class="gallery">${cards([0,5,1,7])}</div></section>`:''}
 <div class="wrap note"><h3>Mehr als ein Plakat?</h3>${tile('service','Aufsteller und Verkaufsförderung','link')}</div>`
}
function printCards(){
 let types=['plakat','laden','frei'].filter(enabled)
 if(!types.length)return ''
 return `<section class="wrap section printSection"><div class="row heading"><h2>Plakate drucken</h2><span class="sub">Eigene Datei oder Entwurf</span></div><div class="prints">${types.map(k=>`<a href="#produkt/${k}" class="printCard ${k}"><div class="demo"><div>${art(({plakat:0,laden:1,frei:2})[k],.72)}<strong>${({plakat:'FORM',laden:'HEUTE<br>OFFEN',frei:''})[k]}</strong></div></div><div class="row"><h3>${name(k)}</h3>${arrow}</div><p>${k==='plakat'?'A1 · Zehn Auflagen zur Wahl':k==='laden'?'Eigene Überschrift · A1 oder A2':'Freies Maß · Individuelle Anfrage'}</p></a>`).join('')}</div></section>`
}
function gallery(only){
 let ids=only?fav:cfg.art.map((_,i)=>i)
 main.innerHTML=`<div class="wrap page">${intro('GDS / Edition 01',only?'Merkliste':'Wandbilder',only?'Ihre Auswahl bleibt bis zum Neuladen in diesem Tab.':'Zwölf eigene Motivstudien. Wählen Sie ein Motiv und probieren Sie es in Ihrem Raum aus.')}
 ${!only?`<div class="pills">${['Alle','Grafik','Landschaft','Geometrie'].map((t,j)=>`<button aria-pressed="${!j}">${t}</button>`).join('')}</div>`:''}
 <div class="gallery" id="gallery"></div></div>`
 function draw(f='Alle'){
 const filtered=ids.filter(i=>f==='Alle'||families[i]===f)
 $('#gallery').innerHTML=!firstWall()?'<p>Die Bildkollektion pausiert.</p>':filtered.length?cards(filtered):tile('motive','Motive entdecken')
 }
 draw()
 $$('.pills button').forEach(b=>b.onclick=()=>{$$('.pills button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw(b.textContent)})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-fav]');if(!b)return
 const i=+b.dataset.fav
 fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i]
 badges()
 b.setAttribute('aria-pressed',String(fav.includes(i)))
 if(where()==='favoriten')gallery(true)
})
function cost(i){
 if(i.source==='Gestaltung')return null
 const unit=cfg.unitPrices[i.format]
 return i.kind==='plakat'?cfg.tiers[i.qty]??null:unit?unit*i.qty:null
}
function desc(i){return `${i.w} × ${i.h} mm · ${i.qty} ${i.kind==='trio'?'Sets':'Stück'}`}
function renderArt(i,url=''){
 const val=i.title.trim()
 return `<div class="paper ${i.kind==='trio'?'triptych':''}" style="--ratio:${i.w/i.h};aspect-ratio:${i.w}/${i.h}">${url?`<img alt="Eigene Vorschau" src="${url}">`:art(i.art,i.w/i.h)}${i.kind==='laden'?`<strong style="font-size:${val.length>20?11:val.length>11?14:18}cqw">${escape(val)}</strong>`:''}</div>`
}

function product(k,a,id){
 if(!enabled(k)){main.innerHTML=`<div class="page wrap"><h2>Dieses Produkt ist zurzeit nicht verfügbar.</h2>${tile('start','Zur Auswahl')}</div>`;return}
 const edit=cart.find(x=>x.key===id&&x.kind===k)
 const i=edit?{...edit}:{kind:k,art:cfg.art[+a]?+a:k==='laden'?1:k==='frei'?2:0,title:k==='laden'?'Heute offen':'',qty:1,key:uid(),source:isPrint(k)?(k==='laden'?'Gestaltung':'Datei folgt'):'Motiv'}
 let file=files.get(i.key),imageURL=imgFile(file)?URL.createObjectURL(file):'',roomURL='',zoom=100,x=50,y=32,room=false
 const paperURL=()=>i.source==='Eigene Datei'?imageURL:''
 if(i.source==='Eigene Datei'&&!file)i.source='Datei folgt'
 configCleanup=()=>{if(imageURL)URL.revokeObjectURL(imageURL);if(roomURL)URL.revokeObjectURL(roomURL)}
 const types=Object.keys(cfg.products).filter(q=>isPrint(q)===isPrint(k)&&enabled(q))
 main.innerHTML=`<section class="wrap page">
 <div class="crumb"><a href="#start">Start</a> / <a href="#${isPrint(k)?'druck':'motive'}">${isPrint(k)?'Plakate':'Wandbilder'}</a> / ${name(k)}</div>
 <div class="config"><div class="preview"><div class="stage" id="stage"></div>
 <div class="row cap"><span id="format"></span><button class="link" id="roomBtn">${icon('wall')} Im Raum ansehen</button></div>
 <div id="roomTools" hidden><div class="row"><label class="file">Raumfoto wählen oder aufnehmen<input type="file" id="roomFile" accept="image/*" class="sr"></label><button id="roomSave" class="quiet">Ansicht speichern ↓</button></div>
 <label>Sichtbare Wandbreite im Foto (cm, optional)<input id="wallWidth" type="number" min="30" max="5000" step="any" placeholder="z. B. 350"></label><p class="sub" id="scaleNote" role="status"></p>
 <div class="ranges">${['Größe','Horizontal','Vertikal'].map((l,n)=>`<label>${l}<input id="r${n}" type="range" min="${n?0:30}" max="${n?100:180}" value="${[zoom,x,y][n]}"></label>`).join('')}</div>
 <p class="sub">Im Bild verschieben oder Regler nutzen. Nur eine Annäherung bei frontalem Foto. Die Breite bezieht sich auf den ganzen Bildausschnitt. Das Raumfoto bleibt auf Ihrem Gerät.</p></div>
 <p class="sub" id="artnote"></p></div>
 <form id="maker">
 <span class="eyebrow">${isPrint(k)?'Druckauftrag':escape(cfg.art[i.art])+' · Edition 01'}</span>
 <h1>${name(k)}</h1>
 <p id="info"></p>
 <label>Produkt<select id="type">${types.map(q=>opt(q,cfg.products[q].name,k)).join('')}</select></label>
 <label>Format<select id="size"></select></label>
 <div class="two" id="custom"><label>Breite in mm<input type="number" step="1" min="10" max="10000" value="${i.w||700}" id="width"></label><label>Höhe in mm<input type="number" min="10" max="10000" value="${i.h||1000}" id="height"></label></div>
 <label id="occasion">Anlass<select id="preset">
 <option value="">Eigener Entwurf</option>
 <option value="1">Angebot</option><option value="3">Neueröffnung</option>
 <option value="5">Veranstaltung</option><option value="7">Schlussverkauf</option>
 </select></label>
 <label id="letter">Text für den Aushang<input maxlength="36" id="title" value="${escape(i.title)}"></label>
 <label id="lots">Auflage<select id="tier">${Object.keys(cfg.tiers).map(n=>opt(n,n+' Stück'+(cfg.tiers[n]?' · '+euro(cfg.tiers[n]):' · Anfrage'),String(i.qty))).join('')}</select></label>
 <label id="amount">Anzahl<input type="number" id="qty" value="${i.qty}" min="1" max="9999"></label>
 <label>Druckmotiv<select id="source">${options(['Motiv','Eigene Datei','Datei folgt','Gestaltung'],i.source)}</select></label>
 <div id="choose"><div class="row"><b id="artName"></b>${heart(i.art)}</div><div class="thumbs">${cfg.art.map((t,j)=>`<button type="button" aria-label="${escape(t)}" data-index="${j}">${art(j)}</button>`).join('')}</div></div>
 <div id="upload"><label class="file">Datei lokal auswählen<input id="file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="sr"></label><p class="sub" id="check" aria-live="polite"></p>
 <p hidden id="quality" role="status"></p><div hidden id="trim" aria-label="Originalbild mit markiertem Druckbereich"><img alt=""><span></span></div></div>
 <div class="total"><div class="row"><b id="price"></b><span id="unit"></span></div><p class="sub" id="explain"></p></div>
 <button class="btn wide" type="submit">${edit?'Änderung übernehmen':'In den Warenkorb'}${arrow}</button></form></div></section>`
 if(!isPrint(k)&&!edit&&location.hash.endsWith("/raum"))room=true
 const form=$('#maker')
 $('#choose .like').type='button'
 let natural=null
 function update(){
 const product=cfg.products[i.kind]
 const fmt=product.sizes.find(s=>s[0]===$('#size').value)||product.sizes[0]
 i.format=fmt[0]
 i.w=fmt[2]||+val('#width')||1;i.h=fmt[3]||+val('#height')||1
 i.source=val('#source')
 i.qty=+(i.kind==='plakat'?val('#tier'):val('#qty'))
 i.title=i.kind==='laden'?val('#title'):''
 $('#custom').hidden=!!fmt[2]
 for(const input of $$('#custom input')){input.disabled=!!fmt[2];input.required=!fmt[2]}
 $('#occasion').hidden=i.kind!=='laden'
 $('#letter').hidden=i.kind!=='laden';$('#title').required=i.kind==='laden'
 $('#lots').hidden=i.kind!=='plakat';$('#amount').hidden=i.kind==='plakat'
 $('#qty').disabled=i.kind==='plakat';$('#qty').required=i.kind!=='plakat'
 $('#choose').hidden=i.source!=='Motiv'
 $('#upload').hidden=i.source!=='Eigene Datei'
 $('#artName').textContent=cfg.art[i.art]
 const heartBtn=$('#choose .like')
 heartBtn.dataset.fav=i.art;heartBtn.setAttribute('aria-label',cfg.art[i.art]+' merken');heartBtn.setAttribute('aria-pressed',String(fav.includes(i.art)))
 $$('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.index===i.art)))
 $('#format').textContent=i.w+' × '+i.h+' mm'
 const price=cost(i)
 $('#price').textContent=price===null?'Auf Anfrage':euro(price)
 $('#unit').textContent=price===null?'':euro(price/i.qty)+' / Stück'
 $('#explain').textContent=price===null?'Preis und Liefertermin vorab abstimmen.':'Unverbindlicher Richtwert für die Auflage. Steuerbasis, Versand und Termin sind offen.'
 $('#check').textContent=file?file.name+' · '+(file.size/1048576).toFixed(2)+' MB':'JPG, PNG, WebP oder PDF bis 12 MB. Nur lokale Vorschau. Kein Upload.'
 const warning=$('#quality'),trim=$('#trim')
 warning.hidden=true
 trim.hidden=true
 trim.querySelector('img').removeAttribute('src')
 if(fileError){
  warning.hidden=false
  warning.textContent=fileError
 }
 if(natural&&file){
 const [w,h]=natural,ppi=Math.floor(Math.min(w/i.w,h/i.h)*25.4)
 $('#check').textContent+=' · '+w+' × '+h+' px · ca. '+ppi+' ppi.'
 const relative=w*i.h/(h*i.w),crop=Math.abs(relative-1)>.02
 const hints=[]
 if(ppi<150)hints.push('Geringe Auflösung. Schärfe vor dem Druck prüfen.')
 if(crop){
  const percent=Math.round(100*(1-Math.min(relative,1/relative)))
  hints.push('Der helle Rahmen zeigt den Druckbereich. Rund '+percent+' % der '+(relative>1?'Breite':'Höhe')+' entfallen.')
  trim.hidden=false
  trim.style.aspectRatio=w+'/'+h
  trim.style.width='min(100%, '+Math.min(260,175*w/h)+'px)'
  trim.querySelector('img').src=imageURL
  const mark=trim.querySelector('span')
  mark.style.width=Math.min(100,100/relative)+'%'
  mark.style.height=Math.min(100,100*relative)+'%'
 }
 warning.hidden=!hints.length
 warning.textContent=hints.join(' ')
 }
 $('#artnote').textContent=i.source==='Motiv'?'Entwurfsansicht · '+cfg.art[i.art]:paperURL()?'Lokale Bildvorschau · Zuschnitt vor Druck prüfen.':'Beispielmotiv als Platzhalter. Keine Druckfreigabe.'
 $('#stage').classList.toggle('room',room)
 $('#stage').innerHTML=room?`<img class="wall" src="${roomURL||'./assets/raum.webp'}" alt="Raumansicht"><div class="hanging">${renderArt(i,paperURL())}</div>`:renderArt(i,paperURL())
 $('#roomTools').hidden=!room
 $('#roomBtn').innerHTML=icon('wall')+(room?' Nur Motiv ansehen':' Im Raum ansehen')
 position()
 }
 function position(){
 if(!room)return
 const holder=$('.hanging'),box=$('#stage')
 const img=$('.wall'),cw=box.clientWidth,ch=box.clientHeight
 if(!img||!cw||!ch)return
 const ratio=img.naturalWidth&&img.naturalHeight?img.naturalWidth/img.naturalHeight:cw/ch
 const w=Math.min(cw,ch*ratio),h=Math.min(ch,cw/ratio)
 const cm=$('#wallWidth').valueAsNumber,scaled=cm>=30&&cm<=5000
 const desired=w*(scaled?i.w/(10*cm):i.w/3500*zoom/100)
 const width=Math.min(desired,w,h*i.w/i.h)
 const height=width*i.h/i.w
 $('#r0').disabled=scaled
 $('#scaleNote').textContent=scaled?(width+.01<desired?'Zu groß für diesen Ausschnitt. Die Ansicht ist verkleinert.':'Größe aus der Wandbreite berechnet. Zum freien Skalieren das Feld leeren.'):($('#wallWidth').value?'Bitte 30 bis 5000 cm eingeben.':'Größe frei einstellbar.')
 holder.style.width=width+'px'
 holder.style.left=Math.max((cw-w+width)/2,Math.min(x*cw/100,(cw+w-width)/2))+'px'
 holder.style.top=Math.max((ch-h+height)/2,Math.min(y*ch/100,(ch+h-height)/2))+'px'
 }
 function changeType(){
 const product=cfg.products[i.kind]
 $('#size').innerHTML=product.sizes.map(([k,t])=>opt(k,t,i.format)).join('')
 $('#info').textContent=product.info;$('#maker h1').textContent=product.name
 if(i.kind==='laden'&&!$('#title').value)$('#title').value='Heute offen'
 update()
 }
 const stage=$('#stage')
 $('#wallWidth').oninput=position
 stage.addEventListener('load',e=>{if(e.target.matches('.wall'))position()},true)
 const observer=new ResizeObserver(position);observer.observe(stage)
 const cleanup=configCleanup;configCleanup=()=>{observer.disconnect();cleanup()}
 stage.onpointerdown=e=>{if(room){stage.setPointerCapture(e.pointerId);move(e)}}
 stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId))move(e)}
 function move(e){const rect=stage.getBoundingClientRect();x=(e.clientX-rect.left)*100/rect.width;y=(e.clientY-rect.top)*100/rect.height;$('#r1').value=x;$('#r2').value=y;position()}
 $('#roomBtn').onclick=()=>{room=!room;update()}
 $$('.ranges input').forEach(b=>b.oninput=()=>{zoom=+val('#r0');x=+val('#r1');y=+val('#r2');position()})
 $('#roomFile').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 if(!imgFile(f)||f.size>20*1024**2)return notify('Bitte ein Bild bis 20 MB auswählen.')
 const url=URL.createObjectURL(f)
 const img=new Image();img.src=url
 try{await img.decode()}catch{URL.revokeObjectURL(url);return notify('Foto nicht lesbar. Bitte JPG verwenden.')}
 if(roomURL)URL.revokeObjectURL(roomURL);roomURL=url;$('#wallWidth').value='';update()
 }

 $('#roomSave').onclick=async()=>{
  try{
   const wall=$('.wall'),holder=$('.hanging'),box=stage.getBoundingClientRect(),r=holder.getBoundingClientRect()
   await wall.decode()
   const cv=document.createElement('canvas'),scale=Math.min(2,1800/Math.max(box.width,box.height))
   cv.width=Math.round(box.width*scale);cv.height=Math.round(box.height*scale)
   const c=cv.getContext('2d');c.scale(scale,scale)
   c.fillStyle=getComputedStyle(stage).backgroundColor;c.fillRect(0,0,box.width,box.height)
   const s=Math.min(box.width/wall.naturalWidth,box.height/wall.naturalHeight),w=wall.naturalWidth*s,h=wall.naturalHeight*s
   c.drawImage(wall,(box.width-w)/2,(box.height-h)/2,w,h)
   c.translate(r.x-box.x,r.y-box.y)
   const pic=new Image()
   pic.src=paperURL()||'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art(i.art,i.w/i.h).replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(r.width*2)}" height="${Math.ceil(r.height*2)}" `))
   await pic.decode()
   const f=Math.max(r.width/pic.naturalWidth,r.height/pic.naturalHeight),pw=pic.naturalWidth*f,ph=pic.naturalHeight*f
   if(i.kind==='trio'){const gap=r.width*.013;for(let j=0;j<3;j++)c.rect(j*r.width/3+gap/2,0,r.width/3-gap,r.height)}
   else c.rect(0,0,r.width,r.height)
   c.clip();c.drawImage(pic,(r.width-pw)/2,(r.height-ph)/2,pw,ph)
   if(i.kind==='laden'){
    c.fillStyle='#fdffe7';c.fillRect(0,r.height*.33,r.width,r.height*.25)
    c.fillStyle='#241e14';c.font='bold '+r.width*.14+'px Arial';c.fillText(i.title.toUpperCase(),r.width*.05,r.height*.5,r.width*.9)
   }
   const link=document.createElement('a');link.download='GDS-Raumstudie.jpg';link.href=cv.toDataURL('image/jpeg',.92);link.click()
  }catch{notify('Ansicht noch nicht verfügbar. Bitte Bild prüfen.')}
 }
 let revision=0,fileError='',checking=false
 function clearFile(message=''){
  if(imageURL)URL.revokeObjectURL(imageURL)
  imageURL='';file=null;natural=null;fileError=message
 }
 async function assess(){
  const rev=++revision
  checking=true
  natural=null
  if(imageURL){
   const img=new Image();img.src=imageURL
   try{
    await img.decode()
    if(rev!==revision)return
    natural=[img.naturalWidth,img.naturalHeight]
   }catch{
    if(rev!==revision)return
    clearFile('Bild nicht lesbar. Bitte eine andere Datei wählen.')
    $('#file').value=''
   }
  }
  checking=false
  if(form.isConnected)update()
 }
 $('#file').onchange=async e=>{
  const field=e.target,f=field.files[0],rev=++revision
  clearFile()
  checking=true
  update()
  const reject=()=>{
   field.value=''
   clearFile('Keine Datei übernommen. Bitte eine gültige JPG-, PNG-, WebP- oder PDF-Datei bis 12 MB wählen.')
   checking=false
   update()
  }
  if(!f||!f.size||f.size>12*1024**2)return reject()
  const ext=f.name.split('.').pop().toLowerCase()
  let header
  try{header=String.fromCharCode(...new Uint8Array(await f.slice(0,12).arrayBuffer()))}
  catch{if(rev===revision&&form.isConnected)reject();return}
  if(rev!==revision||!form.isConnected)return
  const ok=({jpg:header.startsWith('\xff\xd8\xff'),jpeg:header.startsWith('\xff\xd8\xff'),png:header.startsWith('\x89PNG\r\n\x1a\n'),webp:header.startsWith('RIFF')&&header.slice(8)==='WEBP',pdf:header.startsWith('%PDF-')})
  if(!Object.hasOwn(ok,ext)||!ok[ext]||!f.name.includes('.'))return reject()
  file=f;imageURL=ext==='pdf'?'':URL.createObjectURL(f)
  await assess()
 }
 form.oninput=e=>{
 if(e.target.id==='preset'&&e.target.value){
  const key=e.target.value
  i.art=Number(key)
  $('#title').value=({'1':'Heute im Angebot','3':'Neueröffnung','5':'Live am Samstag','7':'Schlussverkauf'})[key]
  $('#source').value='Motiv'
  $('#maker .eyebrow').textContent=cfg.art[i.art]
 }
 if(['type','source'].includes(e.target.id))$('#preset').value=''
 if(e.target.id==='type'){i.kind=e.target.value;i.format=null;changeType()}
 else if(e.target.id!=='file')update()
 }
 $$('.thumbs button').forEach(b=>b.onclick=()=>{$('#preset').value='';i.art=+b.dataset.index;$('#maker .eyebrow').textContent=cfg.art[i.art];update()})
 form.autocomplete='off'
 form.onsubmit=e=>{
 e.preventDefault();update()
 if(i.kind==='laden'&&!i.title.trim())return notify('Bitte Überschrift eintragen.')
 if(i.source==='Eigene Datei'&&checking)return notify('Datei wird geprüft.')
 if(i.source==='Eigene Datei'&&!file)return notify('Bitte Datei wählen oder „Datei folgt“ einstellen.')
 if(!edit&&cart.length>=24)return notify('Maximal 24 Positionen in der Demo.')
 if(i.source==='Eigene Datei')files.set(i.key,file);else files.delete(i.key)
 if(edit)cart[cart.indexOf(edit)]=i;else cart.push(i)
 saveCart()
 if(edit){location.hash='korb';return}
 show(`<h2>Im Warenkorb</h2><p>${name(i.kind)} · ${desc(i)}</p><div class="actions">${tile('korb','Zum Warenkorb')}${tile('start','Weiter stöbern','quiet')}</div>`)
 }
 changeType();assess()
}

function saveCart(){badges()}
const missing=i=>!enabled(i.kind)||i.source==='Eigene Datei'&&!files.has(i.key)
function itemList(items,mode){
 return items.map((i,n)=>{
 const price=cost(i)
 return `<div class="line"><div class="mini">${i.source==='Motiv'?art(i.art):icon('wall')}</div>
 <div><h3>${name(i.kind)}</h3><span>${escape(desc(i))}</span>
 <p class="sub">${escape(i.source==='Motiv'?cfg.art[i.art]:i.source)} ${escape(i.title)} ${escape(files.get(i.key)?.name)}</p>
 ${missing(i)?'<strong class="bad">Datei erneut wählen oder Produkt prüfen</strong>':''}
 ${mode==='cart'?`<div class="actions"><a class="quiet" href="#produkt/${i.kind}/${i.art}/${i.key}">Bearbeiten</a><button class="quiet" data-remove="${n}">Entfernen</button></div>`:''}</div>
 <b>${price===null?'Anfrage':euro(price)}</b></div>`
 }).join('')
}
function summary(){
 const unknown=cart.some(i=>cost(i)===null),amount=cart.reduce((s,i)=>s+(cost(i)||0),0)
 return `<div class="total"><div class="row"><strong>${unknown?'Positionen mit Preis':'Warenwert'}</strong><b>${amount?euro(amount):'offen'}</b></div><p class="sub">${unknown?'Offene Preise im Angebot klären. ':''}Unverbindliche Richtwerte. Versand und Steuerbasis offen.</p></div>`
}
function basket(){
 if(!cart.length)return `<section class="wrap page">${intro('Druckstudio','Der Warenkorb ist leer.','Die Demo merkt sich Ihre Auswahl nur bis zum Neuladen.')}${tile('start','Studio öffnen')}</section>`
 return `<section class="wrap page">${intro('Druckstudio','Warenkorb','Ihre Auswahl bleibt bis zum Neuladen in diesem Tab. Dateien werden nicht übertragen.')}
 <div class="orderGrid"><div>${itemList(cart,'cart')}</div>
 <aside><h3>${cart.length} ${cart.length===1?'Position':'Positionen'}</h3>${summary()}
 ${cart.some(missing)?'<p>Bitte markierte Positionen bearbeiten oder entfernen.</p>':tile('abschluss','Anfrage vorbereiten','btn wide')}
 <a class="quiet" href="#start">Weiter einkaufen</a></aside></div></section>`
}

function checkout(){
 if(!cart.length||cart.some(missing)){location.hash='korb';return}
 main.innerHTML=`<section class="wrap page">
 ${intro('Demo / Warenkorb','Anfrage vorbereiten','Prüfen Sie die Auswahl. Die Zusammenfassung entsteht in diesem Tab. Nichts wird verschickt oder bestellt.')}
 <div class="orderGrid">
 <form id="previewForm" autocomplete="off">
 <h3>Ihre Druckanfrage</h3>
 <label>Lieferwunsch<select id="delivery">${options(['Noch offen','Versand anfragen','Abholung anfragen'])}</select></label>
 <label>Hinweise für die Druckerei<textarea id="notes" rows="4" maxlength="500" placeholder="Zum Beispiel Einsatzort oder gewünschter Termin"></textarea></label>
 <p class="sub">Bitte keine persönlichen Angaben eingeben. Dateien und Fotos werden weder übertragen noch in den Text übernommen.</p>
 <button class="btn wide" type="submit">Zusammenfassung ansehen ${arrow}</button>
 <a href="#korb" class="quiet">Zurück zum Warenkorb</a></form>
 <aside><h3>Ihre Auswahl</h3>${itemList(cart,'review')}${summary()}</aside>
 </div></section>`
 $('#previewForm').onsubmit=e=>{
   e.preventDefault()
   const lines=['GDS · Unverbindliche Druckanfrage','Entwurf · Nicht versendet','']
   cart.forEach((i,j)=>{
    lines.push(`${j+1}. ${cfg.products[i.kind].name}`,desc(i))
    if(i.kind==='wand')lines.push(cfg.products[i.kind].sizes.find(x=>x[0]===i.format)[1])
    if(i.title)lines.push('Aufdruck · '+i.title)
    lines.push(i.source==='Motiv'?'Motiv · '+cfg.art[i.art]:i.source==='Eigene Datei'?'Eigene Datei · separat nachzureichen':i.source)
    lines.push(cost(i)===null?'Preis anfragen':'Richtwert · '+euro(cost(i)),'')
   })
   const total=cart.reduce((a,i)=>a+(cost(i)||0),0)
   if(total)lines.push('Summe bekannter Richtwerte · '+euro(total))
   if(cart.some(i=>cost(i)===null))lines.push('Einzelne Preise sind offen.')
   lines.push('Lieferung · '+val('#delivery'),val('#notes').trim(),'','Bitte Preis, Steuerbasis, Versandkosten, Druckdaten und Liefertermin bestätigen.')
   const body=lines.join('\n')
   show(`<h2>Ihr Entwurf</h2><p class="sub">Nur auf diesem Gerät. Es wurde keine Anfrage verschickt.</p><pre id="draft"></pre><div class="actions"><button id="save" class="btn">Text speichern ↓</button><button class="quiet" id="print">Drucken</button><button id="back" class="quiet">Bearbeiten</button></div>`)
   $('#draft').textContent=body
   $('#save').onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}))
    a.download='GDS-Druckanfrage.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
   }
   $('#print').onclick=()=>window.print()
   $('#back').onclick=()=>dialog.close()
 }
}
function service(info){
 const sections=info?[
 ['Gestaltungsdemo','Sie können den Druckablauf ausprobieren und eine unverbindliche Zusammenfassung herunterladen. Die Demo nimmt keine Aufträge oder Zahlungen an.'],
 ['Was bleibt auf dem Gerät?','Eine gewählte Druckdatei und Ihr Raumfoto verarbeitet der Browser lokal. Der Shop verschickt weder Dateien noch Angaben. Merkliste und Warenkorb gelten bis zum Neuladen. Heruntergeladene Entwürfe und Raumbilder verbleiben auf Ihrem Gerät.'],
 ['Bereitstellung','Die Website wird über GitHub Pages ausgeliefert. Zum Laden der Seite ruft Ihr Browser die Gestaltung und die Bilder von GitHub ab. Die Demo verwendet keine Analysewerkzeuge oder externen Schriftarten.'],
 ['Bilder und Preise','Die Motive sind Grafikstudien. Atelier und Beispielraum sind KI-Symbolbilder. Die A1-Staffeln dienen ausschließlich zur Orientierung. Verbindliche Preise, Steuern, Versandkosten und Lieferzeiten sind offen.']
 ]:[
 ['Welche Datei passt?','JPG, PNG und WebP lassen sich direkt im Browser betrachten. Bei einer PDF zeigt die Demo nur Dateiname und Größe. Beschnitt, Auflösung und Farbprofil vor dem Druck fachlich prüfen.'],
 ['Was kostet die Lieferung?','Sie können Versand oder Abholung als Wunsch angeben. Kosten, Liefergebiet und Termin müssen für den Auftrag bestätigt werden.'],
 ['Verkaufsförderung','Für Aktionen am Verkaufsort lassen sich Plakate mit Aufstellern, Schaufensterwerbung und Messeflächen kombinieren. Beschreiben Sie im Hinweisfeld, wo das Motiv eingesetzt werden soll.'],
 ['Wie geht es weiter?','Produkte zum Warenkorb hinzufügen, die Auswahl prüfen und den Entwurf als Text speichern. Es wird keine Bestellung ausgelöst.']]
 return `<div class="wrap page narrow">${intro('GDS',info?'Über die Demo':'Druckservice','')}${sections.map(([t,b])=>`<section class="block"><h3>${t}</h3><p>${b}</p></section>`).join('')}${info?tile('start','Zur Startseite'):tile('produkt/frei','Format wählen')}</div>`
}

async function route(){
 if(configCleanup){configCleanup();configCleanup=null}
 dialog.close();navigation()
 const [page,k,a,id]=location.hash.slice(1).split('/')
 main.innerHTML=''
 try{
 switch(page){
 case 'produkt':product(k,a,id);break
 case 'druck':main.innerHTML=printCards()||`<div class="wrap page">${tile('motive','Zur Kollektion')}</div>`;break
 case 'favoriten':case 'motive':gallery(page==='favoriten');break
 case 'korb':main.innerHTML=basket();$$('[data-remove]').forEach(b=>b.onclick=()=>{files.delete(cart.splice(+b.dataset.remove,1)[0].key);saveCart();route()});break
 case 'abschluss':checkout();break
 case 'info':case 'service':main.innerHTML=service(page==='info');break
 default:main.innerHTML=landing()
 }
 document.title=(main.querySelector('h1,h2')?.innerText.replaceAll('\n',' ')||'Studio')+' · GDS Demo'
 window.scrollTo(0,0);main.focus({preventScroll:true})
 }catch(err){main.innerHTML='<div class="wrap page">Ansicht nicht geladen. Bitte neu laden.</div>';console.error(err)}
}

window.addEventListener('hashchange',route)
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 if(a.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(a.hash&&a.hash===location.hash){e.preventDefault();route()}
})
$('.reset').onclick=()=>{
 if(!confirm('Warenkorb, Merkliste und Eingaben aus dieser Demo entfernen?'))return
 location.replace(location.pathname+'#start')
 location.reload()
}
await route()
