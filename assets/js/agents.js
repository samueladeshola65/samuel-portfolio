/* Hero stat card: small AI agents talking to each other, looping through three short scenes */
(function(){
  var card=document.getElementById('statCard'); if(!card) return;
  var vis=card.querySelector('.stat-vis'); if(!vis) return;
  var segs=[].slice.call(card.querySelectorAll('.seg i'));
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  vis.insertAdjacentHTML('beforeend','<div class="ag" aria-hidden="true"><div class="ag-top"><div class="ag-n a"><i></i><span></span></div><div class="ag-link"><b></b></div><div class="ag-n b"><i></i><span></span></div></div><div class="ag-msgs"></div></div>');
  var A=vis.querySelector('.ag-n.a'),B=vis.querySelector('.ag-n.b'),L=vis.querySelector('.ag-link'),M=vis.querySelector('.ag-msgs');

  var ME='assets/img/samuel-hero.webp';
  var SCENES=[
    {a:['Sc','Scout'],b:['Bu','Builder'],m:[['a','New lead: a hair brand needs a Shopify store.'],['b','On it. Building the layout now.'],['a','Draft sent to Samuel for review.']]},
    {a:['Bu','Builder'],b:['Ad','Ads'],m:[['a','The store is live and tested.'],['b','Launching the Meta campaign tonight.'],['a','Every sale will track back to the ad.']]},
    {a:['Su','Support'],b:['',"Samuel",ME],m:[['a','A customer wants a custom bulk order.'],['b','I will take this one personally.'],['a','Handoff done. Details attached.']]}
  ];

  function setNode(el,d){var i=el.querySelector('i');i.textContent=d[2]?'':d[0];i.style.backgroundImage=d[2]?'url('+d[2]+')':'';el.classList.toggle('me',!!d[2]);el.querySelector('span').textContent=d[1];}
  function wait(ms){return new Promise(function(r){setTimeout(r,ms)});}
  var visible=true;
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){visible=e[0].isIntersecting},{threshold:.1}).observe(card);}
  function ready(){return new Promise(function(res){(function chk(){(visible&&!document.hidden)?res():setTimeout(chk,300)})()});}

  function add(cls,html){var d=document.createElement('div');d.className='ag-m '+cls;d.innerHTML=html;M.appendChild(d);
    var live=M.querySelectorAll('.ag-m:not(.out)');
    if(live.length>2){var o=live[0];o.classList.add('out');setTimeout(function(){o.remove()},360);}
    return d;}
  function ping(side){L.classList.remove('go','rev');void L.offsetWidth;if(side==='b')L.classList.add('rev');L.classList.add('go');}

  function showScene(S,fast){
    setNode(A,S.a);setNode(B,S.b);M.innerHTML='';
    if(fast){S.m.forEach(function(x){add(x[0]==='b'?'r':'',x[1]);});}
  }

  async function play(){
    var n=0;
    while(true){
      var S=SCENES[n%SCENES.length], dur=S.m.length*2.6+1.1;
      segs.forEach(function(s,i){s.classList.remove('on','done');s.style.setProperty('--d',dur+'s');if(i<n%SCENES.length)s.classList.add('done');});
      void card.offsetWidth; segs[n%SCENES.length]&&segs[n%SCENES.length].classList.add('on');
      showScene(S,false);
      await wait(500);
      for(var i=0;i<S.m.length;i++){
        await ready();
        var side=S.m[i][0], node=side==='a'?A:B, right=side==='b';
        var t=add((right?'r ':'')+'t','<u></u><u></u><u></u>');
        node.classList.add('talk'); await wait(850);
        t.remove(); ping(side);
        var name=(side==='a'?S.a:S.b)[1];
        add(right?'r':'','<small>'+name+'</small>'+S.m[i][1]);
        await wait(1750); node.classList.remove('talk');
      }
      await wait(600);
      n++;
    }
  }

  if(reduce){showScene(SCENES[0],true);segs[0]&&segs[0].classList.add('on');return;}
  play();
})();
