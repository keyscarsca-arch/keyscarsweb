/* Tema "Feria Internacional de San Sebastián" de Keys Cars (BORRADOR para aprobar).
   Colores tomados de la paleta del stand de Keys Cars: rojo Visalock #D71920, rojo vino #9E1218,
   grafito #1E1E24, gris acero #8A9099, gris perla #F2F2F4, blanco y dorado #C9962E (más el verde de la grama).
   Para probar: ?feria=1 (forzar) o ?feria=0 (apagar). Mientras FECHAS esté vacío, solo se ve forzándolo.
   Es solo decoración: no toca el catálogo ni los datos. Para quitarlo: borrar este archivo y su línea <script>. */
(function(){
  /* Fechas en que se muestra solo: [año, mes (1-12), día] de inicio y fin, ambos incluidos. Pendiente de confirmar. */
  var FECHAS = null; /* ejemplo: {desde:[2027,1,10], hasta:[2027,1,24]} */
  var STAND = 'Stand Keys Cars Motos & House';

  try{
    var q = new URLSearchParams(location.search).get('feria');
    var activo = false;
    if (FECHAS){
      var hoy = new Date(); hoy.setHours(12,0,0,0);
      var d0 = new Date(FECHAS.desde[0], FECHAS.desde[1]-1, FECHAS.desde[2], 0, 0, 0);
      var d1 = new Date(FECHAS.hasta[0], FECHAS.hasta[1]-1, FECHAS.hasta[2], 23, 59, 59);
      activo = hoy >= d0 && hoy <= d1;
    }
    if (q === '0' || (q !== '1' && !activo)) return;
  }catch(e){ return; }

  var R = '#D71920', VINO = '#9E1218', GRAF = '#1E1E24', ACERO = '#8A9099', PERLA = '#F2F2F4', ORO = '#C9962E';
  var OROMET = 'linear-gradient(180deg,#F3D58A 0%,#DDB458 45%,#C9962E 70%,#A87A1C 100%)';
  var GRAMA = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="34" viewBox="0 0 120 34">' +
    '<rect y="20" width="120" height="14" fill="#14380D"/>' +
    (function(){ var s='', c=['#2E8514','#4FA31C','#6B7338','#3d9a18','#4A5524'];
      for (var i=0;i<40;i++){ var x=i*3+((i*7)%3), h=10+((i*13)%14), k=c[i%5], lean=((i*5)%7)-3;
        s+='<path d="M'+x+' 34 Q'+(x+lean)+' '+(34-h/2)+' '+(x+lean*1.6)+' '+(34-h)+'" stroke="'+k+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; }
      return s; })() + '</svg>') + '")';

  /* banderillas de feria: cuerda con banderines triangulares en los colores del stand */
  var BAND = 'url("data:image/svg+xml;utf8,' + encodeURIComponent((function(){
    var W = 280, H = 46, col = ['#D71920','#C9962E','#FFFFFF','#3F9A1C','#A0A6AF','#E5322F','#F3D58A'], n = 7;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' +
      '<defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>';
    var y = function(t){ return 4 + 14 * t * (1 - t) * 4 / 4; };
    s += '<path d="M0 4 Q' + (W/2) + ' 18 ' + W + ' 4" stroke="#C9CCD2" stroke-width="1.6" fill="none"/>';
    for (var i = 0; i < n; i++){
      var t0 = (i + 0.14) / n, t1 = (i + 0.86) / n, tm = (t0 + t1) / 2;
      var x0 = W * t0, x1 = W * t1, xm = W * tm, ya = y(t0), yb = y(t1), yt = y(tm) + (i % 2 ? 22 : 27);
      var p = 'M' + x0.toFixed(1) + ' ' + ya.toFixed(1) + ' L' + x1.toFixed(1) + ' ' + yb.toFixed(1) + ' L' + xm.toFixed(1) + ' ' + yt.toFixed(1) + ' Z';
      s += '<path d="' + p + '" fill="' + col[i] + '"/><path d="' + p + '" fill="url(#t)"/>';
      s += '<path d="M' + (x0 + 3).toFixed(1) + ' ' + (ya + 3.2).toFixed(1) + ' L' + (x1 - 3).toFixed(1) + ' ' + (yb + 3.2).toFixed(1) + '" stroke="' + (col[i] === '#FFFFFF' || col[i] === '#F3D58A' ? 'rgba(30,30,36,.35)' : 'rgba(255,255,255,.75)') + '" stroke-width="1" stroke-dasharray="2.2 2"/>';
    }
    return s + '</svg>'; })()) + '")';

  var css = '' +
  ':root{--bg:' + PERLA + ';--panel-2:#F7F7F8;--line:#E2E2E6;--navy:' + R + ';--navy-dark:' + VINO + ';--navy-darker:' + GRAF + ';--gold:' + ORO + ';--gold-dark:#A87A1C;--text:' + GRAF + ';--text-dim:#3A3A44;}' +
  /* barra superior y encabezado en grafito, como la estructura del stand */
  '.fe-cinta{background:' + R + ';color:#fff;text-align:center;font:700 13px/1.3 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.02em;padding:8px 14px;border-bottom:2px solid ' + VINO + ';}' +
  '.fe-cinta b{color:#FFE7A8;letter-spacing:.12em;margin-right:8px}' +
  'header{background:' + GRAF + '!important;border-bottom:4px solid ' + R + '!important;box-shadow:0 2px 0 ' + ORO + ';}' +
  'header .brand-text,header .brand-text b{color:#fff!important;}' +
  'header .brand-sub,header .brand-rif{color:#C9CCD2!important;}' +
  'header .nav-links a{color:#F2F2F4!important;}header .nav-links a:hover{color:' + ORO + '!important;}' +
  /* portada: pared roja del stand, lisa, con las llaves y el control sobre el mismo rojo */
  '.hero{border-bottom:5px solid ' + ORO + '!important;}' +
  '.hero-bg-image{background:radial-gradient(ellipse 60% 120% at 85% 30%,rgba(255,255,255,.10),transparent 60%),linear-gradient(105deg,' + VINO + ' 0%,' + R + ' 48%,#DA1C24 100%)!important;}' +
  '.hero::before{opacity:.35!important;}' +
  '.hero-key-photo{-webkit-mask-image:radial-gradient(ellipse 54% 68% at 50% 50%,#000 50%,rgba(0,0,0,.55) 72%,transparent 92%)!important;mask-image:radial-gradient(ellipse 54% 68% at 50% 50%,#000 50%,rgba(0,0,0,.55) 72%,transparent 92%)!important;}' +
  '.hero h1{background:linear-gradient(100deg,#fff 0%,#fff 40%,#FFE7A8 55%,#fff 70%)!important;background-size:220% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;}' +
  '.hero p,.hero-stats div span{color:#FDECEC!important;}' +
  '.hero .eyebrow-badge{background:' + GRAF + '!important;color:#fff!important;border-color:' + ORO + '!important;}' +
  '.hero .eyebrow-badge svg{color:' + ORO + '!important;stroke:' + ORO + '!important;}' +
  '.hl-tags .tag{border-color:rgba(255,255,255,.7)!important;color:#fff!important;background:rgba(0,0,0,.12)!important;}' +
  '.hero .btn-primary{background:' + OROMET + '!important;color:' + GRAF + '!important;box-shadow:0 6px 16px rgba(0,0,0,.25);}' +
  '.hero .btn-ghost{border-color:#fff!important;color:#fff!important;background:rgba(0,0,0,.14)!important;}' +
  '.hero-stats div{background:rgba(30,30,36,.55)!important;border-color:rgba(201,150,46,.7)!important;}' +
  '.hero-stats div b{color:#fff!important;}' +
  /* catálogo en gris perla con detalles rojos y dorados */
  '.section-head h2{color:' + GRAF + '!important;}' +
  '.card{border-color:#E2E2E6!important;}.card:hover{border-color:' + R + '!important;box-shadow:0 8px 22px rgba(215,25,32,.12);}' +
  '.card-cat{color:' + R + '!important;}' +
  '.chip.active{background:' + R + '!important;border-color:' + R + '!important;color:#fff!important;}' +
  '.search-box:focus-within{border-color:' + R + '!important;}' +
  /* RULETA: puesto de feria (tómbola) con toldo rayado rojo y blanco, luces y carretes en grafito */
  '.game-panel{position:relative;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#E5322F 0%,' + R + ' 45%,' + VINO + ' 100%)!important;border-color:' + ORO + '!important;}' +
  '.fe-toldo{position:absolute;left:0;right:0;top:0;height:40px;z-index:1;background:repeating-linear-gradient(90deg,' + R + ' 0 22px,#FFFFFF 22px 44px);' +
    '-webkit-mask:linear-gradient(#000,#000) 0 0/100% calc(100% - 9px) no-repeat,radial-gradient(circle 11px at 11px calc(100% - 11px),#000 96%,transparent 100%) 0 0/22px 100% repeat-x;' +
    'mask:linear-gradient(#000,#000) 0 0/100% calc(100% - 9px) no-repeat,radial-gradient(circle 11px at 11px calc(100% - 11px),#000 96%,transparent 100%) 0 0/22px 100% repeat-x;' +
    'filter:drop-shadow(0 3px 3px rgba(0,0,0,.3))}' +
  '.fe-toldo::before{content:"";position:absolute;left:0;right:0;top:27px;height:2px;background:' + ORO + ';opacity:.9}' +
  '.game-panel .bulb-row:not(.bottom){top:48px;z-index:2}' +
  '.game-panel .bulb-row span{background:#FFE7A8!important;box-shadow:0 0 6px #FFD36B,0 0 12px rgba(255,211,107,.6)!important}' +
  '.game-panel{padding-top:66px!important}' +
  '.fe-toldo::after{content:"";position:absolute;left:0;right:0;top:0;height:7px;background:' + OROMET + '}' +
  '.game-panel h3,.game-panel > p,.game-msg{color:#fff!important;}' +
  '.game-panel > p{color:#FDE3E3!important;}' +
  '.reels{background:linear-gradient(160deg,#2a2a31,' + GRAF + ' 60%,#121216)!important;border-color:' + ORO + '!important;}' +
  '.reel{box-shadow:inset 0 0 0 3px ' + ORO + ',inset 0 -10px 14px rgba(0,0,0,.12)!important;}' +
  '.spin-btn{background:' + OROMET + '!important;color:' + GRAF + '!important;box-shadow:0 6px 0 #8a6416,0 10px 20px rgba(0,0,0,.3)!important;}' +
  '.fe-badge{display:inline-block;background:' + GRAF + ';color:#fff;font:800 11px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:7px 12px;border-radius:999px;border:1.5px solid ' + ORO + ';margin-bottom:4px}' +
  '.fe-badge img{height:22px;width:auto;vertical-align:middle;margin-right:7px;background:#fff;border-radius:4px;padding:1px}' +

  /* FRANJA DE LA FERIA — estilo corporativo: rejilla áurea (1,618 : 1), todo alineado, sin adornos sueltos */
  '.fe-banda{position:relative;background:' + GRAF + ';color:#fff;border-top:4px solid ' + R + ';border-bottom:1px solid #2c2c33}' +
  '.fe-banda::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 0% 0%,rgba(215,25,32,.16),transparent 60%);pointer-events:none}' +
  '.fe-banda-in{position:relative;max-width:1180px;margin:0 auto;padding:72px 28px 0;display:grid;grid-template-columns:1.618fr 1fr;gap:clamp(32px,5vw,72px);align-items:center}' +
  '.fe-expo{display:flex;align-items:center;gap:18px;margin:0 0 26px}' +
  '.fe-expo img{display:block;height:clamp(56px,5vw,70px);width:auto}' +
  '.fe-expo-txt{border-left:1px solid rgba(201,150,46,.8);padding-left:16px;font:700 11px/1.55 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#C9CCD2}' +
  '.fe-expo-txt b{color:' + ORO + ';font-weight:800}' +
  '.fe-texto h2{font-size:clamp(32px,3.8vw,46px);line-height:1.06;margin:0 0 12px;color:#fff;letter-spacing:-.015em;text-wrap:balance}' +
  '.fe-texto h2 span{color:' + R + '}' +
  '.fe-sub{display:block;font:600 clamp(16px,1.5vw,19px)/1.35 "Plus Jakarta Sans",Inter,sans-serif;color:' + ORO + ';margin:0 0 14px}' +
  '.fe-texto p{margin:0 0 26px;color:#B9BCC4;font-size:16px;line-height:1.6;max-width:54ch}' +
  '.fe-btns{display:flex;flex-wrap:wrap;gap:12px}' +
  '.fe-btns a{text-decoration:none;font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;padding:15px 24px;border-radius:10px;transition:transform .15s,box-shadow .15s}' +
  '.fe-btns a:hover{transform:translateY(-1px)}' +
  '.fe-btns .fe-b1{background:' + OROMET + ';color:' + GRAF + ';box-shadow:0 6px 18px rgba(201,150,46,.25)}' +
  '.fe-btns .fe-b2{background:transparent;color:#fff;border:1.5px solid #4a4a53}' +
  '.fe-btns .fe-b2:hover{border-color:#25D366}' +
  '.fe-btns .fe-b2 i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#25D366;margin-right:9px;box-shadow:0 0 0 3px rgba(37,211,102,.2)}' +
  /* tarjeta del stand: presentación tipo catálogo, fondo claro de estudio */
  '.fe-card{position:relative;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.06)}' +
  '.fe-card-foto{position:relative;aspect-ratio:1/1;background:radial-gradient(ellipse 70% 60% at 50% 40%,#FFFFFF 0%,' + PERLA + ' 55%,#DADBDF 100%);display:flex;align-items:flex-end;justify-content:center}' +
  '.fe-card-foto::before{content:"";position:absolute;left:14%;right:14%;bottom:7%;height:7%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.28),transparent)}' +
  '.fe-card-foto img.st{position:relative;display:block;height:70%;width:auto;max-width:80%;margin-bottom:10%;object-fit:contain}' +
  '.fe-sello{position:absolute;z-index:2;top:16px;left:16px;width:68px;background:#fff;border-radius:10px;padding:6px;box-shadow:0 4px 14px rgba(0,0,0,.14);border:1px solid #ECECEF}' +
  '.fe-sello img{display:block;width:100%;height:auto}' +
  '.fe-card-pie{display:flex;align-items:center;justify-content:space-between;gap:12px;background:' + R + ';color:#fff;padding:16px 20px;border-top:3px solid ' + ORO + '}' +
  '.fe-card-pie small{display:block;font:800 10.5px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#FFE7A8;margin-bottom:6px}' +
  '.fe-card-pie b{display:block;font:800 17px/1.2 "Plus Jakarta Sans",Inter,sans-serif}' +
  '.fe-card-pie span.ic{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center}' +
  /* fila de beneficios */
  '.fe-benef{position:relative;max-width:1180px;margin:56px auto 0;padding:0 28px 56px;display:grid;grid-template-columns:repeat(3,1fr);gap:0}' +
  '.fe-benef>div{display:flex;gap:14px;align-items:flex-start;padding:22px 24px;border-top:1px solid #34343c}' +
  '.fe-benef>div+div{border-left:1px solid #34343c}' +
  '.fe-benef svg{flex:none;width:26px;height:26px;color:' + ORO + '}' +
  '.fe-benef b{display:block;font:700 15px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:#fff;margin-bottom:4px}' +
  '.fe-benef span{display:block;font:400 13.5px/1.5 Inter,sans-serif;color:#9EA2AB}' +
  '.fe-banderines{height:40px;background:' + GRAF + ' ' + BAND + ' repeat-x 0 0/280px 46px;position:relative;z-index:2;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}' +
  '@media(max-width:900px){.fe-banda-in{grid-template-columns:1fr;padding-top:52px}.fe-card{max-width:440px;width:100%;justify-self:center}.fe-benef{grid-template-columns:1fr;margin-top:36px;padding-bottom:36px}.fe-benef>div+div{border-left:0}}' +
  '@media(max-width:600px){.fe-banda-in{padding:40px 20px 0}.fe-expo{gap:14px}.fe-expo img{height:50px}.fe-expo-txt{padding-left:12px;font-size:9.5px;letter-spacing:.12em}.fe-btns a{flex:1 1 100%;text-align:center}.fe-benef{padding:0 20px 28px}.fe-benef>div{padding:18px 4px}.brand{gap:7px!important;min-width:0}.brand>div{min-width:0;white-space:nowrap}.brand-mark{height:30px!important}.brand-text{font-size:15px!important}.brand-sub{font-size:7.5px!important;letter-spacing:.1em!important}.brand-rif{font-size:7px!important}.fe-cinta{font-size:12px}.fe-cinta b{display:block;margin:0 0 2px}}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.body.classList.add('fe-on');

  function montar(){
    var foto = document.querySelector('.hero-key-photo');
    if (foto) foto.src = 'assets/hero-llave-feria.webp';
    var cinta = document.createElement('div'); cinta.className = 'fe-cinta';
    cinta.innerHTML = '<b>FERIA INTERNACIONAL DE SAN SEBASTIÁN</b>Visítanos en el stand de Keys Cars Motos &amp; House';
    document.body.insertBefore(cinta, document.body.firstChild);
    var hd = document.querySelector('header');
    if (hd) hd.insertAdjacentHTML('afterend', '<div class="fe-banderines" aria-hidden="true"></div>');

    var sec = document.createElement('section'); sec.className = 'fe-banda'; sec.setAttribute('aria-label', 'Keys Cars en la Feria Internacional de San Sebastián');
    sec.innerHTML = '<div class="fe-banda-in">' +
      '<div class="fe-texto">' +
        '<div class="fe-expo"><img src="/assets/feria-expo-tachira.webp" alt="Expo Feria Táchira 2027" width="720" height="248"><span class="fe-expo-txt">Expositor en la<br><b>Feria Internacional de San Sebastián 2027</b></span></div>' +
        '<h2>¡Te esperamos en <span>nuestro stand</span>!</h2>' +
        '<strong class="fe-sub">Todas las marcas del ramo, en un solo lugar.</strong>' +
        '<p>Llaves, controles, cerraduras, candados y equipos de programación para tu carro, tu moto y tu casa. Visítanos y te asesoramos en el momento.</p>' +
        '<div class="fe-btns"><a class="fe-b1" href="#catalogo">Ver catálogo</a><a class="fe-b2" id="feWa" href="#contacto" rel="noopener"><i></i>Escríbenos por WhatsApp</a></div>' +
      '</div>' +
      '<figure class="fe-card" style="margin:0">' +
        '<div class="fe-card-foto"><span class="fe-sello"><img src="/assets/feria-fiss-logo.webp" alt="FISS 2027" width="760" height="964"></span>' +
          '<img class="st" src="/assets/feria-stand-frente.webp" alt="Stand de Keys Cars Motos &amp; House en la feria" width="620" height="640" loading="lazy"></div>' +
        '<figcaption class="fe-card-pie"><div><small>Expositor oficial · FISS 2027</small><b>Stand Keys Cars Motos &amp; House</b></div><span class="ic" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg></span></figcaption>' +
      '</figure>' +
    '</div>' +
    '<div class="fe-benef">' +
      '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg><p style="margin:0"><b>Todas las marcas</b><span>Visalock, CISA, Xhorse, KEYDIY, Silca, Flexon, Yes, Ferco y más.</span></p></div>' +
      '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2M17 6l3 3M15 8l2 2"/></svg><p style="margin:0"><b>Asesoría en el stand</b><span>Te orientamos en el momento para tu carro, moto o casa.</span></p></div>' +
      '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.3A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 9.5c.5 2 2 3.6 4 4.3"/></svg><p style="margin:0"><b>Cotiza por WhatsApp</b><span>Pide tu cotización sin compromiso y te respondemos rápido.</span></p></div>' +
    '</div>';
    var ref = document.getElementById('catalogo'); if (ref && ref.parentNode) ref.parentNode.insertBefore(sec, ref);
    try{ if (typeof WHATSAPP_NUMBER !== 'undefined') document.getElementById('feWa').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hola Keys Cars, los vi en la Feria de San Sebastián y quiero información.'); }catch(e){}

    var panel = document.querySelector('.game-panel');
    if (panel){
      panel.insertAdjacentHTML('afterbegin', '<div class="fe-toldo" aria-hidden="true"></div>');
      var h3 = panel.querySelector('h3');
      if (h3) h3.insertAdjacentHTML('beforebegin', '<div style="text-align:center"><span class="fe-badge">★ Edición Feria · FISS 2027</span></div>');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
