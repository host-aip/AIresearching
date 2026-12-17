/* Визначення пристрою: телефон чи комп'ютер */
(function(){
  var root=document.documentElement,KEY='view-mode';
  function saved(){return null;}
  function detect(){
    var ua=navigator.userAgent||'';
    var uaMobile=(navigator.userAgentData&&navigator.userAgentData.mobile)||/Android|iPhone|iPod|Windows Phone|Mobile/i.test(ua);
    var touchSmall=window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=820;
    var narrow=window.innerWidth<=700;
    return (uaMobile||touchSmall||narrow)?'mobile':'desktop';
  }
  function apply(){
    var mode=saved()||detect();
    root.classList.toggle('mobile',mode==='mobile');
    root.classList.toggle('desktop',mode!=='mobile');
    root.setAttribute('data-device',mode);
    var b=document.getElementById('view-switch');
    if(b)b.textContent=mode==='mobile'?'Версія для комп\u2019ютера':'Мобільна версія';
  }
  apply();
  window.addEventListener('resize',function(){if(!saved())apply();});

  document.addEventListener('DOMContentLoaded',function(){
    /* кнопка-«бургер» для меню на телефоні */
    var inner=document.querySelector('.header-inner'),nav=document.querySelector('nav');
    if(inner&&nav){
      var btn=document.createElement('button');
      btn.className='menu-btn';btn.setAttribute('aria-label','Меню');btn.setAttribute('aria-expanded','false');
      for(var i=0;i<3;i++)btn.appendChild(document.createElement('span'));
      btn.addEventListener('click',function(){
        var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);
      });
      inner.appendChild(btn);
    }
  });

  /* збільшення картинок (лайтбокс) */
  document.addEventListener('DOMContentLoaded',function(){
    var lb=document.getElementById('lightbox'),big=document.getElementById('lb-img'),cap=document.getElementById('lb-cap');
    function close(){lb.hidden=true;document.body.style.overflow='';}
    document.querySelectorAll('main img').forEach(function(img){
      img.classList.add('zoomable');img.tabIndex=0;img.title='Натисніть, щоб збільшити';
      function open(){big.src=img.src;big.alt=img.alt;cap.textContent=img.alt;lb.hidden=false;document.body.style.overflow='hidden';}
      img.addEventListener('click',open);
      img.addEventListener('keydown',function(e){if(e.key==='Enter')open();});
    });
    lb.addEventListener('click',function(e){if(e.target!==big)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  });
})();
