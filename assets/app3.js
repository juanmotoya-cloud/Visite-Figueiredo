
(()=>{const $=i=>document.getElementById(i),ler=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},gravar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let tam=Math.min(150,Math.max(90,+ler('tam',100)||100)),alto=ler('alto','0')=='1';
const aplica=()=>{document.documentElement.style.fontSize=tam+'%';document.body.classList.toggle('alto',alto);$('contraste').setAttribute('aria-pressed',alto)};
$('mais').onclick=()=>{tam=Math.min(150,tam+10);gravar('tam',tam);aplica()};
$('menos').onclick=()=>{tam=Math.max(90,tam-10);gravar('tam',tam);aplica()};
$('contraste').onclick=()=>{alto=!alto;gravar('alto',alto?'1':'0');aplica()};
$('ouvir').onclick=e=>{const v=window.speechSynthesis,b=e.currentTarget;if(!v){b.textContent='Áudio indisponível';return}
const fim=()=>{b.textContent='Ouvir página';b.setAttribute('aria-pressed','false')};
if(b.getAttribute('aria-pressed')=='true'){v.cancel();fim();return}
const f=new SpeechSynthesisUtterance($('m').innerText);f.lang='pt-BR';f.onend=fim;v.cancel();v.speak(f);b.textContent='Parar áudio';b.setAttribute('aria-pressed','true')};
aplica();
const ceu=c=>c==0?'Céu limpo':c<4?'Nublado':c<50?'Neblina':c<70?'Chuva':c<95?'Pancadas de chuva':'Trovoadas';
// reserva: previsão salva em 26/12/2026 [data, máx, mín, % chuva]
const PREV=[['2026-12-26',29,24,60],['2026-12-27',31,24,75],['2026-12-28',33,24,35],['2026-12-29',33,24,75],['2026-12-30',33,25,70],['2026-12-31',31,24,75],['2027-01-01',29,24,65],['2027-01-02',29,24,75]];
const dia=d=>new Date(d+'T12:00').toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
const mostra=(agora,ceuTxt,dias,nota)=>{const ab=$('tempo').querySelector('details')?.open?' open':'';$('tempo').innerHTML=`<details${ab}><summary>${agora} °C · ${ceuTxt}${nota.startsWith('agora')?'':' · 26/12'}</summary><div class="dias">${dias.slice(0,4).map(d=>`<span><b>${dia(d[0])}</b><br>${d[1]}° / ${d[2]}°<br><small>chuva ${d[3]}%</small></span>`).join('')}</div><small>Presidente Figueiredo · ${nota}</small></details>`};
const reserva=()=>{const h=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Manaus'}).format(new Date()),r=PREV.filter(p=>p[0]>=h);
if(!r.length){$('tempo').innerHTML='Tempo indisponível. <a style="color:#fff" href="https://www.google.com/search?q=tempo+Presidente+Figueiredo+AM" target="_blank" rel="noopener">Ver a previsão</a>';return}
mostra(h=='2026-12-26'?27:r[0][1],h=='2026-12-26'?'Nublado':'(máxima prevista)',r,'previsão salva em 26/12, não é ao vivo')};
reserva();
const tempo=()=>fetch('https://api.open-meteo.com/v1/forecast?latitude=-2.03&longitude=-60.02&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=4&timezone=America%2FManaus').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{const c=d.current,x=d.daily;mostra(Math.round(c.temperature_2m),ceu(c.weather_code),x.time.map((t,i)=>[t,Math.round(x.temperature_2m_max[i]),Math.round(x.temperature_2m_min[i]),x.precipitation_probability_max[i]]),'agora · atualizado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Manaus'})+' · Open-Meteo')}).catch(()=>{});
tempo();setInterval(tempo,900000);addEventListener('online',tempo);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tempo()})})();
