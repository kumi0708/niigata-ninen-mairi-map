/* Season-specific verified schedule calculations; no implicit timezone or recurrence. */
(function(root,factory){const t=factory();if(typeof module==='object'&&module.exports)module.exports=t;else root.NinenTime=t;})(globalThis,function(){
'use strict';
const SEASON_START=Date.parse('2026-12-31T20:00:00+09:00'),SEASON_END=Date.parse('2027-01-01T05:00:00+09:00'),NEW_YEAR=Date.parse('2027-01-01T00:00:00+09:00');
const PATTERN=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+09:00$/;
function validTimestamp(s){if(typeof s!=='string'||!PATTERN.test(s))return null;let t=Date.parse(s);if(!Number.isFinite(t))return null;const iso=new Date(t+9*3600000).toISOString().slice(0,19)+'+09:00';return iso===s?t:null;}
function validSource(s){return !!(s&&typeof s.url==='string'&&/^https?:\/\//.test(s.url)&&typeof s.checked==='string'&&/^2026-12-\d{2}$|^2027-01-\d{2}$/.test(s.checked));}
function schedule(spot){return (Array.isArray(spot?.worship)?spot.worship:[]).map(w=>{if(!w||!validSource(w.source))return null;let start=validTimestamp(w.start),end=validTimestamp(w.end);if(start===null||end===null||start>=end)return null;return {...w,startMs:start,endMs:end,publicationBoundary:w.allDay===true||w.publicationBoundary===true||/24\s*時間|掲載期間|通年|終日/.test(w.label||'')};}).filter(Boolean).sort((a,b)=>a.startMs-b.startMs);}
const tonight=spot=>schedule(spot).some(w=>w.startMs<SEASON_END&&w.endMs>SEASON_START);
function status(spot,now=Date.now()){const rows=schedule(spot);if(!rows.length)return{key:'unknown',text:'参拝時間 未確認'};let current=rows.filter(w=>w.startMs<=now&&now<w.endMs);if(current.length){let end=Math.max(...current.map(w=>w.endMs)),uncertain=current.some(w=>w.publicationBoundary);return {key:'open',text:uncertain?'参拝可能中（公表予定）':'参拝可能中 / あと'+Math.ceil((end-now)/60000)+'分（予定）'};}
const next=rows.find(w=>w.startMs>now);if(next)return{key:'planned',text:'参拝予定あり / あと'+Math.ceil((next.startMs-now)/60000)+'分で開始'};
if(rows.some(w=>w.publicationBoundary))return{key:'unknown',text:'掲載期間外 / 参拝時間未確認'};
return{key:'ended',text:'掲載の参拝予定は終了'};}
function formatJst(ms,options={}){return new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',...options}).format(new Date(ms));}
function formatInterval(w){const md=(ms)=>new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(ms));return md(w.startMs)+' 〜 '+md(w.endMs);}
function countdown(now=Date.now()){if(now>=NEW_YEAR)return{past:true,text:'2027 年 始'};let s=Math.ceil((NEW_YEAR-now)/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;return{past:false,text:[h,m,ss].map(n=>String(n).padStart(2,'0')).join(':')};}
return {SEASON_START,SEASON_END,NEW_YEAR,validTimestamp,validSource,schedule,tonight,status,formatJst,formatInterval,countdown};
});
