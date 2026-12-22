/* Zachte 3D-kanteling van kaarten onder de muis (alleen met muis, niet bij touch of "minder beweging"). */
(function(){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var MAX=3.5;
  document.addEventListener('mousemove',function(e){
    var c=e.target.closest&&e.target.closest('.card');
    document.querySelectorAll('.card[data-tilt]').forEach(function(x){if(x!==c){x.style.transform='';x.removeAttribute('data-tilt')}});
    if(!c||c.matches('.redflag-modal,.assistant-popup'))return;
    if(c.offsetHeight>520||c.querySelector('.assistant-popup,.redflag-overlay,.redflag-banner'))return;
    var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    c.setAttribute('data-tilt','1');
    c.style.transform='perspective(1000px) rotateX('+(-py*MAX).toFixed(2)+'deg) rotateY('+(px*MAX).toFixed(2)+'deg) translateZ(0)';
  },{passive:true});
  document.addEventListener('mouseleave',function(){document.querySelectorAll('.card[data-tilt]').forEach(function(x){x.style.transform='';x.removeAttribute('data-tilt')})});
})();
