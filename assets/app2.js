
const P=[['Corredeiras do Urubuí','Na sede do município','Banho de rio na cidade.',150,205],
['Cachoeira de Iracema','BR-174, perto do km 115','Queda d’água, trilha e rochas.',120,75],
['Cachoeira do Santuário','AM-240, perto do km 12','Quedas cercadas de mata.',225,205],
['Gruta da Judeia','AM-240, perto do km 6','Gruta na floresta. Vá com guia.',190,205],
['Cachoeira Pedra Furada','AM-240, perto do km 57','A água atravessa a rocha.',310,205]];
const I=(k)=>`<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="${{inicio:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',agua:'M3 5h5c2 0 3 1 3 3v8M9 5h6c2 0 3 1 3 3v8M14.5 9v6M3 20q2.25-2 4.5 0t4.5 0t4.5 0t4.5 0',mapa:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',dormir:'M3 19V6M3 15h18v4M21 15v-3a4 4 0 00-4-4H9v7',comer:'M6 3v8M3 3v5a3 3 0 006 0V3M6 11v10M18 21V3c-3 1-4 5-4 10h4',lojas:'M5 8h14l1 13H4zM9 10V6a3 3 0 016 0v4',passeio:'M8 7V4h8v3M5 7h14v14H5zM5 13h14',cidade:'M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6'}[k]}"/></svg>`;
const C=[['dormir','🛏️','Pousadas','#6b3fa0','pousadas'],['comer','🍽️','Onde comer','#b14708','restaurantes'],['lojas','🛍️','Lojas','#96275a','lojas de artesanato']];
let tab='inicio',at=0,sel=[];try{sel=JSON.parse(localStorage.getItem('sel'))||[]}catch(e){}
sel=Array.isArray(sel)?[...new Set(sel)].filter(i=>P[i]):[];
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Presidente Figueiredo AM');
const ext=(u,t)=>`<a class="b on" href="${u}" target="_blank" rel="noopener">${t}</a>`;
let q='';
const nm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const foto=i=>HD.find(f=>f[0]==P[i][0]);
const chave=t=>nm(t).replace(/ d[aeo] /g,' ').replace('corredeiras','corredeira');
const card=i=>`<article class="c"><div class="ph" style="${foto(i)?`background:url('${foto(i)[1]}') center/cover,#1466d8`:''}"><small>${foto(i)?'Foto: '+foto(i)[2]:'Foto em breve'}</small><button data-a="${i}" aria-label="Salvar ${P[i][0]}" aria-pressed="${sel.includes(i)}">${sel.includes(i)?'♥':'♡'}</button></div><h3>${P[i][0]}</h3><small>${P[i][1]}</small><p>${P[i][2]}</p>${ext(maps(P[i][0]),'Como chegar')}</article>`;
const found=()=>P.map((p,i)=>nm(p[0]).includes(nm(q))?card(i):'').join('')+(q?noMapa():'<h2>Outros atrativos do mapa</h2>'+noMapa(true))||'<p>Nada encontrado. Confira a grafia ou procure no mapa.</p>';
// busca também em todos os pontos do mapa ilustrado
function noMapa(tudo){if(!q&&!tudo)return'';return PT.split(';').map(s=>{const a=s.trim().split(',');if(a[3]=='Corredeira')a.splice(3,2,'Corredeira, Gruta e Camping Sta. Lúcia');return a}).filter(a=>nm(a[3]).includes(nm(tudo?'':q))&&!P.some(p=>chave(p[0])==chave(a[3]))).map(([t,,,n,km,av])=>`<article class="c"><h3>${n}</h3><p>${TIPO[t][1]}${km?' · km '+km:''}${av?'<br><b>'+av+'</b>':''}</p>${ext(maps(n),'Como chegar')}</article>`).join('')}
const V={
inicio:()=>`<form class="c search" id="sf"><input id="q" aria-label="Buscar cachoeira" placeholder="Cachoeira, gruta ou balneário?"><button class="on">Buscar</button></form><div class="cats">${[['agua','Cachoeiras','#1466d8'],...C.map(c=>[c[0],c[0]=='comer'?'Comer':c[2],c[3]])].map(c=>`<button data-t="${c[0]}"><span class="ic" style="background:${c[2]}">${I(c[0])}</span>${c[1]}</button>`).join('')}</div><h2>Para conhecer</h2><div class="row">${P.map((p,i)=>card(i)).join('')}</div><h2>Onde comer</h2><div class="row">${[['Café Regional Priscila Urubuí','BR-174, km 107'],['Papaléguas','Av. Sucupira, Centro'],['Churrascaria e Peixaria Urubuí','Estrada Municipal da Cachoeira'],['Sorveteria Thales','Rua Andirás, Centro'],['Restaurante do Mirandinha','Balbina']].map(r=>`<article class="c"><div class="ph" style="background:#b14708">${I('comer')}<small>Foto em breve</small></div><h3>${r[0]}</h3><p>${r[1]}<br><small>Confirme se está aberto</small></p>${ext(maps(r[0]),'Ver no mapa')}</article>`).join('')}</div><div class="c mini">${I('mapa')}<div><h3>Planeje pelo mapa</h3><p>Atrativos na BR-174 e na AM-240</p></div><button data-t="mapa">Abrir mapa</button></div><div class="c" style="background:linear-gradient(135deg,#0b3fae,#1466d8);color:#fff;border:0;text-align:center;padding:24px"><span class="ic" style="background:#fff;color:#1450c8;margin:0 auto 12px"><svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18"/></svg></span><h3>Informação oficial</h3><p>Veja também o portal de turismo da prefeitura.</p><a class="b" style="background:#fff;color:#0b3fae;border-radius:999px;padding:8px 24px;font-weight:700" target="_blank" rel="noopener" href="https://www.presidentefigueiredo.am.gov.br/portal-de-turismo-guia/#mapa">Abrir portal ↗</a></div><div class="c"><h3>Viaje com segurança</h3><p>O sinal pode falhar. Avise alguém sobre o seu roteiro.</p><div class="g">${[['tel:193','Bombeiros','193','#b91c1c','M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 2 2 2 2 2s0-4 1-7z'],['tel:192','SAMU','192','#c2410c','M9 4h6v5h5v6h-5v5H9v-5H4V9h5z'],['tel:190','Polícia','190','#1e3a8a','M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z'],['tel:+559233242929','CAT · Atendimento ao Turista','(92) 3324-2929','#0f766e','M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7.5v.5']].map(e=>`<a class="b" style="flex-direction:column;padding:12px;text-align:center" href="${e[0]}"><span class="ic" style="background:${e[3]}"><svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><path d="${e[4]}"/></svg></span><b>${e[1]}</b>${e[2]}</a>`).join('')}</div><p><small>CAT: BR-174, km 107. Confirme o horário antes de ir.</small></p></div>`,
cidade:()=>`<h2>Festas e eventos</h2><p>Programação da Prefeitura. Confirme as datas de cada edição.</p><div class="list">${[['Festa do Cupuaçu','Festa anual','Sabores do cupuaçu, artesanato e feira da agroindústria.','#b14708'],['Aniversário da cidade','Dezembro','Música, esporte, cultura e lazer para a família.','#1450c8'],['Festival de Verão','Setembro em 2026','Shows e torneios no Parque do Urubuí e na Praça da Cultura.','#0e7490'],['Festival Folclórico','Data a confirmar','Danças e tradições da cultura popular.','#96275a'],['Feirinha Natalina','Dezembro','Feira de fim de ano na Praça da Cultura.','#166534']].map((a,i)=>`<article class="c" style="padding:0;overflow:hidden"><div style="background:linear-gradient(135deg,${a[3]},#0b2f7d);color:#fff;padding:${i?'20px':'40px 20px'}"><small style="background:#fff;color:#10233f;border-radius:99px;padding:4px 12px;font-weight:700">${a[1]}</small><h3 style="font-size:1.5rem;margin-top:14px">${a[0]}</h3></div><p style="padding:0 20px">${a[2]}</p></article>`).join('')}</div>`,
agua:()=>`<div class="c" style="background:linear-gradient(145deg,#0b3fae,#1466d8 60%,#0e7490);color:#fff;border:0;padding:28px 20px;text-align:center"><small>Terra das Cachoeiras</small><div style="font-size:3.4rem;font-weight:800;line-height:1.1"><span data-n="100">100</span>+</div><b>cachoeiras no município</b><p style="margin:8px 0 0">Comece por estes destaques.</p></div><h2>Cachoeiras e grutas</h2>${q?`<p>Busca: ${q.replace(/</g,'&lt;')} <button data-t="agua" data-c="1">Limpar</button></p>`:''}<div class="list">${found()}</div>`,
mapa:()=>`<h2>Mapa ilustrado</h2><div class="c"><svg viewBox="0 0 360 300" role="group" aria-label="Mapa esquemático dos atrativos"><path d="M150 290V30M150 190H345" fill="none" stroke="#e0a100" stroke-width="7" stroke-linecap="round"/><text x="158" y="288">↓ Manaus (BR-174)</text><text x="158" y="36">↑ BR-174</text><text x="262" y="180">AM-240 → Balbina</text>${P.map((p,i)=>`<g data-p="${i}" tabindex="0" role="button" aria-label="${p[0]}"><circle cx="${p[3]}" cy="${p[4]}" r="15" fill="${i==at?'#c2410c':'#1466d8'}"/><text x="${p[3]}" y="${p[4]+5}" text-anchor="middle" style="fill:#fff;font-weight:700">${i+1}</text></g>`).join('')}</svg><small>Fora de escala. Toque em um número.</small></div>${card(at)}`,
passeio:()=>`<h2>Meu passeio</h2><div class="c">${sel.length?`<ol>${sel.map(i=>`<li>${P[i][0]} <button data-a="${i}" aria-label="Remover">×</button></li>`).join('')}</ol>${ext('https://wa.me/?text='+encodeURIComponent('Meu passeio: '+sel.map(i=>P[i][0]).join(', ')),'Enviar pelo WhatsApp')}`:'Adicione cachoeiras para montar seu roteiro.'}</div>`};
C.forEach(c=>V[c[0]]=()=>`<h2>${c[1]} ${c[2]}</h2><div class="c" style="border-top:8px solid ${c[3]}"><p>Veja no mapa as opções da cidade, com localização atualizada pelo Google Maps.</p>${ext(maps(c[4]),'Buscar '+c[2].toLowerCase())}</div><div class="c"><h3>Parceiros cadastrados</h3><p>Em breve: foto, contato, preço e horário de cada estabelecimento.</p></div>`);
function draw(){m.innerHTML=V[tab]();n.innerHTML=[['inicio','Início'],['agua','Cachoeiras'],['cidade','Atrações'],['mapa','Mapa'],['passeio','Passeio']].map(x=>`<button data-t="${x[0]}" class="${tab==x[0]?'on':''}">${I(x[0])}${x[1]}</button>`).join('')}
function act(e){const b=e.target.closest('[data-t],[data-a],[data-p]');if(!b)return;const d=b.dataset,y=scrollY;
if(d.t){tab=d.t;if(d.c||d.t=='inicio')q=''}if(d.p)at=+d.p;if(d.a){const i=+d.a;sel=sel.includes(i)?sel.filter(x=>x!=i):[...sel,i];try{localStorage.setItem('sel',JSON.stringify(sel))}catch(e){}}
draw();scrollTo(0,d.t?0:y)}

