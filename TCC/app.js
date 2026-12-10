/* Projeto X — app.js (revisado conforme relatório de erros e sugestões) */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const toastEl=$('#toast');let toastT;function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('show'),2600)}

/* ---------- API / auth ---------- */
const DB={read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},write(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let users=DB.read('px_users',[]),session=DB.read('px_session',null),token=localStorage.getItem('px_token')||'',apiOnline=false,apiOnlineUser=null;
async function api(path,opt={}){const r=await fetch(path,{...opt,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(opt.headers||{})}});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.erro||('Erro '+r.status));return j}
async function health(){try{apiOnline=(await(await fetch('/api/health')).json()).ok}catch{apiOnline=false}}
async function hash(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('px::'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return 'f'+h}}
const me=()=>apiOnline?apiOnlineUser:(users.find(u=>u.usernameLower===(session?.usernameLower||''))||null);
async function login(u,p){if(apiOnline){const j=await api('/api/auth/login',{method:'POST',body:JSON.stringify({username:u,senha:p})});token=j.token;localStorage.setItem('px_token',token);apiOnlineUser=j.usuario;return j.usuario}const f=users.find(x=>x.usernameLower===u.toLowerCase());if(!f||f.passHash!==await hash(p))throw new Error('Usuário ou senha inválidos');session={usernameLower:f.usernameLower};DB.write('px_session',session);return f}
async function cadastrar(n,u,p,idade,cidade){if(apiOnline){const j=await api('/api/auth/cadastrar',{method:'POST',body:JSON.stringify({nome:n,username:u,senha:p,idade,cidade})});token=j.token;localStorage.setItem('px_token',token);apiOnlineUser=j.usuario;return j.usuario}if(users.some(x=>x.usernameLower===u.toLowerCase()))throw new Error('Username em uso');const usr={nome:n,username:u,usernameLower:u.toLowerCase(),passHash:await hash(p),idade,cidade};users.push(usr);DB.write('px_users',users);session={usernameLower:usr.usernameLower};DB.write('px_session',session);return usr}
async function logout(){try{if(apiOnline)await api('/api/auth/logout',{method:'POST'})}catch{}token='';localStorage.removeItem('px_token');apiOnlineUser=null;session=null;DB.write('px_session',null)}

/* ---------- Navegação ---------- */
function go(view){$$('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===view));$$('#menu a').forEach(a=>a.classList.toggle('active',a.dataset.go===view));$('#menu').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});
 if(view==='inicio')renderAreasPreview();if(view==='areas')renderAreasFull();if(view==='jogo')prepararJogo();if(view==='simulado')renderSimList();if(view==='materiais')renderMat();if(view==='historico')renderHist();if(view==='conta')renderConta();}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.preventDefault();const v=g.dataset.go;if(['resultado','historico','conta','simulado'].includes(v)&&!me()){go('conta');toast('Entre na sua conta para continuar');return}go(v)}});
$('#hamburger').onclick=()=>$('#menu').classList.toggle('open');
$('#btnHome').onclick=e=>{e.preventDefault();go('inicio')};$('#btnConta').onclick=e=>{e.preventDefault();go('conta')};

/* ---------- Áreas ---------- */
const PILAR_NOMES={1:'Interesses',2:'Habilidades',3:'Competências',4:'Preferências'},PILAR_TOTAL={1:12,2:10,3:8,4:4};
const FASES=[{n:1,nome:'Interesses',desc:'O que você gosta de fazer.',inicio:0,fim:12},{n:2,nome:'Habilidades',desc:'O que você já fez na prática.',inicio:12,fim:22},{n:3,nome:'Competências',desc:'Como você age nas situações.',inicio:22,fim:30},{n:4,nome:'Preferências',desc:'Onde você se sente melhor.',inicio:30,fim:34}];
function areaCard(a,i){return `<div class="area-card" data-area="${a.cod}"><span class="area-idx">${String(i+1).padStart(2,'0')}</span><span class="area-cod">${a.cod}</span><h3>${a.nome}</h3><p>${a.desc}</p><p class="link-more">abrir ficha</p></div>`}
function renderAreasPreview(){$('#areasPreview').innerHTML=AREAS.map(areaCard).join('')}
function renderAreasFull(){$('#areasFull').innerHTML=AREAS.map(areaCard).join('')}
document.addEventListener('click',e=>{const c=e.target.closest('[data-area]');if(c)openTrilha(c.dataset.area)});

