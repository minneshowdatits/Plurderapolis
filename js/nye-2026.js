/* Temporary New Year widget, trimmed title, two ticket stubs, ride resources, clear tabs, more confetti and fireworks. Preview only, awaiting yes live. Auto expires Jan 1, 2027 noon Minneapolis. */
(function(){
var EXPIRES_UTC=Date.UTC(2027,0,1,18,0,0);
var MIDNIGHT_UTC=Date.UTC(2027,0,1,6,0,0);
if(Date.now()>=EXPIRES_UTC)return;
function build(){
if(document.getElementById('nyeCard'))return;
var s=document.createElement('style');
s.textContent=[
'#nyeCard{box-sizing:border-box;width:calc(100% - 1.2rem);max-width:920px;margin:.8rem auto;text-align:left;color:#fff;font-family:Roboto,system-ui,sans-serif;border-radius:26px;padding:2px;background:linear-gradient(135deg,#00f7e0,#ff69b4 42%,#e040fb 72%,#ff9a7a);box-shadow:0 12px 36px rgba(0,0,0,.55);position:relative}',
'#nyeCard *{box-sizing:border-box}',
'#nyeCard .nyeIn{border-radius:24px;padding:1rem;background:radial-gradient(120% 90% at 0% 0%,#452468 0%,#2a1844 45%,#160a16 100%);position:relative}',
'#nyeCard .nyeStars{position:absolute;inset:0;pointer-events:none;color:rgba(255,255,255,.55);font-size:.8rem;letter-spacing:2.2rem;line-height:2.4rem;opacity:.5;white-space:nowrap;overflow:hidden;border-radius:24px}',
'#nyeCard .nyeHead{display:flex;gap:.75rem;align-items:center;position:relative}',
'#nyeCard .nyeLogo{width:56px;height:56px;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 0 10px rgba(255,105,180,.7))}',
'#nyeCard .nyeEyebrow{letter-spacing:.13em;text-transform:uppercase;font-size:.7rem;font-weight:800;color:#00f7e0;margin:0}',
'#nyeCard h2{margin:.1rem 0 0;font-family:Montserrat,Roboto,sans-serif;font-size:1.75rem;line-height:1.08}',
'#nyeCard .nyeTag{margin:.65rem 0 .2rem;font-size:1.12rem;line-height:1.4;position:relative}',
'#nyeCard .nyeTag strong{color:#ffb3d9}',
'#nyeCard .nyeCount{display:flex;gap:.45rem;margin:.75rem 0 .35rem;position:relative}',
'#nyeCard .nyeCount div{flex:1;background:rgba(255,255,255,.1);border:1px solid rgba(255,105,180,.65);border-radius:16px;padding:.5rem .2rem;text-align:center}',
'#nyeCard .nyeCount b{display:block;font-size:1.6rem;color:#fff;line-height:1;font-variant-numeric:tabular-nums}',
'#nyeCard .nyeCount span{font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:#b8fff6}',
'#nyeCard .nyeCountLab{font-size:.8rem;color:#f3e8ff;margin:0 0 .2rem;position:relative}',
'#nyeCard .nyeToggle{width:100%;margin:.65rem 0 .1rem;padding:1rem;border:0;border-radius:999px;background:linear-gradient(90deg,#ff69b4,#e040fb);color:#fff;font-weight:900;font-size:1.12rem;cursor:pointer;min-height:56px;box-shadow:0 6px 18px rgba(224,64,251,.4);position:relative}',
'#nyeCard .nyeToggle:focus-visible,#nyeCard button:focus-visible,#nyeCard summary:focus-visible,#nyeCard a:focus-visible{outline:3px solid #00f7e0;outline-offset:2px}',
'#nyeCard .nyeBodyWrap{position:relative}',
'#nyeCard .nyeChips{scroll-margin-top:150px;display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;margin:.8rem 0 .4rem}',
'#nyeCard .nyeChip{background:rgba(255,255,255,.09);border:1px solid rgba(0,247,224,.5);border-radius:16px;padding:.6rem .45rem;text-align:center}',
'#nyeCard .nyeChip b{display:block;font-size:1.45rem;color:#00f7e0;line-height:1.1}',
'#nyeCard .nyeChip span{display:block;font-size:.84rem;line-height:1.35;color:#f3e8ff;margin-top:.2rem}',
'#nyeCard .nyePillBtn{border:1.5px solid #00f7e0;background:rgba(0,247,224,.1);color:#b8fff6;border-radius:999px;padding:.65rem .95rem;font-weight:800;min-height:48px;cursor:pointer;margin:.25rem .25rem .25rem 0;font-size:.98rem}',
'#nyeCard .nyePillBtn[aria-pressed="true"]{background:#00f7e0;color:#160a16}',
'#nyeCard details{scroll-margin-top:150px;margin:.55rem 0;background:rgba(0,0,0,.3);border:1px solid rgba(255,105,180,.55);border-radius:18px;overflow:hidden}',
'#nyeCard summary{cursor:pointer;list-style:none;padding:1rem;font-weight:900;font-size:1.12rem;min-height:56px;color:#fff;display:flex;justify-content:space-between;gap:.5rem;align-items:center}',
'#nyeCard summary::-webkit-details-marker{display:none}',
'#nyeCard summary::after{content:"+";color:#00f7e0;font-size:1.25rem;line-height:1}',
'#nyeCard details[open] summary::after{content:"\\2212"}',
'#nyeCard .nyeBody{padding:0 .9rem .9rem}',
'#nyeCard p{margin:.45rem 0;line-height:1.55;font-size:1.05rem}',
'#nyeCard ul{margin:.35rem 0 .35rem 1.15rem;padding:0;line-height:1.6;font-size:1.05rem}',
'#nyeCard .nyeVenue{background:rgba(255,255,255,.09);border-left:5px solid #ff69b4;border-radius:16px;padding:.9rem;margin:.65rem 0;font-size:1.05rem;line-height:1.5}',
'#nyeCard .nyeVenue b{color:#ffb3d9;font-size:1.2rem}',
'#nyeCard .nyePark{color:#b8fff6;font-size:.98rem;display:block;margin-top:.35rem}',
'#nyeCard .nyeAlert{margin:.8rem 0 0;background:rgba(255,105,180,.16);border:1.5px solid #ff69b4;border-radius:18px;padding:.8rem .9rem;line-height:1.5}',
'#nyeCard .nyeFine{font-size:.92rem;color:#e8d8f0;line-height:1.45}',
'#nyeCard .nyeLinks{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.75rem}',
'#nyeCard .nyeLinks a{flex:1 1 130px;text-align:center;padding:.65rem .5rem;border-radius:999px;background:#ff69b4;color:#160a16;font-weight:900;text-decoration:none}',
'#nyeCard .nyeLinks a.nyeAlt{background:transparent;color:#00f7e0;border:1.5px solid #00f7e0}',
'#nyeCard .nyeCheck{display:flex;gap:.6rem;align-items:flex-start;background:rgba(255,255,255,.07);border-radius:14px;padding:.6rem .7rem;margin:.45rem 0;cursor:pointer;line-height:1.4}',
'#nyeCard .nyeCheck input{width:1.25rem;height:1.25rem;accent-color:#ff69b4;flex:0 0 auto;margin-top:.1rem}',
'#nyeCard .nyeSteps{display:grid;gap:.45rem;margin:.4rem 0}',
'#nyeCard .nyeStep{display:flex;gap:.65rem;background:rgba(255,255,255,.07);border-radius:14px;padding:.8rem;line-height:1.5;font-size:1.05rem}',
'#nyeCard .nyeStep i{font-style:normal;flex:0 0 auto;width:1.7rem;height:1.7rem;border-radius:50%;background:#00f7e0;color:#160a16;font-weight:900;display:grid;place-items:center}',
'#nyeCard .nyeTimer{font-size:1.5rem;font-weight:900;color:#ffb3d9;font-variant-numeric:tabular-nums;margin:.3rem 0}',
'#nyeCard .nyeQuick{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin:.9rem 0 .2rem}','#nyeCard .nyeQuick button{border:1.5px solid rgba(0,247,224,.7);background:rgba(0,247,224,.12);color:#fff;border-radius:18px;padding:.8rem .6rem;font-weight:900;font-size:1.05rem;cursor:pointer;min-height:58px;line-height:1.25}','#nyeCard .nyeQuick button span{display:block;font-size:.82rem;font-weight:700;color:#b8fff6;margin-top:.2rem}','#nyeCard .nyeQuick button.nyeHelp{border-color:#ff69b4;background:rgba(255,105,180,.2)}','#nyeCard .nyeQuick button.nyeHelp span{color:#ffd3e8}','#nyeCard .nyeNav{position:sticky;top:76px;z-index:5;display:flex;gap:.45rem;overflow-x:auto;padding:.55rem .1rem;margin:.7rem -.2rem .2rem;background:#160a16;border:1px solid rgba(255,105,180,.55);border-radius:999px;scrollbar-width:none}','#nyeCard .nyeNav::-webkit-scrollbar{display:none}','#nyeCard .nyeNav button{flex:0 0 auto;border:1.5px solid rgba(255,255,255,.45);background:transparent;color:#fff;border-radius:999px;padding:.6rem .9rem;font-weight:900;font-size:.95rem;cursor:pointer;min-height:48px}','#nyeCard .nyeNav button[aria-current="true"]{background:#00f7e0;color:#160a16;border-color:#00f7e0}','#nyeCard .nyeProg{margin:.8rem 0 .2rem;background:rgba(255,255,255,.08);border-radius:16px;padding:.75rem .85rem}','#nyeCard .nyeProgLab{display:flex;justify-content:space-between;font-weight:900;font-size:1rem;margin-bottom:.45rem}','#nyeCard .nyeProgBar{height:14px;border-radius:999px;background:rgba(255,255,255,.16);overflow:hidden}','#nyeCard .nyeProgFill{height:100%;width:0%;border-radius:999px;background:linear-gradient(90deg,#00f7e0,#ff69b4);transition:width .35s ease}','#nyeCard .nyeSub{display:block;font-size:.88rem;font-weight:700;color:#e8d8f0;margin-top:.15rem}','#nyeCard .nyeTime{display:inline-block;background:#ff69b4;color:#160a16;font-weight:900;border-radius:999px;padding:.15rem .6rem;font-size:.9rem;margin:.25rem 0}','#nyeCard .nyeRaverGrid{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin:.6rem 0}',
'#nyeCard .nyeRaver{background:rgba(255,255,255,.08);border:1px solid rgba(0,247,224,.42);border-radius:16px;padding:.75rem;font-size:.98rem;line-height:1.38}',
'#nyeCard .nyeRaver b{display:block;color:#b8fff6;font-size:1.02rem;margin-bottom:.2rem}',
'#nyeCard .nyeRaver.hot{border-color:rgba(255,105,180,.75);background:rgba(255,105,180,.12)}',
'@media (prefers-reduced-motion:reduce){#nyeCard .nyeProgFill{transition:none}}','#nyeCard .nyeConfetti{position:absolute;inset:0;pointer-events:none;overflow:hidden}',
'#nyeCard .nyeConfetti i{position:absolute;top:-12px;width:7px;height:11px;border-radius:2px;animation:nyeFall 2.6s ease-in forwards}',
'@keyframes nyeFall{to{transform:translateY(560px) rotate(560deg);opacity:0}}',
'#nyeCard .nyeRaverGrid{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin:.6rem 0}',
'#nyeCard .nyeRaver{background:rgba(255,255,255,.08);border:1px solid rgba(0,247,224,.42);border-radius:16px;padding:.75rem;font-size:.98rem;line-height:1.38}',
'#nyeCard .nyeRaver b{display:block;color:#b8fff6;font-size:1.02rem;margin-bottom:.2rem}',
'#nyeCard .nyeRaver.hot{border-color:rgba(255,105,180,.75);background:rgba(255,105,180,.12)}',
'#nyeCard{background-size:220% 220%;animation:nyeGradientDrift 14s ease-in-out infinite alternate}',
'#nyeCard .nyeStars{animation:nyeTwinkle 5.5s ease-in-out infinite alternate}',
'#nyeCard .nyeCount b{animation:nyeCountPulse 2.8s ease-in-out infinite}',
'#nyeCard .nyeLogo{animation:nyeLogoFloat 6s ease-in-out infinite}',
'@keyframes nyeGradientDrift{from{background-position:0% 50%}to{background-position:100% 50%}}',
'@keyframes nyeTwinkle{from{opacity:.28;transform:translateY(0)}to{opacity:.62;transform:translateY(-4px)}}',
'@keyframes nyeCountPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}',
'@keyframes nyeLogoFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@media (prefers-reduced-motion:reduce){#nyeCard .nyeConfetti{display:none}#nyeCard,#nyeCard .nyeStars,#nyeCard .nyeCount b,#nyeCard .nyeLogo{animation:none!important;transition:none!important;scroll-behavior:auto!important}}',
'@media (max-width:420px){#nyeCard h2{font-size:1.55rem}#nyeCard .nyeLogo{width:48px;height:48px}#nyeCard .nyeChip b{font-size:1.05rem}}'
,
'#nyeCard{width:calc(100% - .8rem);margin:.45rem auto;border-radius:18px;padding:1.5px;box-shadow:0 6px 20px rgba(0,0,0,.5)}',
'#nyeCard .nyeIn{border-radius:16.5px;padding:.55rem .65rem}',
'#nyeCard .nyeStars{font-size:.6rem;letter-spacing:1.6rem;line-height:1.7rem;border-radius:16.5px}',
'#nyeCard .nyeHead{gap:.5rem}',
'#nyeCard .nyeLogo{width:34px;height:34px}',
'#nyeCard .nyeHeadTxt{flex:1 1 auto;min-width:0}',
'#nyeCard .nyeEyebrow{font-size:.58rem;letter-spacing:.1em;white-space:nowrap}',
'#nyeCard h2{font-size:1.02rem;line-height:1.12;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#nyeCard .nyeCountMini{flex:0 0 auto;text-align:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,105,180,.65);border-radius:12px;padding:.28rem .45rem;font-weight:900;font-size:.92rem;font-variant-numeric:tabular-nums;line-height:1.1;animation:nyeCountPulse 2.8s ease-in-out infinite}',
'#nyeCard .nyeCountMini small{display:block;font-size:.55rem;letter-spacing:.08em;text-transform:uppercase;color:#b8fff6;font-weight:800}',
'#nyeCard .nyeToggle{width:auto;flex:0 0 auto;margin:0;padding:.5rem .8rem;font-size:.92rem;min-height:44px;box-shadow:0 4px 12px rgba(224,64,251,.4)}',
'#nyeCard .nyeTag{margin:.55rem 0 .1rem;font-size:.95rem;line-height:1.35}',
'#nyeCard .nyeQuick{gap:.4rem;margin:.55rem 0 .1rem}',
'#nyeCard .nyeQuick button{border-radius:14px;padding:.5rem .4rem;font-size:.92rem;min-height:50px;line-height:1.2}',
'#nyeCard .nyeQuick button span{font-size:.72rem;margin-top:.1rem}',
'#nyeCard .nyeNav{gap:.35rem;padding:.35rem .35rem;margin:.45rem -.1rem .1rem}',
'#nyeCard .nyeNav button{padding:.4rem .65rem;font-size:.85rem;min-height:38px}',
'#nyeCard .nyeProg{margin:.5rem 0 .1rem;border-radius:13px;padding:.5rem .65rem}',
'#nyeCard .nyeProgLab{font-size:.9rem;margin-bottom:.3rem}',
'#nyeCard .nyeProgBar{height:10px}',
'#nyeCard .nyeChips{gap:.4rem;margin:.5rem 0 .25rem}',
'#nyeCard .nyeChip{border-radius:13px;padding:.4rem .3rem}',
'#nyeCard .nyeChip b{font-size:1.12rem}',
'#nyeCard .nyeChip span{font-size:.76rem;line-height:1.25}',
'#nyeCard .nyePillBtn{padding:.42rem .7rem;min-height:40px;margin:.18rem .18rem .18rem 0;font-size:.9rem}',
'#nyeCard details{margin:.38rem 0;border-radius:14px}',
'#nyeCard summary{padding:.62rem .75rem;font-size:1rem;min-height:48px}',
'#nyeCard .nyeSub{font-size:.78rem;margin-top:.05rem}',
'#nyeCard .nyeBody{padding:0 .65rem .65rem}',
'#nyeCard p{margin:.32rem 0;line-height:1.42;font-size:.95rem}',
'#nyeCard ul{margin:.25rem 0 .25rem 1.05rem;line-height:1.45;font-size:.95rem}',
'#nyeCard .nyeVenue{border-radius:13px;padding:.6rem .65rem;margin:.45rem 0;font-size:.94rem;line-height:1.42}',
'#nyeCard .nyeVenue b{font-size:1.05rem}',
'#nyeCard .nyePark{font-size:.88rem;margin-top:.25rem}',
'#nyeCard .nyeTime{font-size:.82rem;padding:.1rem .5rem;margin:.18rem 0}',
'#nyeCard .nyeAlert{margin:.5rem 0 0;border-radius:14px;padding:.6rem .65rem;line-height:1.42;font-size:.95rem}',
'#nyeCard .nyeFine{font-size:.84rem;line-height:1.38}',
'#nyeCard .nyeLinks{gap:.4rem;margin-top:.5rem}',
'#nyeCard .nyeLinks a{flex:1 1 110px;padding:.48rem .4rem;font-size:.9rem}',
'#nyeCard .nyeCheck{gap:.5rem;border-radius:12px;padding:.45rem .55rem;margin:.32rem 0;line-height:1.35;font-size:.95rem}',
'#nyeCard .nyeSteps{gap:.35rem;margin:.3rem 0}',
'#nyeCard .nyeStep{gap:.55rem;border-radius:12px;padding:.55rem;line-height:1.42;font-size:.95rem}',
'#nyeCard .nyeStep i{width:1.45rem;height:1.45rem;font-size:.9rem}',
'#nyeCard .nyeTimer{font-size:1.25rem;margin:.2rem 0}',
'#nyeCard .nyeRaverGrid{gap:.4rem;margin:.45rem 0}',
'#nyeCard .nyeRaver{border-radius:13px;padding:.55rem;font-size:.88rem;line-height:1.34}',
'#nyeCard .nyeRaver b{font-size:.94rem;margin-bottom:.12rem}',
'@media (prefers-reduced-motion:reduce){#nyeCard .nyeCountMini{animation:none!important}}',
'@media (max-width:420px){#nyeCard h2{font-size:.98rem}#nyeCard .nyeLogo{width:32px;height:32px}#nyeCard .nyeChip b{font-size:1rem}}',
'#nyeCard{border-radius:999px;transition:border-radius .3s ease}',
'#nyeCard .nyeIn{border-radius:999px;transition:border-radius .3s ease}',
'#nyeCard .nyeStars{border-radius:999px}',
'#nyeCard.nyeOpen{border-radius:22px}',
'#nyeCard.nyeOpen .nyeIn{border-radius:20.5px}',
'#nyeCard.nyeOpen .nyeStars{border-radius:20.5px}',
'@media (prefers-reduced-motion:reduce){#nyeCard,#nyeCard .nyeIn{transition:none}}',
/* Rounded ticket stub shape */
'#nyeCard{border-radius:24px}',
'#nyeCard .nyeIn{border-radius:22.5px;padding:.55rem .85rem .5rem}',
'#nyeCard .nyeStars{border-radius:22.5px}',
'#nyeCard.nyeOpen{border-radius:24px}',
'#nyeCard.nyeOpen .nyeIn{border-radius:22.5px}',
'#nyeCard .nyeLogo{width:32px;height:32px}',
'#nyeCard .nyeEyebrow{color:#ff9a7a;font-size:.64rem;letter-spacing:.14em}',
'#nyeCard h2{font-size:1rem;letter-spacing:-.01em}',
'#nyeCard .nyeToggle{border-radius:18px;padding:.55rem .9rem;min-height:48px}',
'#nyeCard .nyePerf{position:relative;border-top:2px dashed rgba(255,255,255,.45);margin:.45rem -.85rem .4rem}',
'#nyeCard .nyePerf::before,#nyeCard .nyePerf::after{content:"";position:absolute;top:-12px;width:22px;height:22px;border-radius:50%;background:#0e0a10;box-shadow:inset 0 0 0 1.5px rgba(255,105,180,.35)}',
'#nyeCard .nyePerf::before{left:-11px}',
'#nyeCard .nyePerf::after{right:-11px}',
'#nyeCard .nyeStub{display:flex;align-items:center;gap:.6rem;position:relative}',
'#nyeCard .nyeCountMini{background:transparent;border:0;padding:0;text-align:left;font-size:1.08rem;color:#fff;white-space:nowrap}',
'#nyeCard .nyeCountMini small{display:inline;font-size:.72rem;color:#b8fff6;margin-left:.35rem}',
'#nyeCard .nyeStubTxt{font-size:.84rem;line-height:1.3;color:#f3e8ff}',
'#nyeCard .nyeStubTxt b{color:#ffb3d9}',
/* Subtle fireworks, transform and opacity only */
'#nyeCard .nyeFireworks{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:22.5px;z-index:6}',
'#nyeCard .nyeFireworks i{position:absolute;width:5px;height:5px;border-radius:50%;opacity:0;animation:nyeBurst 1.25s ease-out forwards}',
'@keyframes nyeBurst{0%{transform:translate(0,0) scale(1);opacity:1}70%{opacity:.85}100%{transform:translate(var(--dx),var(--dy)) scale(.35);opacity:0}}',
'@media (prefers-reduced-motion:reduce){#nyeCard .nyeFireworks{display:none}}',
'@media (max-width:380px){#nyeCard h2{font-size:1.05rem}#nyeCard .nyeStubTxt{display:none}}',
/* Modest bigger ticket, Dec 30 late revision. Header and stub only, body content unchanged. */
'#nyeCard{margin:.65rem auto;border-radius:26px}',
'#nyeCard .nyeIn{border-radius:24.5px;padding:.8rem 1rem .75rem}',
'#nyeCard .nyeStars{border-radius:24.5px}',
'#nyeCard.nyeOpen{border-radius:26px}',
'#nyeCard.nyeOpen .nyeIn{border-radius:24.5px}',
'#nyeCard .nyeHead{gap:.55rem}',
'#nyeCard .nyeLogo{width:36px;height:36px}',
'#nyeCard .nyeEyebrow{font-size:.7rem}',
'#nyeCard h2{font-size:1.01rem;line-height:1.15;letter-spacing:-.04em}',
'#nyeCard .nyeToggle{padding:.6rem .75rem;min-height:52px;width:5.6rem;text-align:center;font-size:.96rem;border-radius:20px}',
'#nyeCard .nyePerf{margin:.6rem -1rem .55rem}',
'#nyeCard .nyeCountMini{font-size:1.24rem}',
'#nyeCard .nyeCountMini small{font-size:.78rem}',
'#nyeCard .nyeStubTxt{font-size:.92rem}',
'#nyeCard .nyeFireworks{border-radius:24.5px}',
'@media (max-width:380px){#nyeCard h2{font-size:1.08rem}#nyeCard .nyeLogo{width:38px;height:38px}#nyeCard .nyeStubTxt{display:none}}',
/* Narrower page containers, venues and overdose: title wraps whole, stub line hides, height stays modest. */
'#nyeCard.nyeNarrow .nyeIn{padding:.85rem .9rem .8rem}',
'#nyeCard.nyeNarrow .nyeLogo{width:34px;height:34px}',
'#nyeCard.nyeNarrow h2{font-size:1.04rem;white-space:normal;overflow:visible;text-overflow:clip;line-height:1.14}',
'#nyeCard.nyeNarrow .nyeToggle{padding:.6rem .75rem;min-height:52px}',
'#nyeCard.nyeNarrow .nyePerf{margin:.6rem -.9rem .55rem}',
'#nyeCard.nyeNarrow .nyeCountMini{font-size:1.2rem}',
'#nyeCard.nyeNarrow .nyeStubTxt{display:none}',
/* Live size, a bit smaller than audited preview, Dec 30 approval. */
'#nyeCard{margin:.55rem auto}',
'#nyeCard .nyeIn{padding:.62rem .85rem .58rem}',
'#nyeCard .nyeLogo{width:32px;height:32px}',
'#nyeCard .nyeEyebrow{font-size:.66rem}',
'#nyeCard h2{font-size:.98rem}',
'#nyeCard .nyeToggle{padding:.48rem .7rem;min-height:48px;width:5.3rem;font-size:.92rem}',
'#nyeCard .nyePerf{margin:.45rem -.85rem .42rem}',
'#nyeCard .nyeCountMini{font-size:1.12rem}',
'#nyeCard .nyeCountMini small{font-size:.72rem}',
'#nyeCard .nyeStubTxt{font-size:.86rem}',
'#nyeCard.nyeNarrow .nyeIn{padding:.68rem .8rem .62rem}',
'#nyeCard.nyeNarrow .nyeLogo{width:31px;height:31px}',
'#nyeCard.nyeNarrow h2{font-size:1rem}',
'#nyeCard.nyeNarrow .nyeToggle{padding:.48rem .7rem;min-height:48px}',
'#nyeCard.nyeNarrow .nyePerf{margin:.45rem -.8rem .42rem}',
'#nyeCard.nyeNarrow .nyeCountMini{font-size:1.1rem}',
'@media (max-width:380px){#nyeCard h2{font-size:1.02rem}#nyeCard .nyeLogo{width:33px;height:33px}}',

/* Two stubs, less hearts, shorter. Maddi Dec 30 revision preview. */
'#nyeCard .nyeIn{padding:.55rem .7rem .5rem}',
'#nyeCard .nyeHead{gap:.5rem}',
'#nyeCard .nyeLogo{width:32px;height:32px}',
'#nyeCard h2{font-size:1.02rem}',
'#nyeCard .nyeEyebrow{font-size:.58rem}',
'#nyeCard .nyeToggle{padding:.45rem .8rem;min-height:44px;font-size:.92rem;border-radius:16px;width:auto}',
'#nyeCard .nyePerf{display:none}',
'#nyeCard .nyeTwoStubs{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:.4rem;position:relative;border:1.5px dashed rgba(255,255,255,.4);border-radius:16px;overflow:hidden}',
'#nyeCard .nyeStubBtn{appearance:none;border:0;background:rgba(255,255,255,.06);color:#fff;text-align:left;padding:.38rem .55rem;cursor:pointer;font-family:inherit;min-height:52px;position:relative}',
'#nyeCard .nyeStubBtn:first-child{border-right:2px dashed rgba(255,255,255,.45)}',
'#nyeCard .nyeStubBtn::before,#nyeCard .nyeStubBtn::after{content:"";position:absolute;width:16px;height:16px;border-radius:50%;background:#160a16;top:-8px}',
'#nyeCard .nyeStubBtn:first-child::before{right:-9px}#nyeCard .nyeStubBtn:first-child::after{right:-9px;top:auto;bottom:-8px}',
'#nyeCard .nyeStubBtn b{display:block;font-size:.92rem;line-height:1.2;color:#ffb3d9}',
'#nyeCard .nyeStubBtn span{display:block;font-size:.78rem;line-height:1.3;color:#f3e8ff;margin-top:.15rem}',
'#nyeCard .nyeStubBtn .nyeCountMini{display:block;white-space:nowrap;font-size:.98rem;color:#00f7e0;font-weight:900;margin-top:.15rem}',
'#nyeCard .nyeStubBtn .nyeCountMini span{display:inline;font-size:.98rem;color:#00f7e0;margin:0}',
'#nyeCard .nyeStubBtn .nyeCountMini small{display:inline;font-size:.68rem;color:#b8fff6;text-transform:uppercase;letter-spacing:.06em}',
'#nyeCard .nyeStubBtn:focus-visible{outline:3px solid #00f7e0;outline-offset:-3px}',
'#nyeCard .nyeTag{font-size:.92rem;margin:.5rem 0 .1rem;line-height:1.35}',
'#nyeCard .nyeQuick{display:none}',
'#nyeCard .nyeProg{display:none}',
'#nyeCard .nyeNav{margin:.45rem -.1rem .1rem;padding:.3rem}',
'#nyeCard .nyeNav button{min-height:36px;padding:.35rem .6rem;font-size:.82rem}',
'#nyeCard .nyeChips{margin:.45rem 0 .2rem;gap:.35rem}',
'#nyeCard .nyeChip{padding:.35rem .25rem}',
'#nyeCard details{margin:.32rem 0}',
'#nyeCard summary{padding:.52rem .7rem;min-height:44px;font-size:.96rem}',
'#nyeCard .nyeBody{padding:0 .6rem .55rem}',
'#nyeCard p,#nyeCard ul{font-size:.92rem;line-height:1.4}',
'#nyeCard .nyeVenue{padding:.5rem .6rem;margin:.4rem 0;font-size:.9rem;line-height:1.38}',
'#nyeCard .nyeRaver{padding:.45rem;font-size:.84rem;line-height:1.3}',
'#nyeCard .nyeRaverGrid{gap:.35rem;margin:.4rem 0}',
'#nyeCard .nyeCheck{padding:.4rem .5rem;margin:.28rem 0;font-size:.92rem}',
'#nyeCard .nyeStep{padding:.45rem;font-size:.92rem;line-height:1.38}',
'#nyeCard.nyeNarrow .nyeIn{padding:.55rem .65rem .5rem}',
'#nyeCard.nyeNarrow h2{font-size:.92rem;white-space:nowrap}',
'#nyeCard.nyeNarrow .nyeStubBtn{padding:.35rem .45rem}',
'#nyeCard.nyeNarrow .nyeStubBtn b{font-size:.84rem}',
'#nyeCard.nyeNarrow .nyeStubBtn span{font-size:.7rem}',
'#nyeCard.nyeNarrow .nyeStubBtn .nyeCountMini,#nyeCard.nyeNarrow .nyeStubBtn .nyeCountMini span{font-size:.86rem}',
'@media (max-width:380px){#nyeCard .nyeStubBtn span{font-size:.74rem}#nyeCard h2{font-size:.96rem}}',
'#nyeCard .nyeTabs{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem;margin:.45rem 0 .3rem;position:sticky;top:76px;z-index:5;background:#160a16;padding:.35rem;border:1px solid rgba(255,105,180,.55);border-radius:18px}',
'#nyeCard .nyeTabs button{border:1.5px solid rgba(255,255,255,.45);background:transparent;color:#fff;border-radius:14px;padding:.55rem .2rem;font-weight:900;font-size:.92rem;cursor:pointer;min-height:52px;line-height:1.15}',
'#nyeCard .nyeTabs button small{display:block;font-size:.68rem;font-weight:700;color:#b8fff6;margin-top:.12rem}',
'#nyeCard .nyeTabs button[aria-current="true"]{background:#00f7e0;color:#160a16;border-color:#00f7e0}',
'#nyeCard .nyeTabs button[aria-current="true"] small{color:#160a16}',
'#nyeCard .nyeCrumb{display:flex;justify-content:space-between;align-items:center;gap:.5rem;font-size:.84rem;color:#e8d8f0;margin:.25rem 0 .1rem}',
'#nyeCard .nyeCrumb b{color:#ffb3d9}',
'#nyeCard .nyeBackTop{border:1.5px solid #00f7e0;background:transparent;color:#b8fff6;border-radius:999px;padding:.45rem .75rem;font-weight:800;min-height:44px;cursor:pointer;font-size:.88rem}',
'#nyeCard .nyeTagRow{display:flex;gap:.5rem;align-items:flex-start;justify-content:space-between}',
'#nyeCard .nyeTagRow .nyeTag{flex:1 1 auto}',
'#nyeCard .nyeSparkWrap{position:relative;flex:0 0 auto;margin-top:.45rem}',
'#nyeCard #nyeSparkle{margin:0;min-height:48px;padding:.5rem .75rem}',
'#nyeCard .nyeConfettiLocal{position:absolute;right:0;top:0;width:120px;height:90px;pointer-events:none;overflow:visible;z-index:7}',
'#nyeCard .nyeConfettiLocal i{position:absolute;right:18px;top:10px;width:6px;height:9px;border-radius:2px;opacity:0;animation:nyeLocalFall 1.4s ease-out forwards}',
'@keyframes nyeLocalFall{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--lx),var(--ly)) rotate(320deg);opacity:0}}',
'#nyeCard .nyeRideGrid{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;margin:.5rem 0}',
'#nyeCard .nyeRideCard{background:rgba(255,255,255,.08);border:1px solid rgba(0,247,224,.42);border-radius:14px;padding:.55rem;font-size:.88rem;line-height:1.36}',
'#nyeCard .nyeRideCard b{display:block;color:#b8fff6;font-size:.94rem;margin-bottom:.15rem}',
'#nyeCard .nyeRideCard a{color:#00f7e0;font-weight:800}',
'#nyeCard .nyeRideCard.hot{border-color:rgba(255,105,180,.75);background:rgba(255,105,180,.12)}',
'@media (prefers-reduced-motion:reduce){#nyeCard .nyeConfettiLocal{display:none}}',
'@media (max-width:380px){#nyeCard .nyeTabs button{font-size:.84rem}#nyeCard .nyeRideGrid{grid-template-columns:1fr}}',
/* New Yearsy gold silver midnight layer */
'#nyeCard .nyeEyebrow{color:#ffd166}',
'#nyeCard .nyeYear{display:inline-block;margin-left:.4rem;padding:.08rem .45rem;border-radius:999px;background:linear-gradient(90deg,#ffd166,#f5f5f5,#c0c0c0);color:#160a16;font-weight:900;letter-spacing:.08em}',
'#nyeCard h2{background:linear-gradient(90deg,#ffffff,#ffe9a8 45%,#e8e8e8);-webkit-background-clip:text;background-clip:text;color:transparent}',
'#nyeCard .nyeStubBtn b{display:flex;align-items:center;gap:.3rem}',
'#nyeCard .nyeClock{display:inline-grid;flex:0 0 auto;place-items:center;width:1.12rem;height:1.12rem;border-radius:50%;border:2px solid #ffd166;background:radial-gradient(circle at center,#fff8dc 0 12%,#2a1844 13%);color:#ffd166;font-size:.78rem;vertical-align:-.28rem;margin-right:.3rem;box-shadow:0 0 10px rgba(255,209,102,.55)}',
'#nyeCard .nyeBallDrop{position:absolute;right:10px;top:2px;width:14px;height:52px;pointer-events:none;z-index:3}',
'#nyeCard .nyeBallDrop::before{content:"";position:absolute;left:50%;top:0;width:2px;height:34px;background:repeating-linear-gradient(#c0c0c0 0 3px,transparent 3px 6px);transform:translateX(-50%)}',
'#nyeCard .nyeBall{position:absolute;left:50%;top:30px;width:14px;height:14px;border-radius:50%;transform:translateX(-50%);background:radial-gradient(circle at 35% 30%,#ffffff,#ffd166 38%,#ff69b4 72%,#e040fb);box-shadow:0 0 12px rgba(255,209,102,.9),0 0 20px rgba(255,105,180,.55);animation:nyeBallDrop 5s ease-in-out infinite alternate}',
'@keyframes nyeBallDrop{from{top:18px}to{top:36px}}',
'#nyeCard .nyeSkyline{height:12px;margin:.35rem -.2rem 0;opacity:.95;background:linear-gradient(#ffd166,#ffd166) 4% 100%/8px 10px no-repeat,linear-gradient(#c0c0c0,#c0c0c0) 12% 100%/6px 14px no-repeat,linear-gradient(#00f7e0,#00f7e0) 22% 100%/10px 8px no-repeat,linear-gradient(#ff69b4,#ff69b4) 34% 100%/7px 16px no-repeat,linear-gradient(#ffd166,#ffd166) 47% 100%/9px 11px no-repeat,linear-gradient(#e8e8e8,#e8e8e8) 58% 100%/6px 15px no-repeat,linear-gradient(#e040fb,#e040fb) 69% 100%/10px 9px no-repeat,linear-gradient(#ffd166,#ffd166) 80% 100%/7px 13px no-repeat,linear-gradient(#c0c0c0,#c0c0c0) 91% 100%/8px 10px no-repeat;filter:drop-shadow(0 0 5px rgba(255,209,102,.45))}',
'#nyeCard .nyeSkylineLab{display:flex;justify-content:space-between;font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:#ffe9a8;margin-top:.12rem}',
'@media (prefers-reduced-motion:reduce){#nyeCard .nyeBall{animation:none}}',
/* Trim title, bit smaller. Maddi Dec 30 late revision preview. */
'#nyeCard .nyeIn{padding:.45rem .6rem .42rem}',
'#nyeCard .nyeHead{gap:.42rem}',
'#nyeCard .nyeLogo{width:27px;height:27px}',
'#nyeCard h2{font-size:.97rem;line-height:1.12}',
'#nyeCard .nyeEyebrow{font-size:.56rem;letter-spacing:.11em}',
'#nyeCard .nyeYear{margin-left:.32rem;padding:.05rem .38rem}',
'#nyeCard .nyeToggle{padding:.36rem .68rem;min-height:40px;font-size:.88rem;border-radius:14px}',
'#nyeCard .nyeTwoStubs{margin-top:.32rem;border-radius:14px}',
'#nyeCard .nyeStubBtn{padding:.3rem .5rem;min-height:44px}',
'#nyeCard .nyeStubBtn b{font-size:.88rem}',
'#nyeCard .nyeStubBtn span{font-size:.74rem;line-height:1.24;margin-top:.1rem}',
'#nyeCard .nyeStubBtn .nyeCountMini,#nyeCard .nyeStubBtn .nyeCountMini span{font-size:.93rem}',
'#nyeCard .nyeBallDrop{right:7px;height:42px}',
'#nyeCard .nyeBall{width:11px;height:11px;top:24px}',
'#nyeCard .nyeSkyline{display:none}',
'#nyeCard .nyeSkylineLab{display:none}',
'#nyeCard .nyeTagRow{justify-content:flex-end;margin-top:.3rem}',
'#nyeCard .nyeSparkWrap{margin-top:0}',
'#nyeCard #nyeSparkle{min-height:40px;padding:.4rem .65rem;font-size:.86rem}',
'#nyeCard .nyeConfettiLocal{width:190px;height:130px}',
'#nyeCard .nyeConfettiLocal i{width:7px;height:11px;animation-duration:1.9s}',
'#nyeCard .nyeFireworks i{width:6px;height:6px;animation-duration:1.65s}',
'#nyeCard.nyeNarrow .nyeIn{padding:.45rem .55rem .42rem}',
'#nyeCard.nyeNarrow h2{font-size:.88rem}',
'#nyeCard.nyeNarrow .nyeStubBtn{padding:.28rem .42rem}',
'#nyeCard.nyeNarrow .nyeStubBtn b{font-size:.8rem}',
'#nyeCard.nyeNarrow .nyeStubBtn span{font-size:.68rem}',
'#nyeCard.nyeNarrow .nyeStubBtn .nyeCountMini,#nyeCard.nyeNarrow .nyeStubBtn .nyeCountMini span{font-size:.82rem}',
'@media (max-width:380px){#nyeCard h2{font-size:.92rem}#nyeCard .nyeStubBtn span{font-size:.7rem}}'



].join('');
document.head.appendChild(s);
var card=document.createElement('section');card.id='nyeCard';card.setAttribute('aria-label','New Year night safety');
card.innerHTML=
'<div class="nyeIn"><div class="nyeStars" aria-hidden="true">✦ · ✦ · ✦ · ✦<br>· ✦ · ✦ · ✦ ·</div>'+
'<div class="nyeHead"><img class="nyeLogo" src="images/logo-small.svg" alt="" onerror="this.remove()"><div class="nyeHeadTxt"><p class="nyeEyebrow">Dec 31<span class="nyeYear">2027</span></p><h2>New Year\u2019s Eve, Twin Cities</h2></div>'+
'<button type="button" class="nyeToggle" id="nyeToggle" aria-expanded="false" aria-controls="nyeExpand">Open</button></div>'+
'<div class="nyeTwoStubs"><span class="nyeBallDrop" aria-hidden="true"><span class="nyeBall"></span></span>'+
'<button type="button" class="nyeStubBtn" data-go="nyeSecVenues" aria-label="Open venues and weather"><b><span class="nyeClock" aria-hidden="true">◷</span>Tonight</b><span class="nyeCountMini" role="timer" aria-label="Countdown to midnight Minneapolis time"><span id="nyeH">--</span>:<span id="nyeM">--</span>:<span id="nyeS">--</span> <small id="nyeCountLab">to midnight</small></span></button>'+
'<button type="button" class="nyeStubBtn" data-go="nyeSecRide" aria-label="Open ride home and safety"><b>✦ Get home safe</b><span>ride · buddy · safety</span></button></div>'+
'<div class="nyeBodyWrap" id="nyeExpand" hidden>'+
'<div class="nyeTagRow"><span class="nyeSparkWrap"><button type="button" class="nyePillBtn" id="nyeSparkle" aria-label="Confetti">Confetti ✦</button></span></div>'+
'<nav class="nyeTabs" aria-label="Night plan tabs">'+
'<button type="button" data-go="nyeSecWeather" data-crumb="Tonight">Tonight<small>weather · venues</small></button>'+
'<button type="button" data-go="nyeSecRide" data-crumb="Ride">Ride<small>get home</small></button>'+
'<button type="button" data-go="nyeSecHelp" data-crumb="Safety">Safety<small>spiking · help</small></button>'+
'<button type="button" data-go="nyeSecRaver" data-crumb="Raver">Raver<small>guide essentials</small></button></nav>'+
'<p class="nyeCrumb"><span>Night plan › <b id="nyeCrumbNow">Tonight</b></span><button type="button" class="nyeBackTop" id="nyeBackTop">Back to top ↑</button></p>'+
'<div class="nyeChips" id="nyeSecWeather" aria-label="Weather">'+
'<div class="nyeChip"><b>38°</b><span>Thu high<br>freezing fog early, partly sunny</span></div>'+
'<div class="nyeChip"><b>28°</b><span>Thu night low<br>mostly cloudy</span></div>'+
'<div class="nyeChip"><b>38°</b><span>Jan 1 high<br>partly sunny</span></div></div>'+
'<button type="button" class="nyePillBtn" id="nyeCoat" aria-expanded="false" aria-controls="nyeCoatTip">Coat check ✦</button>'+
'<p class="nyeFine" id="nyeCoatTip" hidden>Outfit hint for 28°: real warm coat for the walk and the line, layers you can shed inside, closed shoes with grip, hat and gloves in a pocket. Use care early Thursday where freezing fog is present, since slick spots can form on untreated surfaces. National Weather Service Twin Cities forecast issued Dec 30 at 3:21 PM Central: Thursday areas of freezing fog early, then partly sunny, high near 38. Thursday night mostly cloudy, low around 28. Friday Jan 1 partly sunny, high near 38.</p>'+
'<details id="nyeSecVenues"><summary><span>✦ Who is playing where<span class="nyeSub">Five spots, times, parking, checked Dec 30</span></span></summary><div class="nyeBody">'+
'<div role="group" aria-label="Filter venues by vibe">'+
'<button type="button" class="nyePillBtn nyeFilter" data-vibe="all" aria-pressed="true">All</button>'+
'<button type="button" class="nyePillBtn nyeFilter" data-vibe="bass" aria-pressed="false">Bass</button>'+
'<button type="button" class="nyePillBtn nyeFilter" data-vibe="house" aria-pressed="false">House and techno</button>'+
'<button type="button" class="nyePillBtn nyeFilter" data-vibe="dance" aria-pressed="false">Dance party</button>'+
'<button type="button" class="nyePillBtn nyeFilter" data-vibe="simshows" aria-pressed="false">SIMshows</button></div>'+
'<div class="nyeVenue" data-vibe="bass"><b>Skyway Theatre</b><br><span class="nyeTime">8 PM to 3 AM • 18 plus</span> 711 Hennepin Ave, Minneapolis<br>Featuring YOOKiE countdown set, All The Reason, No Signal set from REMK x FROSTTOP, Fieldz, and more.<br><span class="nyePark">Parking: venue has recommended Park and Shop Ramp or street parking. Check ramp hours, signs, and event pricing that night.</span></div>'+
'<div class="nyeVenue" data-vibe="house"><b>Fine Line</b><br><span class="nyeTime">9 PM • 18 plus</span> 318 North 1st Ave, Minneapolis<br>Final Drop house and techno, valid government ID. Lucky The Unfortunate countdown set, Just10, Ray Callahan, Omeba.<br><span class="nyePark">Parking: no official lot. Adjacent paid surface lot, metered street parking, nearest garage Ramp B.</span></div>'+
'<div class="nyeVenue" data-vibe="dance"><b>First Avenue</b><br><span class="nyeTime">9 PM • 18 plus</span> 701 North 1st Ave, Minneapolis<br>Back to the Future dance party. Transmission with DJ Jake Rudh.<br><span class="nyePark">Parking: no official lot. Surface lot at 1st Ave and 8th St, Mayo building underground ramp across 7th Street, A B C Ramps blocks away.</span></div>'+
'<div class="nyeVenue" data-vibe="dance simshows"><b>The Armory • SIMshows</b><br><span class="nyeTime">Doors 8:30 PM • Music 9 PM • 18 plus</span> 500 South 6th St, Minneapolis<br>GRYFFIN with Viperactive and Costa. Club balcony 21 plus, ID required for entry.<br><span class="nyePark">Parking: heated ramp in venue, enter 5th Ave South or 5th St, stay up to one hour after show. Accessible parking guidance conflicts on Armory pages. FAQ directs ADA parking to P1 only via 5th Street, with no ADA access from P2. Confirm before arrival. Coat check main lobby weather permitting, first come, up to 1,000 coats. Bag under 12 by 6 by 12 inches, searched, no backpacks, no camelbacks, refused bags cannot coat check. No reentry. Free water station near concessions, soft empty plastic bottle 16 oz or smaller, no cap or lid.</span></div>'+
'<div class="nyeVenue" data-vibe="bass simshows"><b>The Depths: Last Light • SIMshows afters</b><br><span class="nyeTime">1 AM to 6 AM early Jan 1 • 21 plus</span> Warehouse, location sent by email and socials night of show<br>After Gryffin at Armory. Lineup Interloop, Smileys, Leadfoot, Bern Higher, Recoop, Caiked Up, Shawn Who, Outdeep, Arkngel, Archives.<br><span class="nyePark">Parking available per SIMshows. Coat, bag, reentry rules not listed on official page checked Dec 30, check ticket email before heading out. Plan sober ride both ways, do not drive tired.</span></div>'+
'<p class="nyeFine">City operated Minneapolis metered spaces are free Friday Jan 1. That holiday rule does not automatically make Thursday Dec 31 night free. Read posted hours and restrictions at the space, watch for possible event rates, and note Park Board, University of Minnesota, and private meters may differ. Screenshot your ramp level and street.</p>'+
'</div></details>'+
'<details id="nyeSecRide"><summary><span>✦ Ride home plan and resources<span class="nyeSub">Transit, rideshare, taxi, backup</span></span></summary><div class="nyeBody">'+
'<div class="nyeRideGrid">'+
'<div class="nyeRideCard"><b>✦ Metro Transit</b>Regular weekday service Thu Dec 31. Holiday schedules Fri Jan 1. Holiday notice checked Dec 30 has no free ride offer, plan to pay unless Metro Transit announces otherwise. Check your exact last trip before doors. <a href="https://www.metrotransit.org/contact-us">Metro Transit contact and trip help</a></div>'+
'<div class="nyeRideCard"><b>✦ Transit numbers</b>Info <a href="tel:+16123733333">612-373-3333</a>, Transit Information Center open Dec 31, 6:30 AM to 8 PM, closed Jan 1. Text trip questions <a href="sms:+16124441161">612-444-1161</a>. Text for Safety on transit <a href="sms:+16129000411">612-900-0411</a>, anytime, include location and route or vehicle number. Emergency still 911.</div>'+
'<div class="nyeRideCard"><b>✦ Rideshare pickup</b>Wait inside or in a lit public spot. Match plate, car, driver photo. Ask driver to say your name. Use PIN if offered. Share trip with a trusted person. Sit in back when you can, buckle up. Wrong car or wrong feeling: do not get in, cancel, reorder.</div>'+
'<div class="nyeRideCard"><b>✦ Sober driver and backup</b>Name the sober driver before anyone starts, no renegotiating later. Backup: second app, taxi, or a friend who agreed ahead to be the emergency call. Very intoxicated friend: ride with them or hand them to a trusted sober person staying with them, never a stranger car alone.</div>'+
'<div class="nyeRideCard"><b>✦ Taxi option</b>Use a licensed cab or ask venue staff to call one. Confirm meter or fare before setting off. Compare taxi with both rideshare apps at surge time, scheduled rides booked earlier can beat bar close rush. Save a taxi number in your phone before doors.</div>'+
'<div class="nyeRideCard"><b>✦ Leave the car</b>If driving home is not clearly safe, leave it. Screenshot ramp level, street, and ticket. City operated Minneapolis meters free Jan 1, Dec 31 night not automatically free, read signs. Retrieve only sober and rested.</div>'+
'<div class="nyeRideCard"><b>✦ Buddy, meet spot, battery</b>Charge phone, cable and brick, screenshot ticket, pickup address, home cross street. Pick midnight reunion spot and dead phone meeting spot. Agree check in text when home.</div>'+
'<div class="nyeRideCard hot"><b>✦ Emergency</b><a href="tel:911">Call 911</a> for danger or medical trouble. Minnesota Text to 911 statewide if you cannot speak safely: text location and emergency in plain words, call if you can, text if you cannot. In app emergency help can share location.</div>'+
'</div>'+
'<div class="nyeLinks"><a href="ride-safety.html">Full ride safety guide</a><a class="nyeAlt" href="venues-guide.html">Venue guide</a><a class="nyeAlt" href="emergency.html">Emergency page</a></div>'+
'<p class="nyeFine">Walking the last stretch: lit streets, location shared with your person, stay on the phone if a stretch feels empty or wrong. Surge wait only somewhere safe and warm.</p>'+
'</div></details>'+

'<details id="nyeSecRaver"><summary><span>✦ Raver guide essentials<span class="nyeSub">Pace, protect, look out</span></span></summary><div class="nyeBody">'+
'<p><strong>From the Raver Survival Guide, shrunk for tonight.</strong> Tap a full page when you want more.</p>'+
'<div class="nyeRaverGrid">'+
'<div class="nyeRaver"><b>✦ Ears first</b>Earplugs in and fitted before loud music. Step back from speakers and take quiet breaks. Ringing or muffled hearing after is a warning sign.</div>'+
'<div class="nyeRaver"><b>✦ Water plus electrolytes</b>Sip water steady and do not force fluids. Eat before doors. During long sweating, add food or an electrolyte drink. If shaky, sit down, tell your buddy, and get medical help if it continues or worsens.</div>'+
'<div class="nyeRaver"><b>✦ Pace the night</b>Dance, chill, hydrate, breathe. Sit out a song. Feeling off means break now, not after this track.</div>'+
'<div class="nyeRaver hot"><b>✦ Overheating</b>Headache, nausea, dizziness, confusion, hot skin, heavy sweating, or sweating that stops can signal dangerous overheating. Stop dancing, move somewhere cooler, loosen or remove extra clothing, wet the skin, fan, and use cold wet cloths. Call 911 for confusion, seizure, fainting, vomiting, or hot dry skin. Do not give fluids to someone confused, vomiting, or unable to wake.</div>'+
'<div class="nyeRaver"><b>✦ PLUR plus consent</b>Peace, love, unity, respect in real life: ask before touch, photos, or kissing. No clear yes means no. If someone cannot answer and is in danger, get staff or medical help and move them only as needed for safety.</div>'+
'<div class="nyeRaver"><b>✦ Look out</b>Buddy check ins, share location with someone trusted, notice anyone isolated, crying, vomiting, or being led away.</div>'+
'<div class="nyeRaver hot"><b>✦ Test strip limits</b>A strip checks only its target substance in the sample tested. It can miss analogs and other substances, can give a false result, and does not measure amount or strength. A result is information, never a green light. Mixing substances raises risk, and alcohol adds risk.</div>'+
'<div class="nyeRaver"><b>✦ Phone plus meet spot</b>Charge before doors. Cable and brick, screenshot ticket and pickup address, pick a dead phone meeting spot and midnight reunion spot.</div>'+
'<div class="nyeRaver"><b>✦ Coat, gum, comfort</b>Warm coat for line and ride, layers inside, closed shoes with grip. Gum may feel helpful for dry mouth or jaw tension. Blister pads save feet.</div>'+
'<div class="nyeRaver"><b>✦ Safer sex</b>Use a new condom for each act. With latex condoms, use water based or silicone based lube. Consent can change or stop anytime. If a condom breaks or was not used, talk with a clinician promptly about STI testing timing, pregnancy prevention, and PEP. PEP must start within 72 hours after a possible HIV exposure.</div>'+
'<div class="nyeRaver"><b>✦ Aftercare landing</b>Water, electrolytes, gentle food, and sleep. Shower only when steady. Text your buddy tomorrow. Retrieve your car only when sober and rested. Vomiting, trouble waking, or slow breathing needs medical help, not sleep alone.</div>'+
'<div class="nyeRaver"><b>✦ Leave it better</b>Trash in bins, respect staff and space, ask before posting photos of people, blur faces if anyone is out of it.</div>'+
'</div>'+
'<div class="nyeLinks"><a href="health.html">Full raver guide</a><a class="nyeAlt" href="consent.html">Consent culture</a><a class="nyeAlt" href="test-strips.html">Test strips</a><a class="nyeAlt" href="polydrug.html">Mixing risks</a><a class="nyeAlt" href="aftercare.html">Aftercare</a></div>'+
'</div></details>'+
'<details id="nyeSecHelp"><summary><span>✦ Substance safety and spiking<span class="nyeSub">Short steps, serious stuff</span></span></summary><div class="nyeBody"><ul>'+
'<li>Eat, sip water, take breaks. Mixing substances raises risk, and alcohol adds risk. A test strip result is never a green light.</li>'+
'<li>Keep your drink in your hand. Watch it poured or opened yourself. Do not leave it and come back to it.</li>'+
'<li>Carry naloxone obtained from a pharmacy, clinic, or harm reduction program, and tell your buddy where it is.</li></ul>'+
'<p><strong>Spiking quick steps</strong></p><div class="nyeSteps">'+
'<div class="nyeStep"><i>1</i><span>Sudden dizziness, confusion, nausea, slurred speech, trouble staying awake, or feeling far more affected than expected: tell your buddy and get staff or medical help now.</span></div>'+
'<div class="nyeStep"><i>2</i><span>Call 911 for trouble breathing, seizure, repeated vomiting, fainting, or inability to wake.</span></div>'+
'<div class="nyeStep"><i>3</i><span>Do not leave that person alone, and do not let a stranger take them home.</span></div>'+
'<div class="nyeStep"><i>4</i><span>Only if it causes no delay and is safe, keep the drink and give it to staff or responders.</span></div></div>'+
'</div></details>'+
'<details id="nyeSecBystander"><summary><span>✦ Bystander quick steps<span class="nyeSub">Notice, ask, get backup, stay</span></span></summary><div class="nyeBody">'+
'<div class="nyeSteps">'+
'<div class="nyeStep"><i>1</i><span><strong>Notice and ask.</strong> Separated from friends, being led away while out of it, crying, vomiting, unable to stand? Ask: Are you okay? Do you want help? Who are you here with?</span></div>'+
'<div class="nyeStep"><i>2</i><span><strong>Consent matters.</strong> No touching, kissing, or taking someone home without a clear yes. A person who is passed out or incapacitated cannot consent.</span></div>'+
'<div class="nyeStep"><i>3</i><span><strong>Get backup.</strong> Venue staff or security, a friend, a lit public spot. Do not confront alone if it feels unsafe. Call 911 for immediate danger or medical trouble.</span></div>'+
'<div class="nyeStep"><i>4</i><span><strong>Stay.</strong> Do not leave them alone. If they are breathing and vomiting or unconscious, place them on their side and call 911. Keep them warm unless they feel hot or may be overheating, in which case cool them and call 911. Do not hand an unconscious or vomiting person to a friend instead of medical help.</span></div></div>'+
'</div></details>'+
'<details id="nyeSecBuddy"><summary><span>✦ Buddy check timer<span class="nyeSub">30 or 60 minutes, page only</span></span></summary><div class="nyeBody">'+
'<p>Pick a check in rhythm with your buddy before doors. Timer stays on this page only, nothing is sent anywhere.</p>'+
'<button type="button" class="nyePillBtn nyeBuddyBtn" data-min="30">30 minutes</button>'+
'<button type="button" class="nyePillBtn nyeBuddyBtn" data-min="60">60 minutes</button>'+
'<button type="button" class="nyePillBtn" id="nyeBuddyStop">Stop</button>'+
'<p class="nyeTimer" id="nyeBuddyOut" aria-live="polite">No timer running</p>'+
'<p class="nyeFine">When it ends: find your buddy, water, bathroom, phone battery, ride plan still good? Then start it again.</p>'+
'</div></details>'+
'<div class="nyeAlert"><strong>Cannot wake up, slow or stopped breathing, gurgling sounds, blue or pale lips:</strong> give naloxone and call 911 without delay. If normal breathing has not returned in 2 to 3 minutes, give a second dose. If the person is breathing, lay them on their side. If breathing is absent or not normal, follow dispatcher instructions and start rescue breathing or CPR if trained. Stay until help arrives.</div>'+
'<p class="nyeFine">Minnesota law gives limited protection from charge or prosecution for some controlled substance possession, sharing, or use offenses when a helper seeks medical help in good faith for an immediate overdose concern. To qualify, the evidence must come from seeking help, and the helper must give a name and contact information, stay until help arrives or is provided, and cooperate. The person overdosing has separate limited protection for some possession and paraphernalia offenses when the evidence comes from the overdose and need for help. Good faith does not include seeking help during an arrest warrant, search warrant, or lawful search. This is not a promise about arrest, other crimes, or alcohol alone. General information, not legal advice.</p>'+
'<div class="nyeLinks"><a href="venues-guide.html">Venue guide</a><a class="nyeAlt" href="ride-safety.html">Ride safety</a><a class="nyeAlt" href="overdose.html">Overdose response</a><a class="nyeAlt" href="spiking.html">Drink spiking</a></div>'+
'</div></div>';
var anchor=document.querySelector('main')||document.querySelector('.container:not(header .container)');
var isIndex=/\/(index\.html)?$/.test(location.pathname);
var siteTitle=isIndex?document.querySelector('.site-title'):null;
if(siteTitle&&siteTitle.parentNode)siteTitle.parentNode.insertBefore(card,siteTitle.nextSibling);
else if(anchor&&anchor.firstChild)anchor.insertBefore(card,anchor.firstChild);
else if(anchor)anchor.appendChild(card);
else{var h=document.querySelector('header');if(h&&h.parentNode)h.parentNode.insertBefore(card,h.nextSibling);else document.body.insertBefore(card,document.body.firstChild);}
function nyeFit(){card.classList.toggle('nyeNarrow',card.offsetWidth<365);}
nyeFit();window.addEventListener('resize',nyeFit);
/* Whole widget collapse, session memory only */
var toggle=card.querySelector('#nyeToggle'),expand=card.querySelector('#nyeExpand');
function setOpen(open){
expand.hidden=!open;card.classList.toggle('nyeOpen',open);
toggle.setAttribute('aria-expanded',open?'true':'false');
toggle.textContent=open?'Close ✦':'Open';
try{sessionStorage.setItem('nyeWidgetOpen',open?'1':'0');}catch(e){}
}
var startOpen=false;
try{startOpen=sessionStorage.getItem('nyeWidgetOpen')==='1';}catch(e){}
setOpen(startOpen);
/* Fireworks: five bursts on open, eight at midnight, particles removed after, reduced motion off */
function nyeFireworks(big){
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var wrap=document.createElement('div');wrap.className='nyeFireworks';wrap.setAttribute('aria-hidden','true');
var colors=['#00f7e0','#ff69b4','#e040fb','#ff9a7a','#ffffff','#ffd166'];
var bursts=big?[[14,60],[32,34],[50,66],[68,34],[86,60],[24,112],[50,126],[76,112]]:[[16,56],[34,32],[52,60],[70,32],[86,56]];
var per=big?30:24;
bursts.forEach(function(pos,bi){
for(var i=0;i<per;i++){
var p=document.createElement('i');
var ang=(Math.PI*2*i/per)+(bi*0.35);
var dist=(big?62:48)+Math.random()*34;
p.style.left=pos[0]+'%';p.style.top=pos[1]+'px';
p.style.background=colors[(i+bi)%colors.length];
p.style.boxShadow='0 0 6px '+colors[(i+bi)%colors.length];
p.style.setProperty('--dx',(Math.cos(ang)*dist).toFixed(1)+'px');
p.style.setProperty('--dy',(Math.sin(ang)*dist+14).toFixed(1)+'px');
p.style.animationDelay=(bi*0.11)+'s';
wrap.appendChild(p);
}});
card.querySelector('.nyeIn').appendChild(wrap);
setTimeout(function(){wrap.remove();},2600);
}
toggle.addEventListener('click',function(){var opening=expand.hidden;setOpen(opening);if(opening){nyeFireworks(false);nyeConfetti(false);}});

/* Quick actions and in widget section nav */
var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function goSection(id){
var wasHidden=expand.hidden;if(wasHidden){setOpen(true);nyeFireworks(false);nyeConfetti(false);}
var target=card.querySelector('#'+id);if(!target)return;
if(target.tagName==='DETAILS')target.open=true;
card.querySelectorAll('.nyeTabs button').forEach(function(b){
b.setAttribute('aria-current',b.getAttribute('data-go')===id?'true':'false');
if(b.getAttribute('data-go')===id){var cr=card.querySelector('#nyeCrumbNow');if(cr)cr.textContent=b.getAttribute('data-crumb');}});
target.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
}
card.querySelectorAll('[data-go]').forEach(function(btn){
btn.addEventListener('click',function(){goSection(btn.getAttribute('data-go'));});});
var backTop=card.querySelector('#nyeBackTop');
if(backTop)backTop.addEventListener('click',function(){card.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});});
/* Countdown */
var hEl=card.querySelector('#nyeH'),mEl=card.querySelector('#nyeM'),sEl=card.querySelector('#nyeS'),lab=card.querySelector('#nyeCountLab');
function pad(n){return (n<10?'0':'')+n;}
function tick(){
var diff=MIDNIGHT_UTC-Date.now();
if(diff<=0){lab.textContent='Happy New Year, Minneapolis';hEl.textContent='00';mEl.textContent='00';sEl.textContent='00';
if(!tick.nyeMidnightFired){tick.nyeMidnightFired=true;if(Date.now()-MIDNIGHT_UTC<120000){if(expand.hidden)setOpen(true);nyeFireworks(true);nyeConfetti(true);setTimeout(function(){nyeFireworks(true);nyeConfetti(true);},900);}}return;}
var sec=Math.floor(diff/1000);
hEl.textContent=pad(Math.floor(sec/3600));mEl.textContent=pad(Math.floor(sec%3600/60));sEl.textContent=pad(sec%60);
}
tick();var tickTimer=setInterval(tick,1000);
/* Coat check */
var coat=card.querySelector('#nyeCoat'),coatTip=card.querySelector('#nyeCoatTip');
coat.addEventListener('click',function(){
var show=coatTip.hidden;coatTip.hidden=!show;coat.setAttribute('aria-expanded',show?'true':'false');
});
/* Venue filter */
var filters=card.querySelectorAll('.nyeFilter'),venues=card.querySelectorAll('.nyeVenue');
filters.forEach(function(btn){btn.addEventListener('click',function(){
filters.forEach(function(b){b.setAttribute('aria-pressed','false');});
btn.setAttribute('aria-pressed','true');
var vibe=btn.getAttribute('data-vibe');
venues.forEach(function(v){v.style.display=(vibe==='all'||(v.getAttribute('data-vibe')||'').split(' ').indexOf(vibe)>-1)?'':'none';});
});});
/* Buddy timer, page only */
var buddyOut=card.querySelector('#nyeBuddyOut'),buddyTimer=null,buddyEnd=0;
function buddyTick(){
var left=Math.ceil((buddyEnd-Date.now())/1000);
if(left<=0){clearInterval(buddyTimer);buddyTimer=null;buddyOut.textContent='Buddy check time. Find each other, water, phone, ride plan.';
if(navigator.vibrate)navigator.vibrate([200,100,200]);return;}
buddyOut.textContent=pad(Math.floor(left/60))+':'+pad(left%60)+' until buddy check';
}
card.querySelectorAll('.nyeBuddyBtn').forEach(function(btn){btn.addEventListener('click',function(){
buddyEnd=Date.now()+parseInt(btn.getAttribute('data-min'),10)*60000;
if(buddyTimer)clearInterval(buddyTimer);
buddyTick();buddyTimer=setInterval(buddyTick,1000);
});});
card.querySelector('#nyeBuddyStop').addEventListener('click',function(){
if(buddyTimer)clearInterval(buddyTimer);buddyTimer=null;buddyOut.textContent='No timer running';
});
/* Confetti: button, open, and midnight. Reduced motion safe, particles removed after. */
function nyeConfetti(big){
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var host=card.querySelector('.nyeSparkWrap');if(!host)return;
var wrap=document.createElement('span');wrap.className='nyeConfettiLocal';wrap.setAttribute('aria-hidden','true');
var colors=['#00f7e0','#ff69b4','#e040fb','#ff9a7a','#ffffff','#ffd166'];
var count=big?72:44;
for(var i=0;i<count;i++){var p=document.createElement('i');
p.style.background=colors[i%colors.length];
p.style.right=(4+Math.random()*70).toFixed(0)+'px';
p.style.setProperty('--lx',(-150+Math.random()*190).toFixed(0)+'px');
p.style.setProperty('--ly',(36+Math.random()*92).toFixed(0)+'px');
p.style.animationDelay=(Math.random()*0.4)+'s';
wrap.appendChild(p);}
host.appendChild(wrap);
setTimeout(function(){wrap.remove();},2400);
}
card.querySelector('#nyeSparkle').addEventListener('click',function(){nyeConfetti(false);nyeFireworks(false);});
/* Expiry */
var ms=EXPIRES_UTC-Date.now();
if(ms>0&&ms<2147483647)setTimeout(function(){clearInterval(tickTimer);if(buddyTimer)clearInterval(buddyTimer);card.remove();s.remove();},ms);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
