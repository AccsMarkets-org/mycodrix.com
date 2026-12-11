// Shared by all concepts: respects reduced motion, mobile nav toggle, illustrative-data helpers.
window.CX = {
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  series: [12,15,14,19,24,23,31,38,36,47,55,62], // ILLUSTRATIVE ONLY – not client data
  path(w,h,pad){const s=this.series,max=Math.max(...s),min=Math.min(...s);
    return s.map((v,i)=>[pad+i*(w-2*pad)/(s.length-1), h-pad-(v-min)/(max-min)*(h-2*pad)]);}
};
document.querySelectorAll('[data-nav-toggle]').forEach(b=>b.addEventListener('click',()=>{
  const n=document.getElementById(b.getAttribute('aria-controls'));
  const o=n.dataset.open==='true'; n.dataset.open=!o; b.setAttribute('aria-expanded',!o);}));
