(function(){
  var b=document.getElementById('burger'), n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));});
    n.addEventListener('click',function(e){if(e.target.tagName==='A')n.classList.remove('open');});}
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  } else { document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');}); }
})();
