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

  /* FRANJA DE LA FERIA en proporción áurea: texto 1,618 : credencial 1 */
  '.fe-banda{position:relative;background:linear-gradient(180deg,' + GRAF + ' 0%,#17171c 100%);color:#fff;overflow:hidden;border-top:5px solid ' + R + ';}' +
  '.fe-banda::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 45% 80% at 78% 55%,rgba(201,150,46,.20),transparent 70%),radial-gradient(ellipse 50% 90% at 10% 40%,rgba(215,25,32,.22),transparent 65%);pointer-events:none}' +
  '.fe-banda-in{position:relative;max-width:1180px;margin:0 auto;padding:84px 28px 76px;display:grid;grid-template-columns:1.618fr 1fr;gap:clamp(28px,5vw,64px);align-items:center}' +
  '.fe-expo{display:flex;align-items:center;gap:18px;margin:0 0 22px}' +
  '.fe-expo img{display:block;height:clamp(58px,5.4vw,76px);width:auto}' +
  '.fe-expo-txt{border-left:2px solid ' + ORO + ';padding-left:16px;font:800 11.5px/1.5 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:' + ORO + '}' +
  '.fe-kicker .c{display:none}' +
  '.fe-kicker{display:inline-block;background:' + OROMET + ';color:' + GRAF + ';font:800 11.5px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;padding:8px 12px;border-radius:6px;margin-bottom:16px}' +
  '.fe-texto h2{font-size:clamp(32px,3.9vw,48px);line-height:1.05;margin:0 0 10px;color:#fff;letter-spacing:-.01em;text-wrap:balance}' +
  '.fe-sub{display:block;font:700 clamp(17px,1.6vw,21px)/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:' + ORO + ';margin:0 0 14px;text-wrap:balance}' +
  '.fe-texto h2 span{color:' + R + '}' +
  '.fe-texto h2 em{font-style:normal;color:' + ORO + '}' +
  '.fe-texto p{margin:0 0 18px;color:#D9DBE0;font-size:16.5px;max-width:54ch}' +
  '.fe-lista{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px;padding:0;list-style:none}' +
  '.fe-lista li{border:1.5px solid rgba(160,166,175,.7);color:#fff;border-radius:999px;padding:7px 12px;font:600 12.5px/1 Inter,sans-serif;background:rgba(255,255,255,.04)}' +
  '.fe-lista li:last-child{border-style:dashed;color:#FFE7A8}' +
  '.fe-btns{display:flex;flex-wrap:wrap;gap:12px}' +
  '.fe-btns a{text-decoration:none;font:800 15px/1 "Plus Jakarta Sans",Inter,sans-serif;padding:15px 22px;border-radius:10px}' +
  '.fe-btns .fe-b1{background:' + OROMET + ';color:' + GRAF + '}' +
  '.fe-btns .fe-b2{background:#25D366;color:#fff}' +
  /* credencial de expositor: rectángulo áureo (1 : 1,618), logo arriba en 0,382 y datos abajo en 0,618 */
  /* ESCENA: el stand de pie sobre la grama, con luz dorada detrás, y la credencial colgando delante */
  '.fe-escena{position:relative;align-self:stretch;min-height:420px}' +
  '.fe-luz{position:absolute;left:58%;bottom:-30px;width:130%;height:125%;transform:translateX(-50%);background:radial-gradient(ellipse 42% 50% at 50% 50%,rgba(255,214,120,.38),rgba(201,150,46,.14) 45%,transparent 72%);pointer-events:none}' +
  '.fe-stand{position:absolute;left:58%;bottom:-44px;height:420px;width:auto;transform:translateX(-50%);filter:drop-shadow(0 14px 18px rgba(0,0,0,.55));z-index:1}' +
  '.fe-sombra{position:absolute;left:58%;bottom:-52px;width:80%;height:34px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(0,0,0,.7),transparent);z-index:0}' +
  /* credencial: rectángulo áureo; logo en 0,618 y datos en 0,382 */
  '.fe-cred{position:absolute;left:-19%;bottom:-18px;z-index:2;width:clamp(138px,11.5vw,160px);aspect-ratio:1/1.618;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.55),0 0 0 3px ' + ORO + ';transform:rotate(-7deg);display:flex;flex-direction:column}' +
  '.fe-cred::before{content:"";position:absolute;top:10px;left:50%;width:40px;height:8px;margin-left:-20px;border-radius:8px;background:#D9DBE0;box-shadow:inset 0 1px 2px rgba(0,0,0,.35);z-index:2}' +
  '.fe-cred::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.22) 42%,rgba(255,255,255,0) 54%);mix-blend-mode:screen}' +
  '.fe-cred-logo{height:61.8%;flex:none;display:flex;align-items:center;justify-content:center;padding:24px 12px 6px;box-sizing:border-box}' +
  '.fe-cred-logo img{display:block;max-height:100%;max-width:100%;width:auto;height:auto}' +
  '.fe-cred-pie{flex:1;min-height:0;position:relative;background:linear-gradient(180deg,' + R + ' 0%,' + VINO + ' 100%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;text-align:center;padding:4px 10px 10px}' +
  '.fe-cred-pie::before{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:' + OROMET + '}' +
  '.fe-cred-tag{font:800 10.5px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.3em;color:' + GRAF + ';background:' + OROMET + ';padding:6px 8px 6px 11px;border-radius:4px}' +
  '.fe-cred-pie b{font:800 14.5px/1.15 "Plus Jakarta Sans",Inter,sans-serif}' +
  '.fe-banderines{height:40px;background:' + GRAF + ' ' + BAND + ' repeat-x 0 0/280px 46px;position:relative;z-index:2;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}' +
  '.fe-grama{position:absolute;left:0;right:0;bottom:0;height:34px;background:' + GRAMA + ' repeat-x bottom left/120px 34px}' +
  '@media(prefers-reduced-motion:reduce){.fe-cred{transform:none}}' +
  '@media(max-width:900px){.fe-escena{width:100%;max-width:460px;min-height:380px;margin-top:10px}.fe-stand{height:380px;left:60%}.fe-luz,.fe-sombra{left:60%}.fe-cred{left:0}.fe-expo{justify-content:center}.fe-banda-in{grid-template-columns:1fr;text-align:center;justify-items:center;gap:56px;padding:76px 18px 64px}.fe-texto p{margin:0 auto 18px}.fe-lista,.fe-btns{justify-content:center}}' +
  '@media(max-width:600px){.fe-escena{min-height:300px}.fe-stand{height:286px;left:57%}.fe-luz,.fe-sombra{left:57%}.fe-cred{width:122px;left:1%;bottom:-12px;border-radius:11px}.fe-cred-logo{padding:20px 9px 4px}.fe-cred-pie{gap:5px;padding:3px 6px 7px}.fe-cred-pie b{font-size:10.5px;line-height:1.15}.fe-cred-tag{font-size:7.5px;letter-spacing:.2em;padding:4px 5px 4px 7px}.fe-cred::before{top:8px;width:30px;height:6px;margin-left:-15px}.fe-expo{flex-direction:column;gap:12px}.fe-expo img{height:64px}.fe-expo-txt{border-left:0;border-top:2px solid ' + ORO + ';padding:10px 0 0;text-align:center}.fe-expo-txt br{display:none}.fe-kicker .l{display:none}.fe-kicker .c{display:inline}.brand{gap:7px!important;min-width:0}.brand>div{min-width:0;white-space:nowrap}.brand-mark{height:30px!important}.brand-text{font-size:15px!important}.brand-sub{font-size:7.5px!important;letter-spacing:.1em!important}.brand-rif{font-size:7px!important}.fe-cinta{font-size:12px}.fe-cinta b{display:block;margin:0 0 2px}.fe-btns a{flex:1 1 100%;text-align:center}}';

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
      '<div class="fe-texto"><div class="fe-expo"><img src="/assets/feria-expo-tachira.webp" alt="Expo Feria Táchira 2027" width="720" height="248"><span class="fe-expo-txt">Feria Internacional <br>de San Sebastián 2027</span></div>' +
      '<h2>¡Te esperamos en <span>nuestro stand</span>!</h2>' +
      '<strong class="fe-sub">Todas las marcas del ramo, en un solo lugar.</strong>' +
      '<p>Llaves, controles, cerraduras, candados y equipos de programación para tu carro, tu moto y tu casa. Te asesoramos en el momento y cotizas por WhatsApp.</p>' +
      '<ul class="fe-lista"><li>Visalock</li><li>CISA</li><li>Xhorse</li><li>KEYDIY</li><li>Silca</li><li>Flexon</li><li>Yes</li><li>Ferco</li><li>y más</li></ul>' +
      '<div class="fe-btns"><a class="fe-b1" href="#catalogo">Ver catálogo</a><a class="fe-b2" id="feWa" href="#contacto" rel="noopener">Escríbenos por WhatsApp</a></div></div>' +
      '<div class="fe-escena"><div class="fe-luz" aria-hidden="true"></div><div class="fe-sombra" aria-hidden="true"></div>' +
        '<img class="fe-stand" src="/assets/feria-stand-frente.webp" alt="Stand de Keys Cars Motos &amp; House en la feria" width="620" height="640" loading="lazy">' +
        '<div class="fe-cred" role="img" aria-label="Credencial de expositor de Keys Cars Motos &amp; House en la FISS 2027">' +
          '<div class="fe-cred-logo"><img src="/assets/feria-fiss-logo.webp" alt="Logo de la LXII Feria Internacional de San Sebastián 2027" width="760" height="964"></div>' +
          '<div class="fe-cred-pie"><span class="fe-cred-tag">EXPOSITOR</span><b>Keys Cars<br>Motos &amp; House</b></div>' +
        '</div>' +
      '</div>' +
      '</div><div class="fe-grama" aria-hidden="true"></div>';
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
