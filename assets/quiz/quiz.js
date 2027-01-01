// 練習問題のページ（/quiz/ と /en/quiz/）の動き。問題は questions.json と questions.en.json にあります。答えた記録は日本語と英語で共通です。
{
const $=i=>document.getElementById(i),KEY='padquiz2612',AB='ABCD',EN=document.documentElement.lang==='en',L=(ja,en)=>EN?en:ja;
const h=(t,p={},...c)=>{const e=document.createElement(t);for(const k in p){if(k==='class')e.className=p[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),p[k]);else if(p[k]!=null&&p[k]!==false)e.setAttribute(k,p[k]===true?'':p[k])}e.append(...c.flat().filter(x=>x!=null&&x!==false&&x!==''));return e};
let S={ans:{},mark:{},cur:null,view:'solve',big:false,f:{level:'',area:'',state:'',order:''},seed:1},Q=[],run=[],peek=null,find='';
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S={...S,...o,f:{...S.f,...(o.f||{})}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const by=id=>Q.find(q=>q.id===id);
const rank=(id)=>{let x=S.seed>>>0;for(const c of id)x=Math.imul(x^c.charCodeAt(0),2654435761)>>>0;x^=x>>>15;return Math.imul(x,2246822519)>>>0};
const st=q=>q.id in S.ans?(S.ans[q.id]===q.answer?'o':'x'):'';
const hit=q=>(!S.f.level||q.level===S.f.level)&&(!S.f.area||q.area===S.f.area)&&(S.f.state===''||(S.f.state==='new'&&!st(q))||(S.f.state==='ng'&&st(q)==='x')||(S.f.state==='mark'&&S.mark[q.id]));
const build=()=>{run=Q.filter(hit);if(S.f.order)run=[...run].sort((a,b)=>rank(a.id)-rank(b.id))};
const srcs=q=>h('ul',{class:'src'},q.sources.map(s=>EN?h('li',{},h('a',{href:s.url,target:'_blank',rel:'noopener'},s.title),' ',h('span',{},s.basis)):h('li',{},h('a',{href:s.url.replace('/en-us/','/ja-jp/'),target:'_blank',rel:'noopener'},s.title),'（',h('a',{href:s.url,target:'_blank',rel:'noopener'},'英語版'),'）',h('span',{},s.basis))));
const plain=(q,a)=>[L(`【${q.level}・${q.area}】`,`[${q.level}, ${q.area}]`),q.q,q.code,...q.choices.map((c,i)=>`${AB[i]}. ${c}`),...(a?['',L(`答え: ${AB[q.answer]}`,`Answer: ${AB[q.answer]}`),q.why]:[])].filter((x,i)=>x!==''||i>3).join('\n');
const copy=(q,a)=>h('button',{onclick:async e=>{const b=e.currentTarget,t=b.textContent;try{await navigator.clipboard.writeText(plain(q,a));b.textContent=L('コピーしました','Copied')}catch(x){b.textContent=L('コピーできませんでした',"Couldn't copy")}setTimeout(()=>b.textContent=t,1600)}},a?L('答え付きでコピー','Copy with answer'):L('問題をコピー','Copy question'));
const explain=q=>[h('p',{},q.why),q.tip&&h('p',{class:'tip'},q.tip),q.note&&h('p',{class:'note'},(q.unsure?L('実機で未確認: ','Not checked in PAD: '):L('補足: ','Note: '))+q.note),h('p',{class:'note',style:'margin-bottom:4px'},L('出典','Sources')),srcs(q)];
const choices=(q,shown,pick)=>h('ol',{},q.choices.map((c,i)=>h('li',{},h('button',{class:'ch'+(shown?(i===q.answer?' ok':i===pick?' ng':''):''),disabled:shown,onclick:()=>answer(q,i)},h('i',{},shown&&i===q.answer?L('○','✓'):shown&&i===pick?L('×','✗'):AB[i]),h('span',{},c,shown&&q.wrong[i]&&h('small',{},q.wrong[i]))))));
function answer(q,i){if(q.id in S.ans||peek===q.id)return;S.ans[q.id]=i;save();draw(false);const v=document.querySelector('.ans');v&&v.scrollIntoView({block:'nearest'})}
function go(id){S.cur=id;peek=null;save();draw(true)}
function step(d){const i=run.findIndex(q=>q.id===S.cur);if(!run.length)return;go(run[i<0?0:(i+d+run.length)%run.length].id)}
function draw(top){
 const q=by(S.cur),box=$('q');score();map();$('empty').hidden=!!run.length;
 if(!run.length)$('empty').textContent=S.f.state==='ng'?L('この条件で、まちがえた問題はありません。','You have no wrong answers with these filters.'):S.f.state==='new'?L('この条件の問題は、全部解きました。','You have answered every question with these filters.'):L('この条件に合う問題はありません。','No questions match these filters.');
 if(!q){box.replaceChildren();return}
 const done=q.id in S.ans,shown=done||peek===q.id,pick=S.ans[q.id],ok=pick===q.answer;
 box.replaceChildren(h('p',{class:'meta'},h('b',{},L('問','Question ')+q.no),h('span',{class:'lv'},q.level),h('span',{},q.area),h('span',{},q.type),q.unsure&&h('span',{},L('実機で未確認','Not checked in PAD'))),h('h2',{},q.q),q.code?h('pre',{},q.code):'',choices(q,shown,pick),
  shown?h('section',{class:'ans'+(done&&!ok?' bad':''),'aria-live':'polite'},h('p',{class:'verdict'},done?(ok?L('正解です','Correct'):L(`不正解です。答えは ${AB[q.answer]} です`,`Not quite. The answer is ${AB[q.answer]}`)):L(`答えは ${AB[q.answer]} です`,`The answer is ${AB[q.answer]}`)),explain(q)):'',
  h('div',{class:'bar'},h('button',{onclick:()=>step(-1)},L('前へ','Previous')),h('button',{class:'next',onclick:()=>step(1)},L('次へ','Next')),
   !shown&&h('button',{onclick:()=>{peek=q.id;draw(false)}},L('答えを見る','Show answer')),
   done&&h('button',{onclick:()=>{delete S.ans[q.id];peek=null;save();draw(false)}},L('解き直す','Try again')),
   h('button',{'aria-pressed':String(!!S.mark[q.id]),onclick:()=>{if(S.mark[q.id])delete S.mark[q.id];else S.mark[q.id]=1;save();draw(false)}},L('印を付ける','Mark')),copy(q,shown)));
 if(top){box.focus({preventScroll:true});const y=$('cols').getBoundingClientRect().top;if(y<0)scrollBy(0,y-8)}
}
function score(){const a=Q.filter(st),o=a.filter(q=>st(q)==='o').length;$('score').textContent=a.length?L(`${a.length}問に答えて ${o}問正解`,`${o} right out of ${a.length} answered`):L('初級70・中級80・上級50','70 beginner, 80 intermediate, 50 advanced');
 const i=run.findIndex(q=>q.id===S.cur);$('count').textContent=S.view==='list'?'':run.length?(i<0?L(`${run.length}問`,`${run.length} questions`):L(`${run.length}問中 ${i+1}問目`,`${i+1} of ${run.length}`)):L('0問','0 questions')}
function map(){const g=[...new Set(Q.map(q=>q.area))];$('map').replaceChildren(...g.map(a=>{const l=Q.filter(q=>q.area===a);return h('div',{class:'ar'},h('div',{},h('span',{},a),h('span',{},`${l.filter(q=>st(q)==='o').length} / ${l.length}`)),h('div',{class:'cells'},l.map(q=>h('button',{class:[st(q),q.id===S.cur?'cur':'',run.includes(q)?'':'dim'].join(' '),'aria-label':L(`問${q.no} ${q.level} ${{o:'正解',x:'不正解','':'まだ'}[st(q)]}`,`Question ${q.no}, ${q.level}, ${{o:'right',x:'wrong','':'not answered'}[st(q)]}`),title:L(`問${q.no} ${q.level}`,`Question ${q.no}, ${q.level}`),onclick:()=>go(q.id)},q.no))))}))}
function list(){const w=find.trim().toLowerCase().split(/\s+/).filter(Boolean),l=Q.filter(q=>hit(q)&&w.every(x=>JSON.stringify([q.q,q.code,q.choices,q.why,q.tip,q.wrong,L('問','question ')+q.no]).toLowerCase().includes(x)));
 const out=[h('p',{class:'meta'},L(`${l.length}問。押すと選択肢と答えが開きます。`,`${l.length} question${l.length===1?'':'s'}. Select one to see its choices and answer.`))];let a='';
 for(const q of l){if(q.area!==a)out.push(h('h3',{},a=q.area));
  const d=h('details',{},h('summary',{},h('b',{},q.no),h('em',{},q.level),h('span',{},q.q)));
  d.addEventListener('toggle',()=>{if(d.open&&d.children.length<2)d.append(h('div',{class:'in'},q.code?h('pre',{},q.code):'',choices(q,true,-1),h('section',{class:'ans'},explain(q)),h('div',{class:'bar',style:'position:static'},h('button',{onclick:()=>{S.view='solve';S.f={level:'',area:'',state:'',order:S.f.order};sync();build();go(q.id);show()}},L('この問題を解く','Answer this question')),copy(q,false),copy(q,true))))});out.push(d)}
 $('list').replaceChildren(...out)}
function show(){const l=S.view==='list';$('solve').hidden=l;$('list').hidden=!l;$('l-find').hidden=!l;$('l-order').hidden=l;$('quiz').classList.toggle('big',S.big&&!l);
 $('v-solve').setAttribute('aria-pressed',!l&&!S.big);$('v-list').setAttribute('aria-pressed',l);$('v-big').setAttribute('aria-pressed',!l&&S.big);if(l)list();score()}
const sync=()=>{for(const k in S.f)$('f-'+k).value=S.f[k]};
function boot(){$('f-area').append(...[...new Set(Q.map(q=>q.area))].map(a=>h('option',{},a)));for(const k in S.f)if(![...$('f-'+k).options].some(o=>o.value===S.f[k]))S.f[k]='';sync();$('f-find').value=find;build();if(!by(S.cur))S.cur=(run[0]||Q[0]).id;draw(false);show();
 for(const k of['level','area','state','order'])$('f-'+k).addEventListener('change',e=>{S.f[k]=e.target.value;if(k==='order')S.seed=Math.floor(Math.random()*1e9)+1;build();if(run.length&&(k==='order'||!run.some(q=>q.id===S.cur)))S.cur=run[0].id;peek=null;save();draw(false);if(S.view==='list')list();score()});
 $('f-find').addEventListener('input',e=>{find=e.target.value;list()});
 $('v-solve').onclick=()=>{S.view='solve';S.big=false;save();build();draw(false);show()};$('v-big').onclick=()=>{S.view='solve';S.big=true;save();build();draw(false);show()};$('v-list').onclick=()=>{S.view='list';save();show()};
 $('reset').onclick=()=>{$('reset2').hidden=!$('reset2').hidden};$('reset2').onclick=()=>{S.ans={};S.mark={};peek=null;S.f={level:'',area:'',state:'',order:''};$('reset2').hidden=true;sync();build();S.cur=Q[0].id;save();draw(false);show();scrollTo(0,0)};
 addEventListener('keydown',e=>{if(S.view!=='solve'||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const q=by(S.cur);if(/^[1-4]$/.test(e.key)&&q)answer(q,+e.key-1);else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1)})}
fetch($('quiz').dataset.src).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{Q=d;boot()}).catch(()=>{$('score').textContent=L('問題を読み込めませんでした。ページを開き直してください。',"The questions couldn't be loaded. Reload the page.")})
}
