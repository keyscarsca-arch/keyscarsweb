/* Tema "Feria Internacional de San Sebastián" de Keys Cars (BORRADOR para aprobar).
   Colores tomados de la paleta del stand Visalock + Keys Cars: rojo Visalock #D71920, rojo vino #9E1218,
   grafito #1E1E24, gris acero #8A9099, gris perla #F2F2F4, blanco y dorado #C9962E (más el verde de la grama).
   Para probar: ?feria=1 (forzar) o ?feria=0 (apagar). Mientras FECHAS esté vacío, solo se ve forzándolo.
   Es solo decoración: no toca el catálogo ni los datos. Para quitarlo: borrar este archivo y su línea <script>. */
(function(){
  /* Fechas en que se muestra solo: [año, mes (1-12), día] de inicio y fin, ambos incluidos. Pendiente de confirmar. */
  var FECHAS = null; /* ejemplo: {desde:[2027,1,10], hasta:[2027,1,24]} */
  var STAND = 'Stand Visalock + Keys Cars';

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
  var TOTEM = 'repeating-linear-gradient(118deg,transparent 0 46px,rgba(201,150,46,.0) 46px 48px,rgba(201,150,46,.85) 48px 52px,transparent 52px 64px,rgba(243,213,138,.55) 64px 66px,transparent 66px 120px)';
  var GRAMA = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="34" viewBox="0 0 120 34">' +
    '<rect y="20" width="120" height="14" fill="#14380D"/>' +
    (function(){ var s='', c=['#2E8514','#4FA31C','#6B7338','#3d9a18','#4A5524'];
      for (var i=0;i<40;i++){ var x=i*3+((i*7)%3), h=10+((i*13)%14), k=c[i%5], lean=((i*5)%7)-3;
        s+='<path d="M'+x+' 34 Q'+(x+lean)+' '+(34-h/2)+' '+(x+lean*1.6)+' '+(34-h)+'" stroke="'+k+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; }
      return s; })() + '</svg>') + '")';

  var css = '' +
  ':root{--bg:' + PERLA + ';--panel-2:#F7F7F8;--line:#E2E2E6;--navy:' + R + ';--navy-dark:' + VINO + ';--navy-darker:' + GRAF + ';--gold:' + ORO + ';--gold-dark:#A87A1C;--text:' + GRAF + ';--text-dim:#3A3A44;}' +
  /* barra superior y encabezado en grafito, como la estructura del stand */
  '.fe-cinta{background:' + R + ';color:#fff;text-align:center;font:700 13px/1.3 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.02em;padding:8px 14px;border-bottom:2px solid ' + VINO + ';}' +
  '.fe-cinta b{color:#FFE7A8;letter-spacing:.12em;margin-right:8px}' +
  'header{background:' + GRAF + '!important;border-bottom:4px solid ' + R + '!important;box-shadow:0 2px 0 ' + ORO + ';}' +
  'header .brand-text,header .brand-text b{color:#fff!important;}' +
  'header .brand-sub,header .brand-rif{color:#C9CCD2!important;}' +
  'header .nav-links a{color:#F2F2F4!important;}header .nav-links a:hover{color:' + ORO + '!important;}' +
  /* portada: pared roja del stand con las franjas doradas del tótem */
  '.hero{border-bottom:5px solid ' + ORO + '!important;}' +
  '.hero-bg-image{background:' + TOTEM + ',radial-gradient(ellipse 60% 120% at 88% 20%,rgba(255,255,255,.16),transparent 60%),linear-gradient(105deg,' + VINO + ' 0%,' + R + ' 45%,#E5322F 100%)!important;background-size:auto,auto,auto!important;background-position:right center,0 0,0 0!important;background-repeat:no-repeat!important;}' +
  '.hero h1{background:linear-gradient(100deg,#fff 0%,#fff 40%,#FFE7A8 55%,#fff 70%)!important;background-size:220% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;}' +
  '.hero-key-photo{-webkit-mask-image:radial-gradient(ellipse 50% 56% at 60% 52%,#000 40%,rgba(0,0,0,.5) 58%,transparent 72%)!important;mask-image:radial-gradient(ellipse 50% 56% at 60% 52%,#000 40%,rgba(0,0,0,.5) 58%,transparent 72%)!important;}' +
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
  '.game-panel{background:radial-gradient(120% 140% at 50% -10%,#34343c 0%,' + GRAF + ' 55%,#121216 100%)!important;border-color:' + ORO + '!important;}' +
  '.spin-btn{background:' + OROMET + '!important;color:' + GRAF + '!important;}' +
  '.fe-badge{display:inline-block;background:' + R + ';color:#fff;font:800 11px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:7px 12px;border-radius:999px;border:1.5px solid ' + ORO + ';margin-bottom:8px}' +
  /* franja de la feria */
  '.fe-banda{position:relative;background:linear-gradient(180deg,' + GRAF + ' 0%,#17171c 100%);color:#fff;overflow:hidden;border-top:5px solid ' + R + ';}' +
  '.fe-banda::before{content:"";position:absolute;inset:0;background:' + TOTEM + ';opacity:.45;pointer-events:none}' +
  '.fe-banda-in{position:relative;max-width:1280px;margin:0 auto;padding:40px 28px 64px;display:grid;grid-template-columns:minmax(260px,440px) 1fr auto;gap:36px;align-items:center}' +
  '.fe-foto{position:relative;border-radius:16px;overflow:hidden;border:3px solid ' + ORO + ';box-shadow:0 18px 40px rgba(0,0,0,.45)}' +
  '.fe-foto img{display:block;width:100%;height:auto}' +
  '.fe-foto span{position:absolute;left:12px;bottom:12px;background:rgba(30,30,36,.85);color:#fff;font:700 12px/1 Inter,sans-serif;padding:7px 10px;border-radius:8px;border-left:3px solid ' + R + '}' +
  '.fe-kicker{display:inline-block;background:' + OROMET + ';color:' + GRAF + ';font:800 11.5px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;padding:8px 12px;border-radius:6px;margin-bottom:14px}' +
  '.fe-texto h2{font-size:38px;line-height:1.1;margin:0 0 12px;color:#fff}' +
  '.fe-texto h2 span{color:' + R + ';text-shadow:0 0 1px rgba(255,255,255,.2)}' +
  '.fe-texto h2 em{font-style:normal;color:' + ORO + '}' +
  '.fe-texto p{margin:0 0 14px;color:#D9DBE0;font-size:16px;max-width:52ch}' +
  '.fe-lista{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}' +
  '.fe-lista li{border:1.5px solid ' + ACERO + ';color:#fff;border-radius:999px;padding:6px 12px;font:600 13px/1 Inter,sans-serif}' +
  '.fe-lado{display:grid;gap:12px;min-width:230px}' +
  '.fe-tarjeta{background:' + R + ';border:2px solid ' + ORO + ';border-radius:14px;padding:16px 18px;text-align:center;box-shadow:0 10px 26px rgba(215,25,32,.35)}' +
  '.fe-tarjeta small{display:block;font:700 11px/1.2 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#FFE7A8}' +
  '.fe-tarjeta b{display:block;font:800 20px/1.2 "Plus Jakarta Sans",Inter,sans-serif;margin-top:6px;color:#fff}' +
  '.fe-lado a{display:block;text-align:center;text-decoration:none;font:800 15px/1 "Plus Jakarta Sans",Inter,sans-serif;padding:14px 18px;border-radius:10px}' +
  '.fe-lado .fe-b1{background:' + OROMET + ';color:' + GRAF + '}' +
  '.fe-lado .fe-b2{background:#25D366;color:#fff}' +
  '.fe-grama{position:absolute;left:0;right:0;bottom:0;height:34px;background:' + GRAMA + ' repeat-x bottom left/120px 34px}' +
  '@media(max-width:900px){.fe-banda-in{grid-template-columns:1fr;text-align:center;justify-items:center;gap:22px;padding:28px 18px 56px}.fe-texto p{margin:0 auto 14px}.fe-lista{justify-content:center}.fe-texto h2{font-size:30px}.fe-lado{width:100%;max-width:340px}.fe-foto{max-width:420px}}' +
  '@media(max-width:600px){.fe-cinta{font-size:12px}.fe-cinta b{display:block;margin:0 0 2px}}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.body.classList.add('fe-on');

  function montar(){
    var cinta = document.createElement('div'); cinta.className = 'fe-cinta';
    cinta.innerHTML = '<b>FERIA INTERNACIONAL DE SAN SEBASTIÁN</b>Visítanos en el ' + STAND;
    document.body.insertBefore(cinta, document.body.firstChild);

    var sec = document.createElement('section'); sec.className = 'fe-banda'; sec.setAttribute('aria-label', 'Keys Cars en la Feria Internacional de San Sebastián');
    sec.innerHTML = '<div class="fe-banda-in">' +
      '<div class="fe-foto"><img src="/assets/feria-stand.webp" alt="' + STAND + ' en la Feria Internacional de San Sebastián" width="600" height="338" loading="lazy"><span>' + STAND + '</span></div>' +
      '<div class="fe-texto"><span class="fe-kicker">Feria Internacional de San Sebastián</span>' +
      '<h2>¡Te esperamos en <span>nuestro stand</span> con <em>Visalock</em>!</h2>' +
      '<p>Ven a conocer de cerca nuestras llaves, controles, cerraduras y candados. Te asesoramos en el momento y cotizas por WhatsApp.</p>' +
      '<ul class="fe-lista"><li>Cerraduras Visalock</li><li>Llaves con chip</li><li>Controles</li><li>Candados</li></ul></div>' +
      '<div class="fe-lado"><div class="fe-tarjeta"><small>Búscanos en la feria</small><b>' + STAND + '</b></div>' +
      '<a class="fe-b1" href="#catalogo">Ver catálogo</a><a class="fe-b2" id="feWa" href="#contacto" rel="noopener">Escríbenos por WhatsApp</a></div>' +
      '</div><div class="fe-grama" aria-hidden="true"></div>';
    var ref = document.getElementById('catalogo'); if (ref && ref.parentNode) ref.parentNode.insertBefore(sec, ref);
    try{ if (typeof WHATSAPP_NUMBER !== 'undefined') document.getElementById('feWa').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hola Keys Cars, los vi en la Feria de San Sebastián y quiero información.'); }catch(e){}

    var panel = document.querySelector('.game-panel');
    if (panel) panel.insertAdjacentHTML('afterbegin', '<div style="text-align:center"><span class="fe-badge">★ Edición Feria</span></div>');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
