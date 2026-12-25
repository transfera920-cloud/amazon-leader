import React from 'react';
import faqsData from '../data/faqs.json';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽：登山領隊怎麼帶隊、登山隊伍怎麼管理</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山領隊怎麼帶隊？領隊的任務不是帶隊完成最高難度路線，而是在變化的環境中讓整個隊伍安全回家。登山隊伍怎麼管理，先看團隊配合度，全隊走在一起時以最弱隊員為基準；最慢速度差全隊太多時，必須拆隊，最慢隊友由專人陪同。撤退決策由領隊公權力決定。</p>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山分工要在出發前講清：誰決策、誰守隊尾壓隊、隊員不舒服怎麼主動回報、留守人怎麼聯絡。通訊責任在領隊，不外包給付費隊員；登山壓隊守住隊尾、確認無人落單並回報狀態。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手先記：聽指揮、不脫隊、不搶攻頂、不舒服主動說。</li>
<li>判斷靠隊員主動說，領隊在休息點主動問，不要等看出來。</li>
<li>走不動原因不明皆以高山症論定，立即啟動專業救援並評估下撤。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：先看團隊配合度</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">第一眼看配合度</h4><p className="text-sm text-slate-300 leading-relaxed">看一支隊伍行不行，第一眼先看團隊配合度。體能可以配速調整，不配合會讓所有判斷失效。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">領隊的公權力</h4><p className="text-sm text-slate-300 leading-relaxed">隊員不聽指揮、脫隊或搶攻頂，領隊行使公權力直接處理，必要時勸退或改行程。山上不是投票，安全決策由領隊負責。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">該撤退就撤退</h4><p className="text-sm text-slate-300 leading-relaxed">全隊想繼續、只有領隊覺得該撤退時，一樣行使領隊公權力下決定。領隊也會誤判，所以制度與停損要先講清楚，決定後全隊執行。</p></div>
</div>
</div>
</section>);
const FAQS=faqsData as {q:string;a:string;links:{label:string;href:string}[]}[];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山隊伍管理常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}{f.links.length>0&&<> 延伸閱讀：{f.links.map((l,i)=>(<span key={l.href}>{i>0&&'、'}<a className={linkCls} href={l.href}>{l.label}</a></span>))}。</>}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月 25 日，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter09/">登山風險管理</a>、<a className={linkCls} href="/chapter20/">隊伍分流</a>、<a className={linkCls} href="/chapter21/">領隊決策</a>、<a className={linkCls} href="/chapter23/">登山留守人</a>、<a className={linkCls} href="/chapter38/">安全感陷阱</a>。</p>
</div>
</div>
</section>);
