const HTML = "<!doctype html><html lang=\"ko\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Steam Pulse</title><style>\n*{box-sizing:border-box}body{margin:0;background:#090909;color:#b5a16a;font:15px system-ui}header{padding:22px 5%;background:#101010;display:flex;align-items:center;gap:24px;flex-wrap:wrap}header strong{font-size:23px;color:#ffd426;letter-spacing:2px}nav{display:flex;gap:8px;flex-wrap:wrap}button,input{font:inherit;border:1px solid #333333;border-radius:7px;padding:10px 15px;background:#1c1c1c;color:#b5a16a}button{cursor:pointer}button:hover,button.active{background:#292929}main{max-width:1100px;margin:auto;padding:32px 20px}h1{font-size:32px;margin:0 0 8px}h2{margin-top:28px}p,small{color:#918052}.panel{background:#141414;border:1px solid #292929;border-radius:12px;padding:22px;margin:16px 0}.hero{min-height:240px;background:linear-gradient(90deg,#101010 20%,#09090966),url('https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg') center right/cover}.number{font-size:42px;color:#ffd426;font-weight:700}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.game{overflow:hidden;background:#141414;border-radius:10px;border:1px solid #292929}.game img{width:100%;aspect-ratio:460/215;object-fit:cover}.inside{padding:16px}.line{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.star{color:#ffd426}.muted{color:#918052}.warn{color:#ffad55}.good{color:#8ed6a0}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:12px;border-bottom:1px solid #333333}pre{white-space:pre-wrap;overflow-wrap:anywhere}footer{text-align:center;padding:24px;color:#918052}a{color:#b5a16a;text-decoration-color:#918052}input{width:100%;margin:16px 0}h1,h2{color:#c4af75}button.active{border-color:#ffd426;color:#ffd426}button:hover{border-color:#666}button:focus-visible,input:focus-visible{outline:2px solid #ffd426;outline-offset:2px}.hero{border-color:#333333}.number{font-variant-numeric:tabular-nums}th{color:#b5a16a}button:disabled{opacity:.5;cursor:wait}header{border-bottom:1px solid #292929}::selection{background:#ffd426;color:#090909}button.active{background:#242424}input::placeholder{color:#918052}a:hover{color:#ffd426}.verification{margin:12px 0;color:#918052}.verification summary{cursor:pointer;padding:8px 0}.verification[open]{padding-bottom:10px}.verification pre{background:#101010;padding:12px;border-radius:6px}footer .verification{font-size:12px}footer .verification button{font-size:12px}.image-placeholder{min-height:110px;aspect-ratio:460/215;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;background:#242117;color:#b5a16a;overflow-wrap:anywhere}.chart-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}.chart-stats div{background:#101010;border:1px solid #302d25;border-radius:8px;padding:12px}.chart-stats strong{display:block;margin-top:6px;color:#c4af75;font-size:clamp(13px,2vw,20px)}.chart-scroll{overflow-x:auto;margin:12px 0}.chart-scroll svg{display:block;min-width:540px}.chart-scroll circle:hover,.chart-scroll circle:focus{stroke:#fff;stroke-width:3;outline:none}@media(max-width:480px){.chart-stats{gap:5px}.chart-stats div{padding:7px}} </style><header><strong>STEAM PULSE</strong><nav id=\"nav\"></nav></header><main id=\"main\"></main><footer>Steam Web API · Asia/Seoul · 독립 프로젝트 · <details class=\"verification\"><summary>과제 검증 도구</summary><button onclick=\"go('status')\">장애 테스트 (합성 데이터)</button></details></footer><script>function readFavorites(){try{const v=JSON.parse(localStorage.getItem('pulse-fav')||'[578080,730,570]');return Array.isArray(v)?v.filter(Number.isInteger):[578080,730,570]}catch{return [578080,730,570]}}\n\nlet games=[[578080, \"PUBG: BATTLEGROUNDS\"], [730, \"Counter-Strike 2\"], [570, \"Dota 2\"], [1172470, \"Apex Legends\"], [252490, \"Rust\"], [440, \"Team Fortress 2\"], [271590, \"GTA V Legacy\"], [230410, \"Warframe\"], [1203220, \"NARAKA: BLADEPOINT\"], [1599340, \"Lost Ark\"], [1086940, \"Baldur’s Gate 3\"], [1245620, \"ELDEN RING\"], [1091500, \"Cyberpunk 2077\"], [553850, \"HELLDIVERS 2\"], [1938090, \"Call of Duty\"], [1623730, \"Palworld\"], [304930, \"Unturned\"], [322330, \"Don’t Starve Together\"], [2358720, \"Black Myth: Wukong\"]];let fav=readFavorites(),page='home',selected=578080,query='',data={},history=[],histories={},period=7,busy=false,notice='',fixture={day:1,value:1200,state:'fresh',code:'none',rows:{D1:1200}};const errors={timeout:['응답 지연','잠시 후 재시도'],forbidden:['401/403 접근 거부','접근 권한 확인'],rate_limit:['429 호출 제한','호출 제한 해제 후 재시도'],offline:['오프라인','네트워크 연결 확인'],schema_error:['응답 형식 변경','응답 스키마 확인']};const fmt=n=>n==null?'—':n.toLocaleString('ko-KR');const name=id=>games.find(g=>g[0]===id)?.[1]||'App '+id;const url=id=>`https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${id}`;function navState(){return {pulse:true,page,selected,query,offset,scroll:window.scrollY,depth:window.history.state?.depth||0}}function go(p,id){if(page===p&&(!id||id===selected))return;window.history.replaceState(navState(),'');page=p;if(id)selected=id;window.history.pushState({...navState(),depth:(window.history.state?.depth||0)+1,scroll:0},'');render();window.scrollTo(0,0);if(p==='detail')loadGame(selected);if(p==='explore'&&query.trim())runSearch()}function backPage(){if(window.history.state?.pulse&&window.history.state?.depth!==0)window.history.back();else go('home')}window.addEventListener('popstate',e=>{const st=e.state;if(!st?.pulse)return;page=st.page;selected=st.selected;query=st.query||'';offset=st.offset||0;searchSeq++;clearTimeout(searchTimer);render();if(page==='explore'&&query.trim())runSearch();if(page==='detail')loadGame(selected);requestAnimationFrame(()=>window.scrollTo(0,st.scroll||0))});function imageFallback(img){const id=img.dataset.app;const urls=['https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+id+'/header.jpg','https://cdn.akamai.steamstatic.com/steam/apps/'+id+'/header.jpg','https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+id+'/capsule_616x353.jpg'];const i=Number(img.dataset.try||0);if(i<urls.length){img.dataset.try=i+1;img.src=urls[i]}else{const el=document.createElement('div');el.className='image-placeholder';el.textContent=name(Number(id));img.replaceWith(el)}}function toggle(id){fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];try{localStorage.setItem('pulse-fav',JSON.stringify(fav))}catch{};merge([]);render()}function card(g){let [id,n]=g;return `<article class=\"game\"><img src=\"https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/header.jpg\" alt=\"\" loading=\"lazy\" data-app=\"${id}\" onerror=\"imageFallback(this)\"><div class=\"inside\"><div class=\"line\"><b>${escapeHtml(n)}</b><button class=\"star\" onclick=\"toggle(${id})\" aria-label=\"즐겨찾기 변경\">${fav.includes(id)?'★':'☆'}</button></div><p>${fmt(data[id]?.value??rankRows.find(r=>r.id===id)?.value)} 명 · ${data[id]?.state||'순위 기준 / 미조회'}</p><button onclick=\"go('detail',${id})\">상세 보기</button> <button onclick=\"refresh(${id})\">조회</button></div></article>`}async function refresh(id){notice='조회 중…';render();try{let r=await fetch('/api/players/'+id,{method:'POST'});if(!r.ok)throw Error('서버 응답 실패');let j=await r.json();data[id]=j.current;histories[id]=j.history;if(id===578080)history=j.history;notice='';}catch(e){notice='서버 연결 실패. 배포 주소에서 다시 시도하세요.';if(data[id])data[id].state='stale'}render()}function render(){document.getElementById('nav').innerHTML=[['home','홈'],['explore','게임 탐색'],['detail','상세 통계']].map(([p,n])=>`<button class=\"${page===p?'active':''}\" onclick=\"go('${p}')\">${n}</button>`).join('');let d=data[selected],m=data[578080],delta=history.length>1?history.at(-1).value-history.at(-2).value:null;let h='';if(page==='home')h=`<h1>My Dashboard</h1><p>관심 게임의 동시 접속자 현황</p><section class=\"panel hero\"><small>과제 핵심 추적 대상 · PUBG</small><h2>PUBG: BATTLEGROUNDS</h2><div class=\"number\">${fmt(m?.value)} 명</div><p>전일 대비 ${delta===null?'기록 부족':(delta>0?'+':'')+fmt(delta)+' 명'} · ${m?.state||'미조회'}</p><button onclick=\"refresh(578080)\">실제 데이터 조회</button> <button onclick=\"go('detail',578080)\">상세 통계</button></section>${ranking()}<div class=\"line\"><h2>즐겨찾기 (${fav.length})</h2><button onclick=\"go('explore')\">+ 게임 추가</button></div><div class=\"grid\">${games.filter(g=>fav.includes(g[0])).map(card).join('')||'<p>즐겨찾기를 추가하세요.</p>'}</div>`;if(page==='explore')h=`<h1>게임 탐색</h1><p>Steam 인기 게임 100개 또는 전체 상점 검색</p><input id=\"search\" placeholder=\"게임 이름 또는 App ID\" oninput=\"query=this.value;queueSearch()\"><div class=\"line\" style=\"margin-bottom:16px\"><span id=\"pageInfo\" aria-live=\"polite\"></span><div><button id=\"prevPage\" onclick=\"searchPage(-1)\">이전</button> <button id=\"nextPage\" onclick=\"searchPage(1)\">다음</button></div></div><div class=\"grid\" id=\"results\">${results()}</div>`;if(page==='detail')h=`<button onclick=\"backPage()\" style=\"margin-bottom:16px\">← 이전 화면</button><h1>${escapeHtml(name(selected))}</h1><div class=\"panel\"><div class=\"line\"><div class=\"number\">${fmt(d?.value)} 명</div><button onclick=\"toggle(${selected})\">${fav.includes(selected)?'★ 즐겨찾기 해제':'☆ 즐겨찾기 추가'}</button></div><p class=\"${d?.state==='stale'?'warn':'muted'}\">${d?.state==='fresh'?'정상 업데이트':d?.state==='stale'?'마지막 정상 데이터 · 갱신 실패':'미조회'} · 마지막 조회: ${kst(d?.retrieved)} KST</p><p>데이터 제공: <a href=\"${url(selected)}\" target=\"_blank\" rel=\"noopener\">Steam Web API</a></p><details class=\"verification\"><summary>데이터 검증 정보</summary><p>상태: ${d?.state||'미조회'} · error_code: ${d?.code||'—'}</p><p>출처: <a href=\"${url(selected)}\" target=\"_blank\" rel=\"noopener\">Steam Web API</a></p><p>Steam 원본 관측 시각: 미제공</p><p>자체 관측 시각 (수신 기준): ${kst(d?.selfObservedAt)} KST</p><p>HTTP 응답 시각 (관측 시각 아님): ${d?.sourceDate||'—'}</p><p>조회 시각: ${d?.retrieved||'—'} · Asia/Seoul</p><p>원본 응답 / 저장값</p><pre>${escapeHtml(JSON.stringify(d||null,null,2))}</pre></details><button onclick=\"refresh(${selected})\">조회 / 재시도</button></div>${chart(selected)}`;if(page==='status')h=`<h1>공식 Fixture 검증</h1><p>공식 합성 데이터 · 실제 D1 기록과 분리</p><div class=\"panel\"><button onclick=\"runFixtures()\">전체 공식 검증 실행</button> <button onclick=\"replay([])\">합성 상태 초기화</button><p>정상 저장 / 장애 / 복구 순서 직접 재생</p>${['NORMAL-D1-A','NORMAL-D1-B','NORMAL-D2','TIMEOUT','AUTH-401','RATE-429','OFFLINE','SCHEMA-BREAK'].map(x=>`<button onclick=\"stepFixture('${x}')\">${x}</button>`).join(' ')} <button onclick=\"stepFixture('RECOVER-D2')\">다시 시도 (RECOVER-D2)</button><div id=\"fixtureResult\">${fixtureReport}</div></div>`;document.getElementById('main').innerHTML=h+(notice?`<p class=\"warn\">${notice}</p>`:'');if(page==='explore'){document.getElementById('search').value=query;updateResults();for(const r of rankRows.slice(offset,offset+20)){if(name(r.id).startsWith('App '))loadName(r.id).then(updateResults)}}}let rankRows=[],searchRows=[],offset=0,searchTimer,searchSeq=0,chartTime='',chartError='',searchError='',total=0;\nfunction merge(rows){for(const g of rows){const i=games.findIndex(x=>x[0]===g[0]);if(i<0)games.push(g);else if(!g[1].startsWith('App '))games[i]=g}try{localStorage.setItem('pulse-names',JSON.stringify(games.filter(g=>fav.includes(g[0]))))}catch{}}\ntry{merge(JSON.parse(localStorage.getItem('pulse-names')||'[]'))}catch{}\nfunction results(){let rows=query.trim()?searchRows:rankRows.map(r=>[r.id,name(r.id)]).slice(offset,offset+20);return rows.map(card).join('')||'<p>'+escapeHtml(searchError||'검색 결과 또는 인기 순위를 불러오는 중입니다.')+'</p>'}\nfunction updateResults(){if(page==='explore'){document.getElementById('results').innerHTML=results();const searching=!!query.trim(), count=searching?total:rankRows.length, shown=searching?searchRows.length:Math.min(20,Math.max(0,count-offset));document.getElementById('pageInfo').textContent=(shown?(offset+1)+'~'+Math.min(offset+shown,count):'0')+' / '+count;document.getElementById('prevPage').disabled=offset===0;document.getElementById('nextPage').disabled=!shown||offset+20>=count}}\nfunction queueSearch(){offset=0;searchRows=[];total=0;updateResults();searchSeq++;clearTimeout(searchTimer);searchTimer=setTimeout(runSearch,350)}\nfunction searchPage(d){offset=Math.max(0,Math.min(offset+d*20,Math.max(0,Math.floor(((query.trim()?total:rankRows.length)-1)/20)*20)));runSearch()}\nasync function runSearch(){let seq=++searchSeq;searchError='';if(!query.trim()){updateResults();for(const r of rankRows.slice(offset,offset+20)){if(name(r.id).startsWith('App '))loadName(r.id).then(updateResults)}return}try{let r=await fetch('/api/search?q='+encodeURIComponent(query.trim())+'&start='+offset);if(!r.ok)throw Error();let j=await r.json();if(seq!==searchSeq)return;searchRows=j.rows;total=j.total;merge(searchRows)}catch{if(seq!==searchSeq)return;searchRows=[];searchError='Steam 검색 실패. 다시 시도하세요.'}updateResults()}\nasync function loadGame(id){try{let r=await fetch('/api/game/'+id);if(!r.ok)return;let j=await r.json();if(j.current)data[id]=j.current;histories[id]=j.history;if(j.name)merge([[id,j.name]]);if(page==='detail'&&selected===id)render()}catch{}}\nlet fixtureReport='아직 실행하지 않았습니다.', replayIds=[];async function replay(ids){try{const r=await fetch('/api/fixture-replay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(ids)});if(!r.ok)throw Error();const j=await r.json();replayIds=ids;const v=j.current_reading;fixtureReport=`<p>상태: ${j.status?.freshness||'—'} / ${j.status?.error_code||'—'} · 값 ${fmt(v?.normalized_value)} ${escapeHtml(v?.unit||'')} · 기록 ${j.daily_readings.length}건 · 변화 ${j.last_delta??'—'}</p><pre>${escapeHtml(JSON.stringify(j,null,2))}</pre>`}catch{fixtureReport='재생 실패'}render()}function stepFixture(id){return replay([...replayIds,'T04-'+id])}async function runFixtures(){try{const r=await fetch('/api/fixture-check');if(!r.ok)throw Error();const j=await r.json();fixtureReport=j.results.map(x=>`<details><summary>${escapeHtml(x.name)} · ${x.pass?'PASS':'FAIL'}</summary><pre>${escapeHtml(JSON.stringify(x,null,2))}</pre></details>`).join('')}catch{fixtureReport='검증 요청 실패'}render()}\nfunction escapeHtml(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}function fail(k){fixture.state='stale';fixture.code=k;render()}function recover(){fixture={day:2,value:1300,state:'fresh',code:'none',rows:{...fixture.rows,D2:1300}};render()}function resetFixture(){fixture={day:1,value:1200,state:'fresh',code:'none',rows:{D1:1200}};render()}\nfunction ranking(){return `<section class=\"panel\"><div class=\"line\"><h2>TOP 10 · Steam 전체</h2><button onclick=\"refreshAll()\" ${busy?'disabled':''}>${busy?'조회 중…':'순위 새로고침'}</button></div><p>Steam 공식 인기 순위 · ${escapeHtml(chartError||kst(chartTime))} · <a href=\"https://store.steampowered.com/charts/mostplayed\" target=\"_blank\" rel=\"noopener\">출처</a></p><table><tr><th>순위 / 게임</th><th>동시 접속자</th></tr>${rankRows.slice(0,10).map((r,i)=>`<tr><td><button onclick=\"go('detail',${r.id})\">${i+1}. ${escapeHtml(name(r.id))}</button> <button class=\"star\" onclick=\"toggle(${r.id})\">${fav.includes(r.id)?'★':'☆'}</button></td><td>${fmt(r.value)} 명</td></tr>`).join('')}</table><button onclick=\"go('explore')\">TOP 100 보기</button></section>`}\nfunction kst(t){return t?new Date(t).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):'—'}\nasync function refreshAll(){if(busy)return;busy=true;render();try{let r=await fetch('/api/top');let j=await r.json();if(!r.ok)throw Error(j.error||('HTTP '+r.status));rankRows=j.rows;chartTime=j.retrieved;chartError='';merge(rankRows.map(r=>[r.id,r.name||name(r.id)]));}catch(e){chartError='순위 조회 실패: '+e.message+(rankRows.length?' · 이전 순위 표시':'')}busy=false;render();for(const r of rankRows.slice(0,10)){if(name(r.id).startsWith('App '))await loadName(r.id)}if(page==='home'||page==='explore')render()}\nasync function loadName(id){try{let r=await fetch('/api/name/'+id);if(r.ok){let j=await r.json();if(j.name)merge([[id,j.name]])}}catch{}}\nfunction chart(id){\n const all=[...(histories[id]||[])].sort((a,b)=>a.day.localeCompare(b.day)),cutoff=new Date(Date.now()-(period-1)*86400000).toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'}),rows=period===36500?all:all.filter(r=>r.day>=cutoff);\n const values=rows.map(r=>r.value),max=Math.max(0,...values),min=Math.min(...values),avg=rows.length?Math.round(values.reduce((a,b)=>a+b,0)/rows.length):null;\n const step=Math.max(1,Math.pow(10,Math.floor(Math.log10(Math.max(1,max/4)))));const tick=Math.max(1,Math.ceil(max/4/step)*step),upper=tick*4;\n const first=Date.parse(rows[0]?.day),last=Date.parse(rows.at(-1)?.day),X=r=>first===last?440:90+(Date.parse(r.day)-first)/(last-first)*700,Y=v=>240-v/upper*200;\n const labels=rows.filter((r,i)=>i===0||i===rows.length-1||i%Math.ceil(rows.length/5)===0);\n const segments=rows.slice(1).map((r,i)=>Date.parse(r.day)-Date.parse(rows[i].day)===86400000?`<line x1=\"${X(rows[i])}\" y1=\"${Y(rows[i].value)}\" x2=\"${X(r)}\" y2=\"${Y(r.value)}\" stroke=\"#ffd426\" stroke-width=\"2.5\"/>`:'').join('');\n return `<h2>일별 접속자 기록</h2><section class=\"panel\"><div class=\"line\">${[7,30,36500].map(p=>`<button class=\"${period===p?'active':''}\" onclick=\"period=${p};render()\">${p===36500?'전체':p+'일'}</button>`).join('')}</div><p>매일 마지막 정상 조회값 · KST · 실제 저장 기록만 표시</p>${rows.length?`<div class=\"chart-stats\">${[['기간 최고',max],['기간 평균',avg],['기간 최저',min]].map(([label,v])=>`<div><small>${label}</small><strong>${fmt(v)} 명</strong></div>`).join('')}</div><div class=\"chart-scroll\"><svg viewBox=\"0 0 850 290\" width=\"100%\" role=\"img\" aria-label=\"일별 접속자 그래프\"><text x=\"8\" y=\"17\" fill=\"#b5a16a\" font-size=\"12\">접속자 (명)</text>${Array.from({length:5},(_,i)=>{const v=i*tick,y=Y(v);return `<line x1=\"90\" x2=\"790\" y1=\"${y}\" y2=\"${y}\" stroke=\"#35332c\" stroke-dasharray=\"4 4\"/><text x=\"80\" y=\"${y+4}\" text-anchor=\"end\" fill=\"#b5a16a\" font-size=\"12\">${fmt(v)}</text>`}).join('')}${segments}${rows.map(r=>`<circle tabindex=\"0\" cx=\"${X(r)}\" cy=\"${Y(r.value)}\" r=\"5\" fill=\"#ffd426\" stroke=\"#141414\" stroke-width=\"1.5\" aria-label=\"${r.day}: ${fmt(r.value)}명\"><title>${r.day}: ${fmt(r.value)}명</title></circle>`).join('')}${labels.map(r=>`<text x=\"${X(r)}\" y=\"263\" text-anchor=\"middle\" fill=\"#b5a16a\" font-size=\"12\">${r.day.slice(5)}</text>`).join('')}${rows.map((r,i)=>{const spacing=rows.length===1?700:Math.min(i?X(r)-X(rows[i-1]):Infinity,i<rows.length-1?X(rows[i+1])-X(r):Infinity);if(rows.length>7&&spacing<85&&i!==0&&i!==rows.length-1)return '';return `<text x=\"${X(r)}\" y=\"${Y(r.value)-13}\" text-anchor=\"middle\" fill=\"#ffd426\" font-size=\"11\" font-weight=\"700\" stroke=\"#141414\" stroke-width=\"3\" paint-order=\"stroke\">${fmt(r.value)}</text>`}).join('')}</svg></div><small>날짜 사이 기록이 없으면 선을 연결하지 않습니다. · ${rows.length}일 기록</small>`:'<p>아직 기록이 없습니다. 조회 버튼을 눌러 저장하세요.</p>'}<table><tr><th>KST 날짜</th><th>접속자</th><th>전일 대비</th></tr>${rows.map(r=>{let i=all.indexOf(r),prev=all[i-1],consecutive=prev&&Date.parse(r.day)-Date.parse(prev.day)===86400000;return `<tr><td>${r.day}</td><td>${fmt(r.value)}</td><td>${consecutive?fmt(r.value-prev.value):'—'}</td></tr>`}).join('')}</table></section>`}\n\n\nwindow.history.replaceState({...navState(),depth:0},'');render();\nasync function load(){try{let r=await fetch('/api/snapshot');if(!r.ok)return;let j=await r.json();data=j.data;history=j.history;histories=j.histories||{578080:history};render()}catch{}}load();refreshAll();\n</script></html>\n";
const valid=id=>Number.isSafeInteger(id)&&id>0&&id<=4294967295;
async function upstream(url){const r=await fetch(url,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('upstream '+r.status);return r.json()}
function decode(s){return s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');}
async function appName(id){if(!valid(id))return null;const j=await upstream('https://store.steampowered.com/api/appdetails?appids='+id+'&l=koreana');return j[id]?.success?j[id].data.name:null;}
const ids = new Set([578080, 730, 570, 1172470, 252490, 440, 271590, 230410, 1203220, 1599340, 1086940, 1245620, 1091500, 553850, 1938090, 1623730, 304930, 322330, 2358720]);
const json = (v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
const day = d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
async function history(db,app=578080){return (await (app===578080?db.prepare('SELECT payload FROM daily ORDER BY day'):db.prepare('SELECT payload FROM game_daily WHERE app=? ORDER BY day').bind(app)).all()).results.map(r=>JSON.parse(r.payload));}
async function readPlayers(url, transport=fetch, clock=()=>new Date(), timeout=8000){
 let current,code='none';const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),timeout);
 try{const r=await transport(url,{signal:controller.signal});if(!r.ok){code=[401,403].includes(r.status)?'forbidden':r.status===429?'rate_limit':'http_error';}else{let raw;try{raw=await r.json()}catch(e){if(controller.signal.aborted)throw e;code='schema_error'};const value=raw?.response?.player_count;if(code==='none'&&(!Number.isSafeInteger(value)||value<0||raw.response.result!==1))code='schema_error';if(code==='none'){const now=clock();current={value,raw,sourceDate:r.headers.get('Date'),observedAt:null,selfObservedAt:now.toISOString(),observationStatus:'not_provided',retrieved:now.toISOString(),timezone:'Asia/Seoul',day:day(now),state:'fresh',code:'none',url,unit:'명'};}}}catch(e){code=controller.signal.aborted?'timeout':'offline'}finally{clearTimeout(timer)}
 return {current,code};
}
function failed(last,url,code){return {...(last||{value:null,url,unit:'명'}),state:last?'stale':'error',code};}
'use strict';

/* global module */

// ALEPH T04 replay adapter 예제입니다.
// 이 파일은 결정론 fixture와 reset 계약을 보여 주는 최소 참조 구현입니다.
// 실제 앱에서는 같은 상태 전이를 자신의 DB 트랜잭션으로 옮기세요.

const NORMALIZED_KEYS = Object.freeze([
  'signal_id',
  'normalized_value',
  'unit',
  'source_name',
  'source_url',
  'source_time',
  'fetched_at',
  'record_timezone',
  'record_date'
]);

const ERROR_CODES = Object.freeze([
  'timeout',
  'auth',
  'rate_limit',
  'offline',
  'schema_error'
]);

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function kstDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    throw new TypeError('fetched_at must be a valid ISO-8601 date-time');
  }
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);
  const byType = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${byType.year}-${byType.month}-${byType.day}`;
}

function validateNormalizedReading(reading) {
  if (!reading || typeof reading !== 'object' || Array.isArray(reading)) {
    throw new TypeError('normalized reading must be an object');
  }

  const actualKeys = Object.keys(reading).sort();
  const expectedKeys = [...NORMALIZED_KEYS].sort();
  if (actualKeys.length !== expectedKeys.length || actualKeys.some((key, index) => key !== expectedKeys[index])) {
    throw new TypeError(`normalized reading keys must be exactly: ${NORMALIZED_KEYS.join(', ')}`);
  }

  if (!/^[a-z0-9][a-z0-9._-]*$/.test(reading.signal_id) || reading.signal_id.length > 100) {
    throw new TypeError('signal_id is invalid');
  }
  if (typeof reading.normalized_value !== 'number' || !Number.isFinite(reading.normalized_value)) {
    throw new TypeError('normalized_value must be a finite number');
  }
  for (const field of ['unit', 'source_name']) {
    if (typeof reading[field] !== 'string' || reading[field].trim() === '') {
      throw new TypeError(`${field} must be a non-empty string`);
    }
  }

  let sourceUrl;
  try {
    sourceUrl = new URL(reading.source_url);
  } catch {
    throw new TypeError('source_url must be an absolute URL');
  }
  if (sourceUrl.protocol !== 'https:') {
    throw new TypeError('source_url must use HTTPS');
  }

  if (reading.source_time !== null && Number.isNaN(new Date(reading.source_time).getTime())) {
    throw new TypeError('source_time must be a valid date-time or null');
  }
  if (Number.isNaN(new Date(reading.fetched_at).getTime())) {
    throw new TypeError('fetched_at must be a valid date-time');
  }
  if (reading.record_timezone !== 'Asia/Seoul') {
    throw new TypeError('record_timezone must be Asia/Seoul');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(reading.record_date) || reading.record_date !== kstDate(reading.fetched_at)) {
    throw new TypeError('record_date must be the Asia/Seoul date derived from fetched_at');
  }

  return true;
}

function validateStatus(status) {
  if (!status || typeof status !== 'object' || Array.isArray(status)) return false;
  if (status.freshness === 'fresh') return status.error_code === 'none';
  if (status.freshness === 'stale') return ERROR_CODES.includes(status.error_code);
  return false;
}

function resetEvaluationState() {
  return {
    schema_version: 'aleph-t04-evaluation-state-v1',
    daily_readings: [],
    current_reading: null,
    status: null,
    last_delta: null,
    last_comparison: {
      state: 'insufficient',
      direction: null,
      magnitude: null,
      unit: null
    },
    last_run: null,
    sequence: 0
  };
}

function recordIdFor(reading) {
  return `demo-${reading.signal_id}-${reading.record_date}`;
}

function comparisonFor(rows, current) {
  const previous = rows
    .filter((row) => row.signal_id === current.signal_id && row.record_date < current.record_date)
    .sort((left, right) => right.record_date.localeCompare(left.record_date))[0];
  if (!previous) {
    return { state: 'insufficient', direction: null, magnitude: null, unit: null };
  }
  if (previous.unit !== current.unit) {
    return { state: 'unit_mismatch', direction: null, magnitude: null, unit: null };
  }
  const signed = current.normalized_value - previous.normalized_value;
  return {
    state: 'comparable',
    direction: signed > 0 ? 'increase' : signed < 0 ? 'decrease' : 'unchanged',
    magnitude: Math.abs(signed),
    unit: current.unit
  };
}

function applySuccessfulReading(inputState, reading, runMeta = {}) {
  validateNormalizedReading(reading);
  const state = clone(inputState);
  const existingIndex = state.daily_readings.findIndex(
    (row) => row.signal_id === reading.signal_id && row.record_date === reading.record_date
  );
  const existing = existingIndex >= 0 ? state.daily_readings[existingIndex] : null;
  const row = {
    record_id: existing ? existing.record_id : recordIdFor(reading),
    signal_id: reading.signal_id,
    record_date: reading.record_date,
    normalized_value: reading.normalized_value,
    unit: reading.unit,
    first_fetched_at: existing ? existing.first_fetched_at : reading.fetched_at,
    last_fetched_at: reading.fetched_at,
    reading: clone(reading)
  };

  if (existingIndex >= 0) state.daily_readings[existingIndex] = row;
  else state.daily_readings.push(row);
  state.daily_readings.sort((left, right) => left.record_date.localeCompare(right.record_date));

  state.current_reading = clone(reading);
  state.status = { freshness: 'fresh', error_code: 'none' };
  state.last_comparison = comparisonFor(state.daily_readings, row);
  state.last_delta = state.last_comparison.magnitude;
  state.sequence += 1;
  state.last_run = {
    fixture_id: runMeta.fixture_id || null,
    virtual_now: runMeta.virtual_now || reading.fetched_at,
    outcome: 'success',
    error_code: 'none',
    retry_after_seconds: null
  };
  return state;
}

function applyError(inputState, errorCode, runMeta = {}) {
  if (!ERROR_CODES.includes(errorCode)) {
    throw new TypeError(`unsupported error code: ${errorCode}`);
  }
  const state = clone(inputState);
  state.status = { freshness: 'stale', error_code: errorCode };
  state.sequence += 1;
  state.last_run = {
    fixture_id: runMeta.fixture_id || null,
    virtual_now: runMeta.virtual_now || null,
    outcome: 'error',
    error_code: errorCode,
    retry_after_seconds: runMeta.retry_after_seconds ?? null
  };
  return state;
}

function runFixture(inputState, fixture) {
  const meta = {
    fixture_id: fixture.fixture_id,
    virtual_now: fixture.virtual_now,
    retry_after_seconds: fixture.transport.headers['retry-after']
      ? Number(fixture.transport.headers['retry-after'])
      : null
  };

  if (fixture.transport.mode === 'timeout') return applyError(inputState, 'timeout', meta);
  if (fixture.transport.mode === 'offline') return applyError(inputState, 'offline', meta);
  if (fixture.transport.status === 401 || fixture.transport.status === 403) {
    return applyError(inputState, 'auth', meta);
  }
  if (fixture.transport.status === 429) return applyError(inputState, 'rate_limit', meta);
  if (fixture.transport.status >= 200 && fixture.transport.status < 300) {
    try {
      return applySuccessfulReading(inputState, fixture.payload, meta);
    } catch {
      return applyError(inputState, 'schema_error', meta);
    }
  }
  return applyError(inputState, 'schema_error', meta);
}


const officialFixtures={"T04-AUTH-401": {"fixture_id": "T04-AUTH-401", "contract_version": "1.1.0", "description_ko": "외부 출처가 인증을 거절한 응답: auth를 기록한다.", "virtual_now": "2026-08-24T10:01:00.000Z", "transport": {"mode": "http", "status": 401, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json"}}, "payload": {"message": "unauthorized synthetic fixture"}, "expected": {"freshness": "stale", "error_code": "auth", "row_count": 1, "stored_value": 105, "delta": null, "preserve_last_good": true}}, "T04-NORMAL-D1-A": {"fixture_id": "T04-NORMAL-D1-A", "contract_version": "1.1.0", "description_ko": "가상 1일차 첫 정상 조회: 새 일별 행을 만든다.", "virtual_now": "2026-08-24T00:00:00.000Z", "transport": {"mode": "http", "status": 200, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json"}}, "payload": {"signal_id": "aleph-demo-index", "normalized_value": 100, "unit": "pt", "source_name": "ALEPH 결정론 replay", "source_url": "https://fixtures.aleph.invalid/t04/demo-index", "source_time": "2026-08-23T23:59:00.000Z", "fetched_at": "2026-08-24T00:00:00.000Z", "record_timezone": "Asia/Seoul", "record_date": "2026-08-24"}, "expected": {"freshness": "fresh", "error_code": "none", "row_count": 1, "stored_value": 100, "delta": null, "preserve_last_good": true, "record_date": "2026-08-24"}}, "T04-NORMAL-D1-B": {"fixture_id": "T04-NORMAL-D1-B", "contract_version": "1.1.0", "description_ko": "가상 1일차 두 번째 정상 조회: 새 행 없이 같은 행을 갱신한다.", "virtual_now": "2026-08-24T09:00:00.000Z", "transport": {"mode": "http", "status": 200, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json"}}, "payload": {"signal_id": "aleph-demo-index", "normalized_value": 105, "unit": "pt", "source_name": "ALEPH 결정론 replay", "source_url": "https://fixtures.aleph.invalid/t04/demo-index", "source_time": null, "fetched_at": "2026-08-24T09:00:00.000Z", "record_timezone": "Asia/Seoul", "record_date": "2026-08-24"}, "expected": {"freshness": "fresh", "error_code": "none", "row_count": 1, "stored_value": 105, "delta": null, "preserve_last_good": true, "same_record_id_as": "T04-NORMAL-D1-A", "record_date": "2026-08-24"}}, "T04-NORMAL-D2": {"fixture_id": "T04-NORMAL-D2", "contract_version": "1.1.0", "description_ko": "가상 2일차 정상 조회: 새 행과 전일 대비 +15를 만든다.", "virtual_now": "2026-08-25T00:00:00.000Z", "transport": {"mode": "http", "status": 200, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json"}}, "payload": {"signal_id": "aleph-demo-index", "normalized_value": 120, "unit": "pt", "source_name": "ALEPH 결정론 replay", "source_url": "https://fixtures.aleph.invalid/t04/demo-index", "source_time": "2026-08-24T23:59:00.000Z", "fetched_at": "2026-08-25T00:00:00.000Z", "record_timezone": "Asia/Seoul", "record_date": "2026-08-25"}, "expected": {"freshness": "fresh", "error_code": "none", "row_count": 2, "stored_value": 120, "delta": 15, "preserve_last_good": true, "record_date": "2026-08-25"}}, "T04-OFFLINE": {"fixture_id": "T04-OFFLINE", "contract_version": "1.1.0", "description_ko": "네트워크 연결 중단: 마지막 정상값을 보존하고 offline을 기록한다.", "virtual_now": "2026-08-24T10:03:00.000Z", "transport": {"mode": "offline", "status": null, "delay_ms": 0, "deadline_ms": 1500, "headers": {}}, "payload": null, "expected": {"freshness": "stale", "error_code": "offline", "row_count": 1, "stored_value": 105, "delta": null, "preserve_last_good": true}}, "T04-RATE-429": {"fixture_id": "T04-RATE-429", "contract_version": "1.1.0", "description_ko": "외부 출처의 호출 제한 응답: rate_limit과 Retry-After 관측값을 기록한다.", "virtual_now": "2026-08-24T10:02:00.000Z", "transport": {"mode": "http", "status": 429, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json", "retry-after": "60"}}, "payload": {"message": "rate limited synthetic fixture"}, "expected": {"freshness": "stale", "error_code": "rate_limit", "row_count": 1, "stored_value": 105, "delta": null, "preserve_last_good": true}}, "T04-RECOVER-D2": {"fixture_id": "T04-RECOVER-D2", "contract_version": "1.1.0", "description_ko": "오류 뒤 가상 2일차 재시도 성공: fresh/none으로 회복하고 전일 대비 +15를 만든다.", "virtual_now": "2026-08-25T00:00:00.000Z", "transport": {"mode": "http", "status": 200, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json"}}, "payload": {"signal_id": "aleph-demo-index", "normalized_value": 120, "unit": "pt", "source_name": "ALEPH 결정론 replay", "source_url": "https://fixtures.aleph.invalid/t04/demo-index", "source_time": "2026-08-24T23:59:00.000Z", "fetched_at": "2026-08-25T00:00:00.000Z", "record_timezone": "Asia/Seoul", "record_date": "2026-08-25"}, "expected": {"freshness": "fresh", "error_code": "none", "row_count": 2, "stored_value": 120, "delta": 15, "preserve_last_good": true, "record_date": "2026-08-25"}}, "T04-SCHEMA-BREAK": {"fixture_id": "T04-SCHEMA-BREAK", "contract_version": "1.1.0", "description_ko": "HTTP 성공이지만 필수값 타입이 바뀐 응답: schema_error를 기록한다.", "virtual_now": "2026-08-24T10:04:00.000Z", "transport": {"mode": "http", "status": 200, "delay_ms": 20, "deadline_ms": 1500, "headers": {"content-type": "application/json"}}, "payload": {"signal_id": "aleph-demo-index", "normalized_value": "105", "unit": "pt", "source_name": "ALEPH 결정론 replay", "source_url": "https://fixtures.aleph.invalid/t04/demo-index", "source_time": null, "fetched_at": "2026-08-24T10:04:00.000Z", "record_timezone": "Asia/Seoul", "record_date": "2026-08-24"}, "expected": {"freshness": "stale", "error_code": "schema_error", "row_count": 1, "stored_value": 105, "delta": null, "preserve_last_good": true}}, "T04-TIMEOUT": {"fixture_id": "T04-TIMEOUT", "contract_version": "1.1.0", "description_ko": "제한시간보다 늦은 응답: 마지막 정상값을 보존하고 timeout을 기록한다.", "virtual_now": "2026-08-24T10:00:00.000Z", "transport": {"mode": "timeout", "status": null, "delay_ms": 5000, "deadline_ms": 1500, "headers": {}}, "payload": null, "expected": {"freshness": "stale", "error_code": "timeout", "row_count": 1, "stored_value": 105, "delta": null, "preserve_last_good": true}}};
function replayOfficial(ids){let state=resetEvaluationState();for(const id of ids){if(!Object.hasOwn(officialFixtures,id))throw Error('unknown fixture');state=runFixture(state,officialFixtures[id]);}return state;}
async function fixtureSuite(){const base=['T04-NORMAL-D1-A','T04-NORMAL-D1-B'];const cases=[['정상 저장',[...base,'T04-NORMAL-D2']],...['TIMEOUT','AUTH-401','RATE-429','OFFLINE','SCHEMA-BREAK'].map(x=>[x,[...base,'T04-'+x]]),['복구',[...base,'T04-TIMEOUT','T04-RECOVER-D2']]];return {synthetic:true,official:true,results:cases.map(([name,ids])=>{const states=ids.map((_,i)=>replayOfficial(ids.slice(0,i+1)));const pass=states.every((s,i)=>{const e=officialFixtures[ids[i]].expected;return s.status.freshness===e.freshness&&s.status.error_code===e.error_code&&s.daily_readings.length===e.row_count&&s.current_reading?.normalized_value===e.stored_value&&s.last_delta===e.delta&&(i!==1||s.daily_readings[0].record_id===states[0].daily_readings[0].record_id)});return {name,pass,states}})}}
export default {async fetch(req,env){
 const u=new URL(req.url),path=u.pathname;
 if(req.method==='GET'&&(path==='/'||path==='/index.html'))return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8'}});
 try{
 if(req.method==='POST'&&path==='/api/fixture-replay'){const ids=await req.json();if(!Array.isArray(ids)||ids.length>100)return json({error:'invalid sequence'},400);return json(replayOfficial(ids));}
 if(req.method==='GET'&&path==='/api/fixture-check')return json(await fixtureSuite());
 if(req.method==='GET'&&path==='/api/top'){
 try {
 const source='https://api.steampowered.com/ISteamChartsService/GetGamesByConcurrentPlayers/v1/';
 const raw=await upstream(source+'?'+new URLSearchParams({input_json:JSON.stringify({context:{language:'english',country_code:'US'},data_request:{include_basic_info:true}})}));
 const ranks=raw?.response?.ranks;if(!Array.isArray(ranks))throw Error('chart schema');
 const rows=ranks.map(r=>({id:Number(r.appid),value:r.concurrent_in_game??r.current_players??r.current_in_game,name:r.item?.name??r.store_item?.name??r.name}));
 if(!rows.length||rows.some(r=>!valid(r.id)||!Number.isSafeInteger(r.value)||r.value<0))throw Error('chart current count unavailable');
 rows.sort((a,b)=>b.value-a.value);return json({rows:rows.slice(0,100),retrieved:new Date().toISOString(),source});}catch(e){return json({error:String(e.message||e)},502)}}
 if(req.method==='GET'&&path==='/api/search'){
 const q=(u.searchParams.get('q')||'').trim().slice(0,100),start=Math.max(0,Math.min(10000,Number(u.searchParams.get('start'))||0));
 if(/^\d+$/.test(q)){const id=Number(q),name=await appName(id);return json({rows:name?[[id,name]]:[],total:name?1:0});}
 const j=await upstream('https://store.steampowered.com/search/results/?'+new URLSearchParams({term:q,start:String(start),count:'20',infinite:'1',category1:'998',l:'koreana'}));
 if(typeof j.results_html!=='string')throw Error('search schema');
 const rows=[];for(const m of j.results_html.matchAll(/<a\b[^>]*data-ds-appid="(\d+)"[^>]*>[\s\S]*?<span class="title">([\s\S]*?)<\/span>/g)){rows.push([Number(m[1]),decode(m[2])]);}return json({rows,total:Number(j.total_count)||rows.length});}
 const nm=path.match(/^\/api\/name\/(\d+)$/);if(nm&&req.method==='GET')return json({name:await appName(Number(nm[1]))});
 const db=env.DB; await db.prepare('CREATE TABLE IF NOT EXISTS game_daily (app INTEGER NOT NULL, day TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(app,day))').run();
 if(path==='/api/snapshot'&&req.method==='GET'){const rows=(await db.prepare('SELECT app,payload FROM latest').all()).results;return json({data:Object.fromEntries(rows.map(r=>[r.app,JSON.parse(r.payload)])),history:await history(db),histories:Object.fromEntries(await Promise.all([...ids].map(async id=>[id,await history(db,id)])))});}
 const gm=path.match(/^\/api\/game\/(\d+)$/);if(gm&&req.method==='GET'){const id=Number(gm[1]);const row=await db.prepare('SELECT payload FROM latest WHERE app=?').bind(id).first();return json({current:row?JSON.parse(row.payload):null,history:await history(db,id)});}
 const match=path.match(/^\/api\/players\/(\d+)$/);if(!match||req.method!=='POST'||!valid(Number(match[1])))return json({error:'not_found'},404);
 const app=Number(match[1]),url='https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid='+app;
 const outcome=await readPlayers(url);let {current,code}=outcome;

 if(code==='none'){const statements=[db.prepare('INSERT INTO latest(app,payload) VALUES(?,?) ON CONFLICT(app) DO UPDATE SET payload=excluded.payload').bind(app,JSON.stringify(current))];if(app===578080)statements.push(db.prepare('INSERT INTO daily(day,payload) VALUES(?,?) ON CONFLICT(day) DO UPDATE SET payload=excluded.payload').bind(current.day,JSON.stringify(current)));else statements.push(db.prepare('INSERT INTO game_daily(app,day,payload) VALUES(?,?,?) ON CONFLICT(app,day) DO UPDATE SET payload=excluded.payload').bind(app,current.day,JSON.stringify(current)));await db.batch(statements);}else{const row=await db.prepare('SELECT payload FROM latest WHERE app=?').bind(app).first();current=failed(row?JSON.parse(row.payload):null,url,code);if(row)await db.prepare('UPDATE latest SET payload=? WHERE app=?').bind(JSON.stringify(current),app).run();}
 return json({current,history:await history(db,app)});
 }catch(e){return json({error:'storage_or_configuration_error'},503)}
}};
