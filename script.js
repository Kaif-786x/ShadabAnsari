(function(){
 document.querySelectorAll('.page-hero > .container').forEach(el=>el.classList.add('reveal'));
 const menu=document.querySelector('.menu-btn'),links=document.querySelector('.nav-links');
 menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false')})); const career=document.querySelector('#career'),careerLink=document.querySelector('.nav-links a[href="about.html#career"]'),aboutLink=document.querySelector('.nav-links a[href="about.html"]');
 if(career&&careerLink&&aboutLink){
  const updateCareerNav=()=>{
   const active=career.getBoundingClientRect().top<=innerHeight*.45;
   careerLink.classList.toggle('active',active);
   aboutLink.classList.toggle('active',!active);
  };
  addEventListener('scroll',updateCareerNav,{passive:true});
  addEventListener('resize',updateCareerNav);
  updateCareerNav();
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 const topBtn=document.querySelector('.back-top');
 addEventListener('scroll',()=>topBtn?.classList.toggle('show',scrollY>600));
 topBtn?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const filter=btn.dataset.filter;
  document.querySelectorAll('[data-category]').forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);
 }));
 const form=document.querySelector('.form');
 form?.addEventListener('submit',e=>{
  e.preventDefault(); const status=form.querySelector('.form-status');
  status.textContent='This form is not connected, so your enquiry was not sent. Please use the contact links on this page instead.';
  status.style.color='#9b3b32';
 });
})();
