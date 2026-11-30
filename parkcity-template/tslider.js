(function(){var g=document.getElementById('tgrid');if(!g)return;var w=g.parentNode;
function step(d){var c=g.querySelector('.t');var dx=c?c.getBoundingClientRect().width+14:300;g.scrollBy({left:d*dx,behavior:'smooth'});}
w.querySelector('.prev').addEventListener('click',function(){step(-1)});w.querySelector('.next').addEventListener('click',function(){step(1)});})();
