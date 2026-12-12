import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">領隊的任務不是帶隊完成最高難度路線，而是在變化的環境中讓整個隊伍安全回家。隊伍強度取決於最需要被照顧的人，速度以最弱隊員為基準，撤退決策由領隊公權力決定。</p>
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
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'領隊最重要的責任是什麼？',a:<>讓整個隊伍安全回家，不是完成最高難度路線。隊伍強度取決於最需要被照顧的人。</>},
{q:'隊伍速度該怎麼定？',a:<>以最弱隊員為基準，預留休息與餘裕，不摸黑是手段不是目的。延伸閱讀：<a className={linkCls} href="/chapter25/">登山時間與光線風險管理</a>。</>},
{q:'有人走不動時該怎麼辦？',a:<>不管真的或假的走不動，原因不明皆以高山症論定，立即啟動專業救援並評估下撤，其他原因救援啟動後再判別。延伸閱讀：<a className={linkCls} href="/chapter40/">高山症怎麼辦</a>、<a className={linkCls} href="/chapter23/">登山留守人</a>。</>},
{q:'什麼情況一定要撤退？',a:<>天候系統性變壞、隊員異常、時間逾折返點、領隊判斷風險連鎖擴大，就撤退。領隊公權力決定，不投票。</>},
{q:'壓隊的角色是什麼？',a:<>守住隊尾、確認無人落單、回報隊員狀態、協助判斷。不要不想被押隊就搶快，安全感不等於安全。延伸閱讀：<a className={linkCls} href="/chapter38/">安全感陷阱</a>。</>},
{q:'如何建立隊員願意回報問題的文化？',a:<>出發前講清楚不舒服主動說不是拖累，領隊休息點主動問。判斷靠隊員主動說，不是靠領隊看。延伸閱讀：<a className={linkCls} href="/chapter21/">領隊決策</a>、<a className={linkCls} href="/chapter20/">隊伍分流</a>。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山隊伍管理常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter09/">登山風險管理</a>、<a className={linkCls} href="/chapter20/">隊伍分流</a>、<a className={linkCls} href="/chapter21/">領隊決策</a>、<a className={linkCls} href="/chapter23/">登山留守人</a>、<a className={linkCls} href="/chapter38/">安全感陷阱</a>。</p>
</div>
</div>
</section>);
