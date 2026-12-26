(function(){
  // Build table of contents from h2/h3 headings
  var heads=document.querySelectorAll('main h2, main h3'),list=document.getElementById('tocList'),sub=null;
  heads.forEach(function(h){
    if(!h.id)return;
    var label=h.childNodes[0].textContent.trim(),li=document.createElement('li'),a=document.createElement('a');
    a.href='#'+h.id;a.textContent=label;li.appendChild(a);
    if(h.tagName==='H2'){list.appendChild(li);sub=null}
    else{
      if(!sub){sub=document.createElement('ol');list.lastElementChild.appendChild(sub)}
      sub.appendChild(li);
    }
  });
  // TOC hide/show
  var btn=document.getElementById('tocBtn');
  btn.onclick=function(){var hidden=list.style.display==='none';list.style.display=hidden?'':'none';btn.textContent=hidden?'[hide]':'[show]'};
  // Dark mode toggle (per-session only)
  var root=document.documentElement,tb=document.getElementById('theme');
  tb.onclick=function(){
    var dark=getComputedStyle(root).getPropertyValue('--bg').trim()==='#101418';
    root.setAttribute('data-theme',dark?'light':'dark');
    tb.textContent=dark?'Dark mode':'Light mode';
  };
  // In-article search with highlighting
  var q=document.getElementById('q'),art=document.getElementById('article'),paras=art.querySelectorAll('p,li,dd,dt');
  q.addEventListener('input',function(){
    var v=q.value.trim().toLowerCase(),first=null;
    paras.forEach(function(p){
      var hit=v.length>1&&p.textContent.toLowerCase().indexOf(v)>-1;
      p.classList.toggle('hl',hit);
      if(hit&&!first)first=p;
    });
    if(first)first.scrollIntoView({behavior:'smooth',block:'center'});
  });
  // Footnote jump highlights
  document.querySelectorAll('sup a').forEach(function(a){
    a.addEventListener('click',function(){
      document.querySelectorAll('.refs li').forEach(function(l){l.classList.remove('hl')});
      var t=document.querySelector(a.getAttribute('href'));if(t)t.classList.add('hl');
    });
  });
  // Poster: fall back to the illustration if the image is missing
  var pi=document.getElementById('posterImg'),pf=document.getElementById('posterFallback');
  pi.addEventListener('error',function(){pi.hidden=true;pf.hidden=false});
  // Placeholder links do nothing
  document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
})();