const FOTOS=[["Gruta da Judeia", "assets/img3.webp"], ["Cachoeira Neblina", "assets/img4.webp"], ["Balne\u00e1rio \u00c1gua Viva", "assets/img5.webp"], ["Cachoeira das Orqu\u00eddeas", "assets/img6.webp"]],IMG='assets/img7.webp';
// x,y = posição no mapa ilustrado (1536x1152)
const PT=`c,54,77,Cachoeira do Catarino,16;c,133,121,Cachoeira Sucuriju,115;c,68,192,Cachoeira da Iracema;c,64,294,Cachoeira das Araras;c,211,66,Cachoeira do Castanhal,134;c,285,220,Cachoeira das Lajes,113;c,207,291,Corredeira Lajes,112;c,254,469,Cachoeira da Onça,108;c,198,522,Cachoeira Indiana Jones,4;c,40,497,Cachoeira Princesinha do Urubuí,9;c,99,487,Cachoeira Cabeça da Perema,8;c,146,634,Cachoeira Natal;c,369,485,Cachoeira Santa Cláudia;c,425,492,Cachoeira 4 Quedas;c,446,558,Cachoeira das Orquídeas;c,539,596,Cachoeira dos Pássaros;c,547,637,Cachoeira da Porteira,13;c,603,598,Cachoeira da Vovó Maroca,18;c,667,452,Cachoeira do Mutum,54,Somente com guia;c,658,712,Cachoeira do Éden,13;c,643,740,Cachoeira do Santuário,12;c,724,742,Cachoeira Galango Azul,13;c,592,769,Cachoeira Berro d'Água,11;c,783,674,Cachoeira Chica Preta,50;c,856,581,Cachoeira Salto do Ipy,57,Somente com guia;c,895,548,Cachoeira Pedra Furada,57;c,906,590,Cachoeira Iracema (AM-240),61;c,914,713,Cachoeira da Neblina,51,Somente com guia;c,1096,673,Cachoeira do Boto,32;c,1180,744,Cachoeira da Morena,34;c,1167,478,Cachoeira Sussuarana;c,468,850,Cachoeira da Asframa,99;
g,144,226,Grutas Palácio do Galo da Serra / Toca da Onça / Catedral;g,423,652,Gruta do Raio;g,477,735,Caverna do Maroaga,6,Somente com guia;g,536,796,Gruta da Judeia;g,1203,533,Gruta do Batismo,,Somente com guia;
b,156,323,Corredeira, Gruta e Camping Sta. Lúcia;b,271,420,Corredeira Santa Marta,111;b,299,608,Corredeira do Urubuí;b,628,537,Corredeira Santo Amaro,20;b,677,581,Corredeira Rio das Pedras,22;b,568,550,Balneário Amanda;b,568,573,Recanto do Rodival;b,579,680,Balneário Água Viva,12;b,704,662,Corredeira Sossego da Pantera,20;b,522,730,Corredeira Refúgio Ecológico,9;b,624,769,Balneário Abraço Verde,11;b,935,605,Corredeira e Balneário do Barretinho,62;b,1167,603,Balneário Clube da ASEL;b,385,747,Amazon Acqua Park,101;
a,79,560,Vivenda Fênix,9;a,229,617,Bagre Jungle Camping;a,259,601,Camping do Mestre Gato;a,544,522,Aldeia Mari Mari Camping Resort;
p,190,14,Pousada do Goiano;f,256,21,Paraíso da Pesca Esportiva;f,390,25,Pesca Esportiva Pousada do Jef;l,280,94,Lagoa Azul Park;l,241,374,Lagoa Cristalina,112;k,323,562,Parque Urubuí;o,791,584,Orquidário,55;u,993,586,Usina Hidrelétrica de Balbina;e,1048,583,CPPQA / CPPMA;r,1077,539,Restaurante e Porto do Mirandinha;e,488,29,Reserva REBIO-Uatumã;
m,322,50,Comunidade Rumo Certo;m,252,107,Comunidade Boa Esperança;m,608,665,Comunidade Maroaga;m,729,646,Comunidade Cristo Rei;m,770,643,Comunidade São José;
v,373,620,Sede do Município;v,1140,573,Vila de Balbina,86`;
const TIPO={c:['💧','Cachoeira'],b:['≈','Balneário/Corredeira'],g:['∩','Gruta/Caverna'],a:['▲','Camping'],r:['🍴','Restaurante'],p:['🛏️','Pousada'],f:['P','Pesca esportiva'],l:['L','Lagoa'],m:['•','Comunidade'],v:['●','Cidade/Vila'],u:['U','Usina'],k:['♣','Parque'],o:['✿','Orquidário'],e:['R','Reserva']};
const EXTRA={'Amazon Acqua Park':'Rua Sucupira, lj. 4, Centro<br>(92) 3324-1403','Restaurante e Porto do Mirandinha':'AM-240, km 78, Lago da Balbina<br>(92) 98801-4960 / 99969-6751'};
const xy=s=>s.split(' ').map(p=>{const[x,y]=p.split(',');return[1152-y,+x]});
let mapa;
const G={};
function detalhe(mk,t,n,km,av){
document.querySelectorAll('.mk.sel').forEach(e=>e.classList.remove('sel'));mk.getElement().classList.add('sel');
const foto=FOTOS.find(f=>f[0]==n),d=document.getElementById('det'),{lat,lng}=mk.getLatLng();
d.innerHTML=`<article class="c"><div class="foto">${foto?`<img src="${foto[1]}" alt="${n}">`:'Foto em breve'}</div><h3>${n}</h3><p>${TIPO[t][1]}${km?' · km '+km:''}${av?'<br><b>'+av+'</b>':''}${EXTRA[n]?'<br>'+EXTRA[n]:''}</p>${ext('https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(n+', Presidente Figueiredo, AM'),'Como chegar pelo Google Maps')}</article>`;
d.scrollIntoView({behavior:'smooth',block:'nearest'})}
function criaMapa(){
if(mapa){mapa.remove();mapa=null}
if(!document.getElementById('lm'))return;
for(const k in G)delete G[k];const B=[[0,0],[1152,1536]],des=L.layerGroup(),img=L.imageOverlay(IMG,B);
mapa=L.map('lm',{crs:L.CRS.Simple,minZoom:-2.5,maxZoom:1.5,zoomSnap:.25,maxBounds:[[-200,-200],[1350,1740]],attributionControl:false});
PT.split(';').forEach(s=>{const a=s.trim().split(',');if(a[0]=='b'&&a[3]=='Corredeira')a.splice(3,2,'Corredeira, Gruta e Camping Sta. Lúcia');
const[t,x,y,n,km,av]=a,z=t=='v'?44:t=='m'?16:20;
const mk=L.marker([1152-y,+x],{title:n,icon:L.divIcon({className:'hs',html:'',iconSize:t=='v'?[60,60]:[30,30]})})
.bindTooltip(n+(km?' · km '+km:''),{permanent:true,direction:'bottom',offset:[0,10],className:'lb pt'}).addTo(G[t]||(G[t]=L.layerGroup().addTo(des)));
mk.on('click',()=>detalhe(mk,t,n,km,av))});
img.addTo(mapa);des.addTo(mapa);
const z=()=>mapa.getContainer().classList.toggle('longe',mapa.getZoom()<0.5);mapa.on('zoomend',z);
mapa.setView([520,480],-.5);z();mapa.des=des;
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x==b));const f=b.dataset.f;mapa.getContainer().classList.toggle('filtro',!!f);for(const k in G)f&&!(f+'v').includes(k)?des.removeLayer(G[k]):des.addLayer(G[k])});
}
// Contatos: Nome|Endereço|Telefone|Extra
const INFO={dormir:['Hospedagem',`Casinha do Amor – Hospedagem rural e camping|Comunidade Marcos Freire, Estrada de Balbina, CEP 69735-000
Galo da Serra Plaza Hotel|Estr. Municipal da Cachoeira do Urubuí, st. 4, CEP 69735-000
Local Hostel Figueiredo|Av. Padre Calleri, 60|(92) 98447-5713
Parque Hotel Corredeira do Urubuí|BR-174, km 107 (ao lado da Vaquejada), CEP 69735-000
Pousada Balbina|Av. Rio Negro, s/n, bl. 1, Balbina, CEP 69736-000
Pousada Cabana Quatá Pesca Esportiva e Turismo|Lago de Balbina
Pousada da Vilma|Rua Castanheira, 12, Honório Roldão|(92) 99182-4500
Pousada da Wal|Rua Maués, 04, Centro|(92) 3324-1267 / 99194-9633|pousadadowal.com.br · pousadadawal@hotmail.com
Pousada do Rei|Acesso pela Vila de Balbina, Lago de Balbina|(92) 99509-8149`],
comer:['Onde comer',`Bistrô Café PF (cafeteria)|BR-174, km 107, Parque do Urubuí
Mini Café Regional Priscila (cafeteria)|BR-174, CEP 69735-000|(92) 3324-1664
Churrascaria e Peixaria Urubuí|Estrada Municipal da Cachoeira, 143, Centro|(92) 99127-0007|Facebook: Churrascaria e Peixaria Urubu
Sabor na Brasa – Churrascaria e Peixaria|BR-174, Parque do Urubuí, s/n
Canto da Brasa – Churrascaria e Peixaria|BR-174, km 107, Parque do Urubuí, s/n
Anauê Churrascaria – Peixaria|Rua Manaus, 01, Centro||eulinsemprendimentos@gmail.com
Filé de Tucunaré (Miraninha)|AM-240, km 78, Lago de Balbina|(92) 98801-4960 / 99969-6751`],
passeio:['Guias e agências',`Biotur Amazonas|Rua Manaus, 10, sala 4, Centro|(92) 99435-9301|bioturamazonas@gmail.com
R&M Turismo|Rua Mapinguari, 58, Sol Nascente|(92) 99487-8040|rmturismo.am@gmail.com
Juju Tour|AM-240, km 7, Comunidade do Maruaga, ramal principal, zona rural|(92) 99121-9930|judeilson_bingo@hotmail.com`],
agua:['Parque aquático',`Amazon Acqua Park|Rua Sucupira, lj. 4, Centro, CEP 69735-000|(92) 3324-1403`]};
// Preencha com os arquivos e links oficiais
const FOTOS_EST={},LOGOS={},REDES={};
const ICO={'facebook': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"/></svg>', 'instagram': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>'};
const logo=n=>`<span class="logo">${LOGOS[n]?`<img src="${LOGOS[n]}" alt="Logo ${n}">`:n.split(' ')[0].slice(0,2).toUpperCase()}</span>`;
const redes=n=>`<div class="redes">${['Facebook','Instagram'].map(r=>{const k=r.toLowerCase(),u=REDES[n]?.[k]||'https://www.google.com/search?q='+encodeURIComponent(n+' Presidente Figueiredo '+r);return`<a href="${u}" target="_blank" rel="noopener" aria-label="${REDES[n]?.[k]?r:'Procurar no '+r}: ${n}">${ICO[k]}</a>`}).join('')}</div>`;
const fones=f=>{const d='(92) ';return f.replace(d,'').split(' / ').map(n=>`<a href="tel:+5592${n.replace(/\D/g,'')}">${d}${n}</a>`).join(' · ')};
const infos=k=>INFO[k]?`${k=='dormir'||k=='comer'?'<button data-t="inicio">← Voltar</button>':''}<h2>${INFO[k][0]}</h2><div class="list">${INFO[k][1].split('\n').map(l=>{const[n,e,f,x]=l.split('|');return`<article class="c inf">${k!='passeio'?`<div class="ph" style="overflow:hidden${FOTOS_EST[n]?';padding:0':''}">${FOTOS_EST[n]?`<img src="${FOTOS_EST[n]}" alt="${n}" style="width:100%;height:100%;object-fit:cover">`:'<small>Foto em breve</small>'}</div>`:''}<div class="tit">${k=='passeio'?logo(n):''}<h3>${n}</h3></div><p>${e}</p><p>${f?fones(f):'Telefone a confirmar'}</p>${k=='passeio'?redes(n):''}${x?`<p><small>${x}</small></p>`:''}${ext(maps(n),k=='passeio'?'Ver no mapa':'Ver fotos e local no Google Maps')}</article>`}).join('')}</div>`:'';
V.mapa=()=>`<h2>Mapa turístico</h2><div class="chips">${[['','Tudo'],['c','Cachoeiras'],['b','Balneários'],['g','Grutas'],['a','Camping']].map((f,i)=>`<button data-f="${f[0]}" class="${i?'':'on'}">${f[1]}</button>`).join('')}</div><div id="lm"></div><p><small>Aproxime o mapa para ler os nomes. Toque em um ícone para ver a foto e como chegar.</small></p><div id="det" aria-live="polite"></div>`;
V.dormir=()=>infos('dormir');V.comer=()=>infos('comer');
['agua','passeio'].forEach(k=>{const o=V[k];V[k]=()=>o()+infos(k)});
// Eventos: 'ano-mês': [dia (0 = a confirmar), nome]
const EV={'2026-07':[[30,'Festa do Cupuaçu'],[31,'Festa do Cupuaçu']],'2026-08':[[1,'Festa do Cupuaçu'],[2,'Festa do Cupuaçu']],'2026-09':[[0,'Festival de Verão']],'2026-12':[[10,'Aniversário da cidade'],[0,'Feirinha Natalina']],'2027-12':[[10,'Aniversário da cidade']]};
const hoje=new Date();let mes=new Date(hoje.getFullYear(),hoje.getMonth(),1);
function calendario(){const a=mes.getFullYear(),m=mes.getMonth(),ev=EV[a+'-'+String(m+1).padStart(2,'0')]||[];
const dias=Array.from({length:new Date(a,m+1,0).getDate()},(_,i)=>`<span class="${ev.some(e=>e[0]==i+1)?'ev':''}">${i+1}</span>`).join('');
return`<div class="cal-top"><button data-cal="-1" aria-label="Mês anterior">‹</button><b>${mes.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</b><button data-cal="1" aria-label="Próximo mês">›</button></div><div class="cal">${'DSTQQSS'.split('').map(d=>`<b>${d}</b>`).join('')}${'<i></i>'.repeat(mes.getDay())}${dias}</div>${ev.length?`<ul>${[...new Set(ev.map(e=>e[1]))].map(n=>{const d=ev.filter(e=>e[1]==n&&e[0]).map(e=>e[0]);return`<li><b>${n}</b>: ${d.length?'dia '+d.join(' e '):'data a confirmar'}</li>`}).join('')}</ul>`:'<p>Nenhum evento cadastrado neste mês.</p>'}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cal]');if(!b)return;mes=new Date(mes.getFullYear(),mes.getMonth()+ +b.dataset.cal,1);document.getElementById('cal').innerHTML=calendario()});
const cidade=V.cidade;V.cidade=()=>`<h2>Calendário</h2><div class="c" id="cal">${calendario()}</div>`+cidade();
const desenha=draw;draw=()=>{if(mapa){mapa.remove();mapa=null}desenha();criaMapa();if(tab!=ultima){ultima=tab;conta()}};
let ultima;
function conta(){const e=document.querySelector('[data-n]');if(!e||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const fim=+e.dataset.n,t0=performance.now();e.textContent=0;
const passo=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1600));e.textContent=Math.round(fim*(1-(1-p)**3));if(p<1&&e.isConnected)requestAnimationFrame(passo)};requestAnimationFrame(passo)}

// carrossel e carregamento
// fotos em alta resolução (Wikimedia Commons), com crédito
const W=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=960';
const HD=[['Cachoeira do Santuário',W('MarioOliveira Cachoeira Santuário Presidente Figueiredo AM (40813383134).jpg'),'Mario Oliveira / MTur · domínio público'],
['Cachoeira Pedra Furada',W('Cachoeira Cascata da Pedra Furada, Presidente Figueiredo, AM.JPG'),'Luciano cta · CC BY-SA 3.0'],
['Cachoeira das Lajes',W('MarioOliveira Cachoeira das Lajes Presidente Figueiredo AM (27277022678).jpg'),'Mario Oliveira / MTur']];
FOTOS.unshift(...HD); // o mapa também usa as fotos novas
const carrossel=()=>`<div class="car" aria-roledescription="carrossel" aria-label="Imagens de Presidente Figueiredo"><div class="pista">${HD.map(f=>`<figure><img src="${f[1]}" alt="${f[0]}" onerror="this.parentNode.remove()"><figcaption>${f[0]}<br><small>Foto: ${f[2]}</small></figcaption></figure>`).join('')}</div><button class="ant" data-car="-1" aria-label="Imagem anterior">‹</button><button class="prox" data-car="1" aria-label="Próxima imagem">›</button></div>`;
const passa=n=>{const p=document.querySelector('.pista');if(!p)return;const w=p.clientWidth,i=(Math.round(p.scrollLeft/w)+n+p.children.length)%p.children.length;p.scrollTo({left:i*w,behavior:'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-car]');if(b)passa(+b.dataset.car)});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!document.querySelector('.car:hover,.car:focus-within'))passa(1)},4500);
let vista,espera;const antes=draw;draw=()=>{antes();if(tab=='inicio')document.querySelector('.cats')?.insertAdjacentHTML('afterend',carrossel());
if(tab!=vista){const primeira=!vista;vista=tab;if(primeira)return;const m=document.getElementById('m');clearTimeout(espera);m.classList.add('sk');espera=setTimeout(()=>m.classList.remove('sk'),700)}};
document.getElementById('lf').src=document.querySelector('header img').src;// ANÚNCIOS: preencha com o WhatsApp (só números, ex.: 5592900000000) para mostrar o botão
const ANUNCIO_WHATS='';
const anuncio=()=>`<aside class="c ad" aria-label="Publicidade"><small>Publicidade</small><h3>Anuncie aqui</h3><p>Divulgue sua pousada, restaurante, loja ou passeio para quem visita Figueiredo.</p>${ANUNCIO_WHATS?`<a class="b" href="https://wa.me/${ANUNCIO_WHATS}" target="_blank" rel="noopener">Falar no WhatsApp</a>`:'<p><b>Contato em breve</b></p>'}</aside>`;
['inicio','agua','dormir','comer','lojas'].forEach(k=>{const o=V[k];V[k]=()=>o()+anuncio()});
document.onclick=act;document.onsubmit=e=>{e.preventDefault();q=document.getElementById('q').value.trim();tab='agua';draw();scrollTo(0,0)};
// favoritar não volta mais as listas ao começo
const semRolar=draw;draw=()=>{const L=()=>[...document.querySelectorAll('.row,.pista')],p=tab==vista?L().map(e=>e.scrollLeft):[];semRolar();L().forEach((e,i)=>{if(p[i])e.scrollTo({left:p[i],behavior:'instant'})})};
// botão Voltar do celular e links diretos (#mapa, #comer…)
const daUrl=()=>{const h=location.hash.slice(1);return Object.hasOwn(V,h)?h:'inicio'};
const comUrl=draw;draw=()=>{comUrl();if(tab!=daUrl())try{history.pushState(null,'','#'+tab)}catch(e){}};
tab=daUrl();addEventListener('popstate',()=>{if(daUrl()!=tab){tab=daUrl();q='';draw();scrollTo(0,0)}});document.onkeydown=e=>{if(e.key=='Enter'&&e.target.dataset.p)act(e)};draw();