/* Trilha clicável com texto expandido */
function bloco(titulo,texto){return `<div class="trilha-bloco"><b>${titulo}</b><p>${texto}</p></div>`}
function textoTrilha(a,passo){
 const t=TRILHA_EXP[passo]||[];
 if(passo===1)return bloco('O que fazer',t[0])+bloco('Experimente',t[1])+bloco('Converse com alguém',t[2])+bloco('Próximo passo',t[3]+' Em '+a.nome.toLowerCase()+', isso pode aparecer em '+a.carreiras.slice(0,2).join(' ou ').toLowerCase()+'.');
 return bloco('Organize',t[0])+bloco('Mostre seu trabalho',t[1])+bloco('Ganhe prática',t[2])+bloco('Prepare-se',t[3]);
}
function openTrilha(cod){const a=AREAS.find(x=>x.cod===cod),r=DB.read('px_lastResult',null);const v=r?.scores?.[cod]||0;
 const passos=['Experimente e conheça a área','Desenvolva habilidades','Ganhe prática','Prepare-se para oportunidades'];
 $('#trilhaBox').innerHTML=`<div class="ficha-area"><div class="ficha-topo"><span class="area-cod">${a.cod}</span><h2 class="sec-title">${a.nome}</h2><span class="pct">${v?v.toFixed(1)+'% de compatibilidade':'área explorada'}</span></div>
 <div class="panel"><h3>Quem combina com esta área</h3><p>${a.perfil}</p><h3>Competências</h3><p>${a.comp.join(' · ')}</p><h3>Carreiras possíveis</h3><p>${a.carreiras.join(' · ')}</p></div>
 <h3>Sua trilha de desenvolvimento</h3><div class="trilha-lista">${passos.map((p,i)=>`<div class="trilha-item"><button class="trilha-btn" data-passo="${i+1}"><span class="trilha-num">${i+1}</span>${p}<span class="trilha-seta">+</span></button><div class="trilha-texto" hidden>${textoTrilha(a,i+1)}</div></div>`).join('')}</div>
 <h3>Formação possível</h3><div class="formacao">${a.form.map((f,i)=>`<div class="formacao-step"><b>${i+1}</b>${f}</div>`).join('')}</div>
 <h3>Links úteis</h3><div>${a.links.map(([t,u])=>`<a class="ext-link" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div></div>`;
 $$('.trilha-btn').forEach(b=>b.onclick=()=>{const t=b.nextElementSibling;t.hidden=!t.hidden;b.querySelector('.trilha-seta').textContent=t.hidden?'+':'−'});
 go('trilha')}

/* ---------- Questionário ---------- */
let J={idx:0,ans:{},ordem:{},perguntas:[],finished:false,etapa:1};
function montarPerguntas(){const arr=[];for(const e of [1,2,3,4]){const grupo=PERGUNTAS.filter(q=>q.etapa===e).sort(()=>Math.random()-.5);arr.push(...grupo)}J.perguntas=arr}
function etapaDoIndice(i){let a=0;for(const e of [1,2,3,4]){const n=PILAR_TOTAL[e];if(i<a+n)return e;a+=n}return 4}
function posDoIndice(i){let a=0;for(const e of [1,2,3,4]){const n=PILAR_TOTAL[e];if(i<a+n)return i-a+1;a+=n}return 1}
function faseConcluida(f){for(let i=f.inicio;i<f.fim;i++)if(J.ans[J.perguntas[i].id]===undefined)return false;return true}
function faseLiberada(f){return f.n===1||faseConcluida(FASES[f.n-2])}
function renderFases(){$('#fasesBox').innerHTML=FASES.map(f=>{const c=faseConcluida(f),l=faseLiberada(f);return `<div class="fase-card ${c?'concluida':''} ${l?'':'bloqueada'}" data-fase="${l?f.n:''}"><span class="fase-selo">${c?'✓':l?'ABERTA':'🔒'}</span><span class="fase-num">ETAPA ${f.n} DE 4 · ${PILAR_NOMES[f.n]}</span><h3 class="fase-titulo">${f.nome}</h3><p class="fase-desc">${f.desc}</p><p class="fase-desc">${f.fim-f.inicio} perguntas</p><span class="fase-label">${c?'Concluída':l?'Liberada':'Bloqueada'}</span></div>`}).join('');$('#fasesBox').hidden=false;$('#jogoArea').hidden=true}
function iniciarFase(n){const f=FASES[n-1];J.idx=f.inicio;J.etapa=f.n;J.finished=false;montarOrdem();$('#fasesBox').hidden=true;$('#jogoArea').hidden=false;renderJogo();salvarProgresso()}
function montarOrdem(){J.ordem={};for(const q of J.perguntas){const n=q.tipo==='pref'?q.opts.length:(q.tipo==='multi'?q.opts.length/2:5);J.ordem[q.id]=[...Array(n).keys()].sort(()=>Math.random()-.5)}}
async function prepararJogo(){montarPerguntas();let p=null;if(me()){try{p=apiOnline?await api('/api/progresso'):DB.read('px_progresso',null)}catch(e){p=null}}
 if(p&&p.respostas)J.ans=p.respostas;J.finished=false;if(!Object.keys(J.ordem).length)montarOrdem();renderFases()}
function opcoesDe(q){const ord=J.ordem[q.id]||[...Array(q.tipo==='pref'?q.opts.length:(q.tipo==='multi'?q.opts.length/2:5)).keys()];
 return ord.map((orig,i)=>{if(q.tipo==='pref')return{orig,texto:q.opts[orig]};if(q.tipo==='multi')return{orig,texto:q.opts[orig*2]};const esc=J.etapa===1?ESC_1:ESC_2;return{orig,texto:`${orig} — ${esc[orig]}`}})}
async function salvarProgresso(f=false){if(!me())return;const b={idx:J.idx,etapa:J.etapa,respostas:J.ans,finalizado:f};try{if(apiOnline)await api('/api/progresso',{method:'PUT',body:JSON.stringify(b)});else DB.write('px_progresso',b)}catch(e){DB.write('px_progresso',b)}}
function animar(cb){const c=$('#gameCharacter'),d=$$('.path-dot'),alvo=d[Math.min(J.idx+1,d.length-1)];c.classList.add('walking');if(alvo)c.style.left=alvo.offsetLeft+'px';setTimeout(()=>{c.classList.remove('walking');cb()},650)}
function atualizarSidebar(){
 const resp=J.perguntas.filter(q=>J.ans[q.id]!==undefined).length;
 const pct=Math.round((resp/J.perguntas.length)*100);
 const el=$('#sidebarEtapas');if(!el)return;
 el.innerHTML=FASES.map(f=>{
  const concl=faseConcluida(f), atual=f.n===J.etapa&&!J.finished, futura=!concl&&!atual;
  return `<div class="sidebar-etapa ${concl?'concluida':''} ${atual?'atual':''} ${futura?'futura':''}"><span class="marca">${concl?'✓':f.n}</span><span>${f.nome}</span></div>`;
 }).join('');
 $('#sidebarPct').textContent=pct+'%';
 $('#sidebarBarra').style.width=pct+'%';
 $('#sidebarInfo').textContent=resp+' de '+J.perguntas.length+' perguntas respondidas';
}
function renderJogo(){
 atualizarSidebar();
 if($('#btnVoltarTopo'))$('#btnVoltarTopo').hidden=false;
 if($('#btnProximoTopo'))$('#btnProximoTopo').textContent='Próxima pergunta';
 $('#gameEtapa').textContent=J.finished?J.perguntas.length:J.idx+1;$('#gameTotal').textContent=J.perguntas.length;$('#gamePilar').textContent=PILAR_NOMES[J.etapa]||'';
 $('#gameProgress').style.width=J.finished?'100%':Math.round((J.idx/J.perguntas.length)*100)+'%';
 const pts=$('#pathPoints');pts.innerHTML='';for(let i=0;i<J.perguntas.length;i++){const d=document.createElement('div');d.className='path-dot'+(i<J.idx?'done':i===J.idx?'active':'');pts.append(d)}
 const c=$('#gameCharacter'),d=$$('.path-dot');if(d[J.idx]){c.style.transition='none';c.style.left=d[J.idx].offsetLeft+'px';c.style.top='-52px'}
 const card=$('#gameCard');
 if(J.finished){card.innerHTML=`<div class="card-header"><span class="card-pilar">Concluído</span></div><div class="card-txt">Você respondeu todas as etapas.</div><div class="card-nav"><button class="btn-primary" id="btnFinalizarJogo">Ver meu resultado</button></div>`;const finalizar=async()=>{const r=calc();await salvarResultado(r);exibirResultado(r)};$('#btnFinalizarJogo').onclick=finalizar;$('#btnProximoTopo').textContent='Ver meu resultado';$('#btnProximoTopo').onclick=finalizar;$('#btnVoltarTopo').hidden=true;return}
 const q=J.perguntas[J.idx],ops=opcoesDe(q);
 $('#quizStatus').textContent=`ETAPA ${J.etapa}/4 · ${PILAR_NOMES[J.etapa]}`;
 card.innerHTML=`<div class="card-header"><span class="card-pilar">${PILAR_NOMES[J.etapa]}</span><span class="card-num">Pergunta ${posDoIndice(J.idx)} de ${PILAR_TOTAL[J.etapa]}</span></div><h3 class="card-txt">${q.txt}</h3><div class="card-options">${ops.map(o=>`<label class="${J.ans[q.id]===o.orig?'sel':''}"><input type="radio" name="q" value="${o.orig}" ${J.ans[q.id]===o.orig?'checked':''}/> ${o.texto}</label>`).join('')}</div><div class="card-nav"><button class="btn-ghost dark" id="btnVoltar">Voltar</button><button class="btn-primary" id="btnProximo">Próxima</button></div>`;
 $$('#gameCard input').forEach(r=>r.onchange=()=>{J.ans[q.id]=parseInt(r.value);$$('#gameCard label').forEach(l=>l.classList.remove('sel'));r.closest('label').classList.add('sel');atualizarSidebar();salvarProgresso()});
 $('#btnVoltar').onclick=()=>{if(J.idx>0){J.idx--;J.etapa=etapaDoIndice(J.idx);renderJogo();salvarProgresso()}};
 $('#btnProximo').onclick=()=>{if(J.ans[q.id]===undefined){toast('Responda antes de andar');return}animar(()=>{const f=FASES[J.etapa-1];J.idx++;if(J.idx>=J.perguntas.length){J.finished=true;salvarProgresso(true);renderJogo();return}if(J.idx>=f.fim){toast('Etapa concluída! Próxima liberada.');salvarProgresso();renderFases();return}J.etapa=etapaDoIndice(J.idx);renderJogo();salvarProgresso()})};
}
document.addEventListener('click',e=>{
 const card=e.target.closest('[data-fase]');if(card&&card.dataset.fase){iniciarFase(parseInt(card.dataset.fase));return}
 if(e.target.id==='btnProximoTopo'){const b=$('#btnProximo');if(b)b.click()}
 if(e.target.id==='btnVoltarTopo'){const b=$('#btnVoltar');if(b)b.click()}
 if(e.target.id==='btnVoltarFases')salvarProgresso().then(renderFases);
 if(e.target.id==='btnNovoQuestionario'){
   if(!confirm('Começar um novo questionário? Suas respostas atuais serão apagadas, mas o resultado anterior fica no histórico.'))return;
   J={idx:0,ans:{},ordem:{},perguntas:J.perguntas,finished:false,etapa:1};montarOrdem();if(apiOnline)api('/api/progresso/limpar',{method:'POST'}).catch(()=>{});DB.write('px_progresso',null);renderFases();toast('Novo questionário começou');
 }
});

/* ---------- Cálculo ---------- */
function normAlvos(a){const o=[];if(!a)return o;for(const x of a){if(Array.isArray(x)&&x.length===2&&typeof x[0]==='string')o.push([x[0],x[1]]);else if(typeof x==='string')o.push([x,a[a.indexOf(x)+1]||1])}return o}
function flat(d){const o=[];for(let i=0;i<d.length;i+=2)o.push([d[i],d[i+1]||1]);return o}
function calc(){const s={};AREAS.forEach(a=>s[a.cod]={i:0,imax:0,h:0,hmax:0,c:0,cmax:0});
 for(const q of PERGUNTAS){const v=J.ans[q.id];if(v===undefined||q.tipo==='pref')continue;
  if(q.tipo==='multi'){const def=q.opts[v*2+1];if(!Array.isArray(def))continue;for(const [ar,p] of flat(def))if(s[ar])s[ar].c+=4*p;
   const areas=new Set();q.opts.forEach((o,i)=>{if(i%2===1&&Array.isArray(o))o.forEach((x,k)=>{if(k%2===0)areas.add(x)})});
   areas.forEach(ar=>{let mp=0;q.opts.forEach((o,i)=>{if(i%2===1&&Array.isArray(o))for(let k=0;k<o.length;k+=2)if(o[k]===ar)mp=Math.max(mp,o[k+1]||1)});if(s[ar])s[ar].cmax+=4*mp});continue}
  for(const [ar,p] of normAlvos(q.alvos)){const max=4*p;if(!s[ar])continue;if(q.etapa===1){s[ar].i+=v*p;s[ar].imax+=max}else if(q.etapa===2){s[ar].h+=v*p;s[ar].hmax+=max}else{s[ar].c+=v*p;s[ar].cmax+=max}}}
 const prefs=[J.ans.p1,J.ans.p2,J.ans.p3,J.ans.p4],f={};for(const a of AREAS){const x=s[a.cod],pi=x.imax?x.i/x.imax:0,ph=x.hmax?x.h/x.hmax:0,pc=x.cmax?x.c/x.cmax:0;f[a.cod]=((pi*.35+ph*.35+pc*.20)/.9)*100}
 const rank=Object.entries(f).sort((a,b)=>b[1]-a[1]);return{scores:f,rank,prefs,respostas:{...J.ans}}}
function prefScore(cod,prefs){const a=AREAS.find(x=>x.cod===cod);if(!a)return 0;let s=0;const[p1,p2,p3,p4]=prefs||[];
 if(p1===1&&a.tags.includes('equipe'))s++;if(p1===0&&a.tags.includes('individual'))s++;if(p2===0&&a.tags.includes('dinamico'))s++;if(p2===1&&a.tags.includes('previsivel'))s++;if(p2===2&&(a.tags.includes('campo')||a.tags.includes('pratico')))s++;if(p3===0&&a.tags.includes('pessoas'))s++;if(p3===1&&a.tags.includes('individual'))s++;if(p4===0&&(a.tags.includes('logica')||a.tags.includes('organizacao')))s++;if(p4===1&&(a.tags.includes('campo')||a.tags.includes('pratico')))s++;if(p4===2&&a.tags.includes('pessoas'))s++;return s}

/* ---------- Resultado ---------- */
async function salvarResultado(r){DB.write('px_lastResult',r);if(!me())return;const item={data:new Date().toISOString(),scores:r.scores,prefs:r.prefs,top:r.rank[0],respostas:r.respostas};
 try{if(apiOnline){await api('/api/resultado',{method:'POST',body:JSON.stringify({scores:r.scores,prefs:r.prefs,topArea:r.rank[0][0],respostas:r.respostas})})}else{const a=DB.read('px_results',[]);a.unshift(item);DB.write('px_results',a.slice(0,5))}}catch(e){const a=DB.read('px_results',[]);a.unshift(item);DB.write('px_results',a.slice(0,5))}}
function exibirResultado(r){const top=Object.entries(r.scores).sort((a,b)=>b[1]-a[1]),main=top.filter(x=>x[1]>=60),mid=top.filter(x=>x[1]>=40&&x[1]<60);
 $('#resDate').textContent='Tentativa de '+new Date().toLocaleString('pt-BR');$('#resTitle').textContent=top[0][0]+' — '+AREAS.find(a=>a.cod===top[0][0]).nome;
 const maisFortes=top.slice(0,3).map(x=>AREAS.find(a=>a.cod===x[0]).nome).join(', ');
 $('#miniDashboard').innerHTML=`<div class="dash-card"><b>${main.length}</b><span>área(s) acima de 60%</span></div><div class="dash-card"><b>${top[0][1].toFixed(0)}%</b><span>maior compatibilidade</span></div><div class="dash-card"><b>${maisFortes.split(',')[0]}</b><span>área mais combinante</span></div>`;
 $('#resTop').innerHTML=main.length?main.map(([c,v])=>{const a=AREAS.find(x=>x.cod===c);return `<div class="res-card"><span class="res-rank">${a.cod}</span><div style="flex:1"><strong>${a.nome}</strong><div class="bar"><i style="width:${v}%"></i></div></div><span class="pct">${v.toFixed(1)}%</span><button class="btn-primary" data-area="${c}">Ver trilha</button></div>`}).join(''):'<p class="sec-sub">Nenhuma área acima de 60%.</p>';
 $('#resMore').innerHTML=mid.length?mid.map(([c,v])=>{const a=AREAS.find(x=>x.cod===c);return `<div class="res-card"><span class="res-rank">${a.cod}</span><div style="flex:1"><strong>${a.nome}</strong><div class="bar"><i style="width:${v}%"></i></div></div><span class="pct">${v.toFixed(1)}%</span><button class="btn-ghost dark" data-area="${c}">Trilha</button></div>`}).join(''):'<p class="sec-sub">Nada entre 40 e 59%.</p>';
 drawChart(r.scores);$('#explicacaoCalc').innerHTML=`<p><b>1. Suas respostas:</b> cada uma vale de 0 a 4 e pode apontar para mais de uma área.</p><p><b>2. Os pesos:</b> interesses e habilidades valem 35% cada; competências valem 20%.</p><p><b>3. A conta:</b> somamos os pontos de cada pilar e dividimos pelo máximo possível. Daí sai a porcentagem de cada área.</p><p><b>4. Empate:</b> suas preferências de ambiente decidem. Se ainda empatar, usamos ordem alfabética.</p><p>Assim o resultado é explicável: dá para ver de onde veio cada ponto.</p>`;$('#btnExplicar').onclick=()=>{$('#explicacaoCalc').hidden=!$('#explicacaoCalc').hidden};
 $('#btnVerMais').onclick=()=>{const m=$('#resMore');m.hidden=!m.hidden;$('#btnVerMais').textContent=m.hidden?'Ver mais (40 a 59%)':'Ocultar'};go('resultado')}
function drawChart(s){const cv=$('#chartCanvas');if(!cv)return;const x=cv.getContext('2d'),W=cv.width,H=cv.height;x.clearRect(0,0,W,H);const t=Object.entries(s).sort((a,b)=>b[1]-a[1]).slice(0,6),bw=(W-40)/t.length;x.font='11px monospace';t.forEach(([c,v],i)=>{const h=(H-45)*(v/100),px=20+i*bw;x.fillStyle='#141A26';x.fillRect(px,H-28-h,Math.max(10,bw-16),h);x.fillStyle='#1D3FD1';x.fillRect(px,H-28-h,Math.max(10,bw-16),5);x.fillStyle='#141A26';x.fillText(c,px,H-12);x.fillText(v.toFixed(0)+'%',px,H-28-h-5)})}

/* ---------- Simulados ---------- */
let S={key:null,idx:0,ans:{}};
const SIM_ICONS={generico:'📋',tec:'💻',saude:'🩺'};
function ultimoSim(k){return DB.read('px_sim_last_'+k,null)}
function renderSimList(){$('#simIntro').hidden=false;$('#simPlay').hidden=true;
 $('#simList').innerHTML=Object.entries(SIMULADOS).map(([k,s])=>{const u=ultimoSim(k);return `<div class="sim-card" data-sim="${k}"><div class="sim-card-top"><span class="sim-ico">${SIM_ICONS[k]}</span><h3>${s.titulo}</h3></div><div class="sim-card-body"><p>${s.questoes.length} questões de múltipla escolha. Gabarito comentado ao final.</p><small>${u?'ÚLTIMO RESULTADO: '+u.pct+'% — CLIQUE PARA REVER':'CONTEÚDO '+(k==='generico'?'GERAL':'DA ÁREA')}</small><button class="sim-card-btn">${u?'Ver último resultado':'Iniciar simulado'}</button></div></div>`}).join('')}
function startSim(k,refazer=false){const u=ultimoSim(k);if(u&&!refazer){S={key:k,idx:0,ans:u.ans,modo:'revisar'};$('#simIntro').hidden=true;$('#simPlay').hidden=false;$('#simFooter').hidden=true;$('#simContador').textContent='Resultado salvo · '+u.pct+'%';$('#simAcertos').textContent=u.acertos;montarGabarito(SIMULADOS[k],u.ans,u.acertos,u.pct);return}
 S={key:k,idx:0,ans:{},modo:'novo'};$('#simIntro').hidden=true;$('#simPlay').hidden=false;$('#simFooter').hidden=false;renderSimQ()}
function renderSimQ(){const sim=SIMULADOS[S.key],q=sim.questoes[S.idx],ac=sim.questoes.slice(0,S.idx).filter((x,i)=>S.ans[i]===x.c).length;
 $('#simModulo').textContent='SIMULADO '+(S.key==='tec'?'DE TECNOLOGIA':S.key==='saude'?'DE SAÚDE':'GERAL');$('#simTitulo').textContent=sim.titulo;$('#simAcertos').textContent=ac;$('#simContador').textContent=`Questão ${S.idx+1} de ${sim.questoes.length}`;$('#simBarra').style.width=Math.round((S.idx/sim.questoes.length)*100)+'%';
 $('#simBox').innerHTML=`<div class="q"><h4>${q.q}</h4><div class="sim-opcoes">${q.o.map((o,i)=>`<button type="button" class="sim-opcao ${S.ans[S.idx]===i?'sel':''}" data-op="${i}"><span class="sim-letra">${'ABCD'[i]}</span><span>${o}</span></button>`).join('')}</div></div><div class="card-nav" style="margin-top:14px"><button class="btn-primary" id="simNext">${S.idx===sim.questoes.length-1?'Ver gabarito':'Próxima questão'}</button><button class="btn-ghost" id="simPular">Pular questão</button></div>`;
 $$('#simBox .sim-opcao').forEach(b=>b.onclick=()=>{S.ans[S.idx]=parseInt(b.dataset.op);$$('#simBox .sim-opcao').forEach(o=>o.classList.remove('sel'));b.classList.add('sel');if(S.idx<sim.questoes.length-1)setTimeout(()=>{S.idx++;renderSimQ()},500);else setTimeout(finishSim,500)});
 $('#simNext').onclick=()=>{if(S.idx<sim.questoes.length-1){S.idx++;renderSimQ()}else finishSim()};
 $('#simPular').onclick=()=>{S.ans[S.idx]=-1;if(S.idx<sim.questoes.length-1){S.idx++;renderSimQ()}else finishSim()};
}
async function finishSim(){const sim=SIMULADOS[S.key];let ac=0;const det=sim.questoes.map((q,i)=>{const ok=S.ans[i]===q.c;if(ok)ac++;return{q,got:S.ans[i],ok,pulada:S.ans[i]===-1}});const pct=Math.round(ac/sim.questoes.length*100);
 const registro={data:new Date().toISOString(),pct,acertos:ac,total:sim.questoes.length,ans:{...S.ans}};DB.write('px_sim_last_'+S.key,registro);
 if(me()){try{if(apiOnline)await api('/api/simulado',{method:'POST',body:JSON.stringify({modulo:S.key,acertos:ac,total:sim.questoes.length})});else{const a=DB.read('px_sims',[]);a.unshift({data:registro.data,mod:S.key,acertos:ac,total:sim.questoes.length,pct});DB.write('px_sims',a.slice(0,5))}}catch(e){$('#simFooter').hidden=true;montarGabarito(sim,S.ans,ac,pct)}
 $('#simFooter').hidden=true;montarGabarito(sim,S.ans,ac,pct)}}
function montarGabarito(sim,ans,ac,pct){$('#simBarra').style.width='100%';$('#simContador').textContent='Simulado concluído';$('#simAcertos').textContent=ac;
 $('#simBox').innerHTML=`<div class="panel gabarito-resumo"><h3>Você acertou ${ac} de ${sim.questoes.length} — ${pct}%</h3><p>${pct>=70?'Bom resultado. Revise as questões que errou.':pct>=40?'Leia as explicações e tente de novo.':'Releia o material e refaça quando quiser.'}</p><div class="row2"><button class="btn-ghost dark" onclick="renderSimList()">Voltar aos simulados</button><button class="btn-primary" id="btnRefazer">Refazer simulado</button></div></div>`+sim.questoes.map((q,i)=>{const g=ans[i],pul=g===-1,ok=g===q.c;return `<div class="q gabarito-q ${pul?'pulada':ok?'correct':'wrong'}"><div class="gabarito-head"><span class="gabarito-num">${i+1}</span><span class="gabarito-status">${pul?'Pulada':ok?'Acerto':'Erro'}</span></div><h4>${q.q}</h4><div class="gabarito-linha"><b>Você marcou:</b> ${pul?'— não respondeu':('ABCD'[g]+') '+q.o[g])??'—'}</div><div class="gabarito-linha"><b>Resposta correta:</b> ${'ABCD'[q.c]}+') '+q.o[q.c]}</div><div class="gabarito-linha"><b>Explicação:</b> ${q.e}</div></div>`}).join('');
 const b=$('#btnRefazer');if(b)b.onclick=()=>startSim(S.key,true)}
document.addEventListener('click',e=>{if(e.target.closest('[data-sim]'))startSim(e.target.closest('[data-sim]').dataset.sim);
 if(e.target.id==='simProximaTopo'){const b=$('#simNext');if(b)b.click()}
 if(e.target.id==='simPularTopo'){const b=$('#simPular');if(b)b.click()}
 if(e.target.id==='simSair'){DB.write('px_sim_last_'+S.key,{data:new Date().toISOString(),pct:0,acertos:0,total:SIMULADOS[S.key].questoes.length,ans:{...S.ans}});renderSimList()}
});

/* ---------- Materiais ---------- */
function renderMat(){$('#matBox').innerHTML=Object.entries(MATERIAIS).map(([k,m])=>`<div class="panel material"><h3>${m.titulo}</h3>${m.itens.map((t,i)=>{const sep=t.indexOf(':');const tit=sep>0?t.slice(0,sep):'Passo '+(i+1),txt=sep>0?t.slice(sep+1):t;return `<details class="mat-item"><summary><span class="mat-num">${i+1}</span>${tit}</summary><p>${txt}</p></details>`}).join('')}</div>`).join('')}

/* ---------- Histórico ---------- */
let verTodas=false;
async function renderHist(){const m=me();let quiz=[],sims=[];
 try{if(apiOnline){quiz=await api('/api/resultado');sims=await api('/api/simulado')}else{quiz=DB.read('px_results',[]);sims=DB.read('px_sims',[])}}catch(e){quiz=DB.read('px_results',[]);sims=DB.read('px_sims',[])}
 $('#histQuiz').innerHTML=quiz.length?quiz.map((r,i)=>{const t=Array.isArray(r.top)?r.top:[r.top_area||Object.entries(r.scores).sort((a,b)=>b[1]-a[1])[0][0],Math.max(...Object.values(r.scores))];return `<details class="hist-item"><summary><span class="hist-num">${String(i+1).padStart(2,'0')}</span><div><strong>${new Date(r.data||r.criado_em).toLocaleString('pt-BR')}</strong><small>${AREAS.find(a=>a.cod===t[0])?.nome} · ${t[1].toFixed(1)}%</small></div><span class="hist-setas">▾</span></summary><div class="hist-detail"><p>Área principal: ${AREAS.find(a=>a.cod===t[0])?.nome}</p><p>Respostas salvas: ${r.respostas?Object.keys(r.respostas).length:'—'}</p><button class="btn-ghost dark" data-gabarito="${i}">Ver gabarito</button></div></details>`}).join(''):'<p class="sec-sub">Sem tentativas ainda.</p>';
 $$('[data-gabarito]').forEach(b=>b.onclick=()=>mostrarGabaritoQuiz(quiz[+b.dataset.gabarito]));
 $('#histSim').innerHTML=sims.length?sims.map((s,i)=>`<details class="hist-item"><summary><span class="hist-num">${String(i+1).padStart(2,'0')}</span><div><strong>${SIMULADOS[s.mod||s.modulo]?.titulo||'Simulado'}</strong><small>${new Date(s.data||s.criado_em).toLocaleString('pt-BR')} · ${s.pct}%</small></div><span class="hist-setas">▾</span></summary><div class="hist-detail"><p>${s.acertos}/${s.total} acertos</p></div></details>`).join(''):'<p class="sec-sub">Nenhum simulado ainda.</p>';
 const sa=$('#cmpA'),sb=$('#cmpB');if(sa&&sb&&quiz.length){sa.innerHTML=quiz.map((r,i)=>`<option value="${i}">Tentativa ${i+1} — ${new Date(r.data||r.criado_em).toLocaleDateString('pt-BR')}</option>`).join('');sb.innerHTML=sa.innerHTML;if(quiz[1])sb.value='1'}
}
function mostrarGabaritoQuiz(r){if(!r||!r.respostas)return toast('Esta tentativa não tem respostas salvas');const html=PERGUNTAS.map(q=>{const v=r.respostas[q.id];let resp='—';if(v!==undefined){if(q.tipo==='pref')resp=q.opts[v];else if(q.tipo==='multi')resp=q.opts[v*2];else resp=(q.etapa===1?ESC_1:ESC_2)[v]}return `<div class="q gabarito-q"><h4>${q.txt}</h4><div class="gabarito-linha"><b>Você marcou:</b> ${resp}</div></div>`}).join('');$('#gabaritoBox').innerHTML=`<div class="panel"><h3>Gabarito do questionário</h3>${html}</div>`;$('#gabaritoBox').hidden=false;$('#gabaritoBox').scrollIntoView({behavior:'smooth'})}
document.addEventListener('click',e=>{
 if(e.target.id==='btnGabaritoQuiz'){const q=DB.read('px_results',[])[0];if(!q)return toast('Sem questionário salvo');mostrarGabaritoQuiz(q)}
 if(e.target.id==='btnVerTodas'||e.target.id==='cmpBtn'){
  const a=DB.read('px_results',[]);if(!a.length)return toast('Sem tentativas');
  const i1=+$('#cmpA').value,i2=+$('#cmpB').value,x=a[i1],y=a[i2];if(!x||!y)return;
  const areas=verTodas?Object.keys(x.scores):Object.entries(x.scores).sort((a,b)=>b[1]-a[1]).slice(0,2).map(z=>z[0]);
  $('#cmpBox').innerHTML=`<div class="cmp-tabela">${areas.map(c=>`<div class="res-card"><span class="area-cod">${c}</span><div style="flex:1"><strong>${AREAS.find(z=>z.cod===c)?.nome}</strong><p class="mono">${(x.scores[c]||0).toFixed(1)}% vs ${(y.scores[c]||0).toFixed(1)}%</p></div></div>`).join('')}</div>`;
  if(e.target.id==='btnVerTodas'){verTodas=!verTodas;e.target.textContent=verTodas?'Mostrar só as 2 melhores':'Ver todas as áreas'}
 }
});

/* ---------- Conta ---------- */
function bindAuth(){const tl=$('#tabLogin'),tc=$('#tabCad');if(tl&&tc){tl.onclick=()=>{tl.classList.add('active');tc.classList.remove('active');$('#formLogin').hidden=false;$('#formCad').hidden=true};tc.onclick=()=>{tc.classList.add('active');tl.classList.remove('active');$('#formLogin').hidden=true;$('#formCad').hidden=false}}
 const fl=$('#formLogin');if(fl)fl.onsubmit=async e=>{e.preventDefault();try{const u=await login($('#loginUser').value.trim(),$('#loginPass').value);toast('Olá, '+u.nome);go('jogo')}catch(err){$('#loginErr').textContent=err.message}};
 const fc=$('#formCad');if(fc)fc.onsubmit=async e=>{e.preventDefault();try{await cadastrar($('#cadNome').value.trim(),$('#cadUser').value.trim(),$('#cadPass').value,$('#cadIdade').value,$('#cadCidade').value);toast('Conta criada');go('jogo')}catch(err){$('#cadErr').textContent=err.message}};
 const d=$('#demoBtn');if(d)d.onclick=async()=>{try{await login('demo_banca','demo123')}catch{await cadastrar('Demo Banca','demo_banca','demo123','17','Jaragua do Sul/SC')}toast('Logado como demo_banca');go('jogo')};
}
function renderConta(){const m=me();if(!m){$('#contaSub').textContent='ENTRAR OU CRIAR CONTA';$('#contaBox').innerHTML=`<div class="tabs"><button class="tab active" id="tabLogin">ENTRAR</button><button class="tab" id="tabCad">CADASTRAR</button></div><div class="auth-stage">
 <form id="formLogin" class="auth-dark"><div class="field-dark"><input id="loginUser" placeholder="Usuário" required></div><div class="field-dark"><input id="loginPass" type="password" placeholder="Senha" required></div><small id="loginErr" class="auth-err"></small><button class="btn-login">ENTRAR</button></form>
 <form id="formCad" class="auth-dark" hidden><div class="field-dark"><input id="cadNome" placeholder="Nome" required></div><div class="field-dark"><input id="cadUser" placeholder="Usuário (3-20)" required></div><div class="field-dark"><input id="cadPass" type="password" placeholder="Senha (mín 4)" required></div><small id="cadErr" class="auth-err"></small><label class="campo-label">IDADE<input id="cadIdade" type="number" min="10" max="99" placeholder="Sua idade"></label>
 <label class="campo-label">ESTADO<input id="cadCidade" placeholder="Ex: SC, SP, MG"></label><button class="btn-login">CRIAR CONTA</button></form>
 <div class="panel" style="margin-top:12px"><b>Apresentação para a banca</b><p class="form-hint">Use demo_banca / demo123.</p><button class="btn-ghost dark" id="demoBtn">Entrar com a conta demo</button></div></div>`;bindAuth();return}
 $('#contaSub').textContent=m.username.toUpperCase();
 $('#contaBox').innerHTML=`<div class="conta-cartao"><div class="conta-avatar">${m.nome[0].toUpperCase()}</div><div><h3>${m.nome}</h3><p>@${m.username}</p><small>Idade: ${m.idade||'—'} · Estado: ${m.cidade||'—'}</small></div></div>
 <div class="panel"><h3>O que você quer fazer?</h3><div class="acoes-conta"><button class="btn-primary" data-go="jogo">Começar novo questionário</button><button class="btn-primary" data-go="simulado">Refazer simulado</button><button class="btn-primary" data-go="historico">Ver histórico completo</button><button class="btn-primary" id="btnZerar">Zerar progresso atual</button></div></div>
 <div class="row2"><button class="btn-ghost dark" id="btnOut">Sair da conta</button><button class="btn-ghost dark" id="btnDel" style="color:#A83A2E">Excluir conta</button></div>
 <p class="form-hint">Excluir apaga tudo, sem retenção.</p>`;
 $('#btnOut').onclick=async()=>{await logout();toast('Sessão encerrada');go('inicio')};
 $('#btnDel').onclick=async()=>{if(!confirm('Excluir conta e todos os dados?'))return;try{if(apiOnline)await api('/api/conta',{method:'DELETE'})}catch{}await logout();toast('Conta excluída');go('inicio')};
 $('#btnZerar').onclick=async()=>{try{if(apiOnline)await api('/api/progresso/limpar',{method:'POST'})}catch{}DB.write('px_progresso',null);toast('Progresso zerado')};
}

/* ---------- Ajudante (regras ampliadas) ---------- */
const HELP_SUG=["Como funciona o cálculo?","Gosto de tecnologia","Gosto de cuidar de pessoas","Como funciona o cadeado?","Fale dos simulados","Meus dados estão seguros?"];
const HELP_REGRAS=[
 {t:/c[áa]lculo|como.*calcul|peso|porcent|nota.*área|35|20/,r:"O cálculo funciona assim: cada resposta vale de 0 a 4 e pode apontar para até três áreas com pesos diferentes. Interesses e habilidades entram com 35% cada, competências com 20%. Somamos os pontos de cada pilar, dividimos pelo máximo possível e chegamos à porcentagem de cada área. As preferências não somam: só desempatam. Assim o resultado é explicável."},
 {t:/tecnolog|program|computad|dev|software|internet|jogo|c[óo]digo/,r:"Se você gosta de tecnologia, a área de Tecnologia da Informação (A01) combina: programação, dados, suporte e segurança. Carreiras: desenvolvedor, analista de dados, suporte e QA. Para começar: Curso em Vídeo e SENAI."},
 {t:/sa[úu]de|cuidar|enfermag|paciente|fisio|nutri/,r:"Se você gosta de cuidar de pessoas, Saúde (A03) combina: acolhimento, atenção e ética. Carreiras: enfermagem, fisioterapia, nutrição e psicologia. Temos simulado específico de Saúde."},
 {t:/design|desenhar|arte|foto|criativ|canva|figma/,r:"Se você tem lado criativo, Design (A08) combina: estética, originalidade e ferramentas de criação. Carreiras: designer gráfico, UX/UI e ilustrador. Para começar: desenho, Canva e Figma."},
 {t:/comunica|marketing|escrever|jornal|m[íi]dia|post|v[íi]deo/,r:"Se você gosta de comunicação, Comunicação e Marketing (A07) combina: escrita, mídias digitais e storytelling. Carreiras: jornalista, social media e redator."},
 {t:/ensinar|educa[çc][aã]o|professor|explicar/,r:"Se você gosta de ensinar, Educação (A06) combina: didática e paciência. Carreiras: professor, pedagogo e tutor."},
 {t:/engenharia|m[áa]quina|el[ée]tric|construir|montar/,r:"Se você gosta de entender como as coisas funcionam, Engenharia (A02) combina. Carreiras: engenheiro mecânico, elétrico e técnico em mecatrônica."},
 {t:/ci[êe]ncia|pesquis|experimento|laborat[óo]rio/,r:"Se você gosta de investigar, Ciências (A09) combina. Carreiras: biólogo, químico e pesquisador."},
 {t:/finan[çc]as|n[úu]mero|dinheiro|planilha/,r:"Se você gosta de números, Finanças (A10) combina. Carreiras: contador, analista financeiro e auditor."},
 {t:/direito|justi[çc]a|debater|sociedade/,r:"Se você gosta de justiça e debate, Direito (A05) combina. Carreiras: advogado, assistente social e sociólogo."},
 {t:/natureza|planta|animal|meio ambiente|campo/,r:"Se você gosta da natureza, Meio Ambiente (A11) combina. Carreiras: agrônomo, veterinário e gestor ambiental."},
 {t:/cozinh|turismo|hotel|receber|evento/,r:"Se você gosta de receber pessoas, Turismo e Gastronomia (A12) combina. Carreiras: chef, guia de turismo e gerente de hotel."},
 {t:/lider|organizar|gerenciar|administr|empreend/,r:"Se você gosta de organizar e liderar, Administração (A04) combina. Carreiras: administrador, gerente de projetos e RH."},
 {t:/cadeado|liberar|bloque|etapa.*abert/,r:"A Etapa 1 já vem aberta. As outras ficam com cadeado até você terminar a anterior. Depois que todas as perguntas de uma etapa são respondidas, ela é concluída e a próxima libera."},
 {t:/continuar|salv|parei|progresso|voltar/,r:"O progresso salva sozinho. Se sair e voltar, entre com sua conta e abra os questionários: continua de onde parou."},
 {t:/simulad|entrevista|curr[íi]culo|reda[çc][aã]o/,r:"São três simulados: Geral, Tecnologia e Saúde. Cada um tem 15 questões, sem tempo. Ao clicar na alternativa ela é registrada e avança. Dá para pular questões. No fim, gabarito com explicação. Eles não mudam sua trilha."},
 {t:/dado|privacid|lgpd|segur|senha|apagar|excluir/,r:"Seus dados são privados. Pedimos nome, usuário e senha; idade e cidade são opcionais. Não pedimos CPF nem e-mail. Você pode excluir a conta: apaga tudo sem resto."},
 {t:/[áa]rea|compat[íi]vel|60|40|trilha|profiss[ãa]o/,r:"O sistema calcula o quanto cada uma das 12 áreas combina com você. Acima de 60% aparece em destaque, de 40% a 59% em Ver mais. Ele mostra áreas e trilha, nunca uma profissão certa."},
 {t:/hist[óo]rico|comparar|tentativa/,r:"O histórico guarda as 5 últimas tentativas do questionário e dos simulados. Você pode comparar duas tentativas e rever o gabarito das respostas."},
 {t:/conta|login|entrar|cadastr|usu[áa]rio|demo/,r:"Clique em CONTA no topo para entrar ou criar sua conta. Para a apresentação, use demo_banca / demo123."},
 {t:/ol[áa]|oi|bom dia|quem [ée] voc[êe]/,r:"Olá! Sou o ajudante do Projeto X. Posso explicar o cálculo, as áreas, os simulados, o histórico e a conta. Fale sobre o que gosta de fazer que eu indico uma área."}
];
const HELP_FORA="Posso falar só sobre o Projeto X: cálculo, questionário, áreas, simulados, histórico, materiais, conta e privacidade. Pergunte algo sobre o site.";
function initHelp(){const f=$('#helpFab'),p=$('#helpPanel');if(!f||!p)return;f.onclick=()=>{p.hidden=!p.hidden;f.classList.remove('pulso')};$('#helpClose').onclick=()=>p.hidden=true;
 $('#helpForm').onsubmit=e=>{e.preventDefault();const v=$('#helpText').value.trim();if(!v)return;add(v,'user');$('#helpText').value='';const d=document.createElement('div');d.className='help-msg bot help-typing';d.textContent='pensando...';$('#helpMsgs').append(d);setTimeout(()=>{d.remove();const t=v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const r=HELP_REGRAS.find(x=>x.t.test(t));add(r?r.r:HELP_FORA,'bot')},450)};
 $('#helpSug').innerHTML='<button type="button" id="helpToggle">Sugestões −</button>'+HELP_SUG.map(s=>`<button type="button" class="sug-item">${s}</button>`).join('');$('#helpToggle').onclick=()=>{const hide=!$('#helpSug').classList.contains('recolhido');$('#helpSug').classList.toggle('recolhido',hide);$('#helpToggle').textContent=hide?'Sugestões +':'Sugestões −'};$$('.sug-item').forEach(b=>b.onclick=()=>{$('#helpText').value=b.textContent;$('#helpForm').requestSubmit()});
 add('Olá! Sou o ajudante do Projeto X. Pergunte sobre o cálculo, as áreas, os simulados ou me diga o que você gosta de fazer.','bot');setTimeout(()=>f.classList.add('pulso'),2500)}
function add(t,c){const d=document.createElement('div');d.className='help-msg '+c;d.textContent=t;$('#helpMsgs').append(d);$('#helpMsgs').scrollTop=$('#helpMsgs').scrollHeight}
document.addEventListener('click',e=>{if(e.target.id==='btnPrint')window.print();if(e.target.id==='btnExport'){const r=DB.read('px_lastResult',null);if(!r)return toast('Sem resultado');const b=new Blob([JSON.stringify(r,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='projeto-x-resultado.json';a.click()}});

(async function(){await health();if(token){try{if(apiOnline)apiOnlineUser=await api('/api/auth/me')}catch(e){}}renderAreasPreview();initHelp();go('inicio')})();
