(function(){var w=document.getElementById('vid');function go(){if(w.dataset.on)return;w.dataset.on=1;
w.innerHTML='<div id="vidalytics_embed_xvMtzXJfBD2ZeCRE" style="width:100%;position:relative;padding-top:56.25%;"></div>';
(function(v,i,d,a,l,y,t,c,s){y='_'+d.toLowerCase();c=d+'L';if(!v[d]){v[d]={};}if(!v[c]){v[c]={};}if(!v[y]){v[y]={};}var vl='Loader',vli=v[y][vl],vsl=v[c][vl+'Script'],vlf=v[c][vl+'Loaded'],ve='Embed';
if(!vsl){vsl=function(u,cb){if(t){cb();return;}s=i.createElement("script");s.type="text/javascript";s.async=1;s.src=u;s.onload=function(){vlf=1;cb();};i.getElementsByTagName("head")[0].appendChild(s);};}
vsl(l+'loader.min.js',function(){if(!vli){var vlc=v[c][vl];vli=new vlc();}vli.loadScript(l+'player.min.js',function(){var vec=v[d][ve];t=new vec();t.run(a);});});
})(window,document,'Vidalytics','vidalytics_embed_xvMtzXJfBD2ZeCRE','https://fast.vidalytics.com/embeds/Sjy1Iha6/xvMtzXJfBD2ZeCRE/');}
w.addEventListener('click',go);w.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go();});})();
