(function(){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var clamp=function(v){return Math.min(1,Math.max(0,v));};
  var ticking=false;
  function update(){
    ticking=false;
    var vh=window.innerHeight;
    document.querySelectorAll('.ar-main-slider-item-2 .ar-main-slider-img').forEach(function(el){
      var host=el.closest('.ar-main-slider-item-2');
      var h=(host&&host.offsetHeight)||vh;
      el.style.scale=String(1+clamp(window.scrollY/h)*0.25);
    });
    document.querySelectorAll('.about-img,.shop-cta-img_1 .inner-img,.shop-cta-img_2 .inner-img,.ar-breadcrumb-content,.testimonial-img').forEach(function(el){
      var r=el.getBoundingClientRect();
      if(!r.height)return;
      el.style.scale=String(0.8+clamp((vh-r.top)/(vh*0.6))*0.2);
    });
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  setInterval(update,400); // pages change without reload (React router)
  window.addEventListener('load',update);
})();
