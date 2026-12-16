const fs=require('fs'),path=require('path');
const out=path.resolve(__dirname,'dist');
const banner="For Women 40+ Who've Tried Everything To Lose Weight And Get Lean ➜";
const headline='<span style="color: var(--color-i9uoip9v6u)">The MAKE Method:</span>&nbsp;When Diet After Diet Failed, 21,000+ Women Over 40 Used This Metabolism-Repair System To Finally Get Toned, Fit Into Their Favorite Clothes, And Feel Like Themselves Again';
const supporting='<u><strong>Recommended by menopause experts:</strong></u>&nbsp;this easy-to-follow nutrition system reverses the damage from years of under-eating—so you can stop the nighttime eating spiral, enjoy food without anxiety, and finally take back control of your body.';
let html=fs.readFileSync(path.resolve(__dirname,'index.html'),'utf8');
html=html
  .replaceAll("For Women 40+ Who&#x27;ve Tried Everything To Lose Weight And Get Lean ",banner)
  .replaceAll("For Women 40+ Who&#39;ve Tried Everything To Lose Weight And Get Lean",banner)
  .replaceAll('<span style="color: var(--color-i9uoip9v6u)">The MAKE Method:</span>&nbsp;Natural Peptide Support For Stronger Muscle, Fewer Cravings, Better Energy, Deeper Sleep And Firmer-Looking Skin',headline)
  .replaceAll('<u><strong>Natural support your body already understands:</strong></u>&nbsp;Bioactive Precision Peptides™ <span style="color: inherit;">help signal the processes your body already uses&nbsp;</span><span style="color: inherit;">for recovery, energy, focus and everyday function.</span>',supporting);
const reinforcement=`<script>(()=>{const apply=()=>{const bannerText=${JSON.stringify(banner)},headline=${JSON.stringify(headline)},supporting=${JSON.stringify(supporting)};document.querySelectorAll('#button-WJDU1COBN9_btn,#button-0PV15QY2D0_btn').forEach(el=>{el.setAttribute('aria-label',bannerText);const text=el.querySelector('.main-heading-button');if(text)text.textContent=bannerText});const heading=document.querySelector('#heading-I1XACO4U9J .text-output h1');if(heading)heading.innerHTML=headline;const paragraph=document.querySelector('#paragraph-DS7WVAJIA3 .text-output>div');if(paragraph)paragraph.innerHTML=supporting};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',apply):apply();setTimeout(apply,250);setTimeout(apply,1000)})();</script>`;
html=html.replace(/<\/body>/i,`${reinforcement}</body>`);
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'index.html'),html);
console.log('Make Method hero applied to dist/index.html');
