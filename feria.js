/* Tema "Feria Internacional de San Sebastián" de Keys Cars. APROBADO por el cliente el 9/12/2026 (diseño "referencia").
   Colores tomados de la paleta del stand de Keys Cars: rojo Visalock #D71920, rojo vino #9E1218,
   grafito #1E1E24, gris acero #8A9099, gris perla #F2F2F4, blanco y dorado #C9962E (más el verde de la grama).
   Para probar: ?feria=1 (forzar) o ?feria=0 (apagar). Mientras FECHAS esté vacío, solo se ve forzándolo.
   Es solo decoración: no toca el catálogo ni los datos. Para quitarlo: borrar este archivo y su línea <script>. */
(function(){
  /* Fechas en que se muestra solo: [año, mes (1-12), día] de inicio y fin, ambos incluidos. Pendiente de confirmar. */
  var FECHAS = {desde:[2027,1,3], hasta:[2027,1,31]}; /* inicio confirmado por el cliente (3/1/2027); fin provisional 31/1/2027, pendiente de confirmar */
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

  var ESTILO = 'referencia';
  try{ var e = new URLSearchParams(location.search).get('estilo'); if (['referencia','portada','afiche','minimo','corporativo'].indexOf(e) >= 0) ESTILO = e; }catch(e){}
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

  /* ===== VARIANTES DE PRUEBA (?estilo=portada | afiche | minimo) ===== */
  css += '.fx-expo{display:block;height:64px;width:auto}' +
    '.fx-sello{display:inline-block;background:#fff;border-radius:12px;padding:7px;box-shadow:0 6px 18px rgba(0,0,0,.25)}' +
    '.fx-sello img{display:block;height:70px;width:auto}' +
    '.fx-kick{display:inline-block;font:800 12px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:' + ORO + ';margin-bottom:14px}' +
    '.fx-btns{display:flex;flex-wrap:wrap;gap:12px}' +
    '.fx-btns a,.fx-b1{text-decoration:none;font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;padding:15px 24px;border-radius:10px;display:inline-block}' +
    '.fx-b1{background:' + OROMET + ';color:' + GRAF + '!important;box-shadow:0 6px 18px rgba(0,0,0,.2)}' +
    '.fx-b2{background:#25D366;color:#fff}' +
    '.fx-foco{position:absolute;left:50%;top:46%;width:min(150%,760px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.92) 0%,rgba(255,240,235,.62) 38%,rgba(255,255,255,.18) 58%,rgba(255,255,255,0) 72%);pointer-events:none}' +
    '.fx-piso{position:absolute;left:50%;bottom:4%;width:78%;height:9%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.4),transparent)}' +
    '.fx-stand{position:relative;display:block;height:100%;width:auto;margin:0 auto;filter:drop-shadow(0 10px 14px rgba(0,0,0,.25))}' +
    /* A. portada */
    '.fx-portada{position:relative;background:radial-gradient(ellipse 70% 90% at 70% 40%,#E5322F,' + R + ' 45%,' + VINO + ' 100%);color:#fff;overflow:hidden;border-bottom:5px solid ' + ORO + '}' +
    '.fx-portada .fx-in{max-width:1180px;margin:0 auto;padding:28px 28px 0}' +
    '.fx-top{display:flex;align-items:center;gap:18px;padding-bottom:22px;border-bottom:1px solid rgba(255,255,255,.25)}' +
    '.fx-top .fx-expo{height:58px}' +
    '.fx-top-txt{flex:1;font:700 12px/1.4 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#FFE7A8;border-left:1px solid rgba(255,255,255,.4);padding-left:18px}' +
    '.fx-top .fx-sello img{height:58px}' +
    '.fx-grid{display:grid;grid-template-columns:1fr 1.1fr;gap:32px;align-items:end}' +
    '.fx-txt{padding:44px 0 56px}' +
    '.fx-portada .fx-kick{color:#FFE7A8}' +
    '.fx-portada h1{font:800 clamp(40px,5.2vw,66px)/1.02 "Plus Jakarta Sans",Inter,sans-serif;margin:0 0 18px;letter-spacing:-.02em;color:#fff}' +
    '.fx-portada p{font-size:17px;line-height:1.55;color:#FFE3E3;margin:0 0 28px;max-width:44ch}' +
    '.fx-esc{position:relative;height:440px}' +
    /* B. afiche */
    '.fx-afiche-sec{background:' + PERLA + ';padding:56px 20px}' +
    '.fx-afiche{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr 1.2fr;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(30,30,36,.25);outline:6px solid ' + ORO + ';outline-offset:-6px}' +
    '.fx-af-izq{position:relative;background:radial-gradient(ellipse 80% 80% at 50% 45%,#E5322F,' + R + ' 50%,' + VINO + ');height:480px;padding:36px 20px 20px;clip-path:polygon(0 0,100% 0,88% 100%,0 100%);margin-right:-60px;z-index:1}' +
    '.fx-af-izq .fx-stand{height:92%}' +
    '.fx-af-der{background:' + GRAF + ';color:#fff;padding:48px 48px 40px 96px;display:flex;flex-direction:column;justify-content:center}' +
    '.fx-af-der h2{font:900 clamp(38px,4.6vw,62px)/1 "Plus Jakarta Sans",Inter,sans-serif;margin:0 0 18px;letter-spacing:-.02em}' +
    '.fx-af-der h2 span{color:#fff}.fx-af-der h2 em{font-style:normal;color:' + ORO + '}' +
    '.fx-af-der p{color:#C9CCD2;font-size:16.5px;line-height:1.55;margin:0 0 26px;max-width:44ch}.fx-af-der p b{color:#fff}' +
    '.fx-af-logos{display:flex;align-items:center;gap:22px;margin-top:30px;padding-top:22px;border-top:1px solid #3a3a42}' +
    '.fx-af-logos .fx-expo{height:54px}.fx-af-logos .fx-sello img{height:54px}' +
    /* C. mínimo */
    '.fx-minimo-sec{background:' + PERLA + ';padding:36px 20px 8px}' +
    '.fx-minimo{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:26px;background:' + GRAF + ';border-radius:16px;padding:18px 24px;border-left:6px solid ' + R + ';box-shadow:0 10px 30px rgba(30,30,36,.18)}' +
    '.fx-mi-logos{display:flex;align-items:center;gap:16px}.fx-mi-logos .fx-expo{height:46px}.fx-mi-logos .fx-sello{padding:4px;border-radius:8px}.fx-mi-logos .fx-sello img{height:46px}' +
    '.fx-mi-txt{flex:1;color:#fff}.fx-mi-txt b{display:block;font:700 17px/1.3 "Plus Jakarta Sans",Inter,sans-serif}.fx-mi-txt span{display:block;color:#B9BCC4;font-size:14px;margin-top:4px}' +
    '@media(max-width:900px){.fx-grid{grid-template-columns:1fr}.fx-txt{padding:30px 0 10px;text-align:center}.fx-txt p{margin-left:auto;margin-right:auto}.fx-btns{justify-content:center}.fx-esc{height:340px}' +
      '.fx-afiche{grid-template-columns:1fr}.fx-af-izq{clip-path:none;margin:0;height:340px}.fx-af-der{padding:32px 24px;text-align:center;align-items:center}.fx-af-logos{justify-content:center}' +
      '.fx-minimo{flex-direction:column;text-align:center}}' +
    '@media(max-width:600px){.fx-top{flex-wrap:wrap;justify-content:center;text-align:center}.fx-top-txt{flex-basis:100%;order:3;border:0;padding:0;font-size:10.5px}.fx-top .fx-expo,.fx-top .fx-sello img{height:46px}.fx-btns a{flex:1 1 100%;text-align:center}.fx-esc{height:300px}.fx-af-izq{height:300px}}';

  /* ===== ESTILO ELEGIDO (referencia del cliente): texto a la izquierda, stand realista en salón a la derecha ===== */
  css += '.fr-sec{position:relative;overflow:hidden;color:#fff;border-top:4px solid ' + R + ';background:radial-gradient(ellipse 55% 90% at 0% 30%,rgba(120,16,22,.55),transparent 65%),linear-gradient(90deg,#1c1c21 0%,#1e1e24 50%,#141418 100%);min-height:clamp(560px,44vw,700px);display:flex;align-items:center}' +
    '.fr-img{position:absolute;top:0;right:0;bottom:0;width:min(50%,860px);background:url("/assets/feria-escena-stand.webp") left center/cover no-repeat;' +
      '-webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.75) 5%,#000 10%);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.75) 5%,#000 10%)}' +
    '.fr-in{position:relative;z-index:1;width:100%;max-width:1240px;margin:0 auto;padding:64px 28px}' +
    '.fr-txt{max-width:min(620px,calc(50vw - 100px))}' +
    '.fr-txt .fe-expo{margin-bottom:28px}' +
    '.fr-txt .fe-expo-txt b{color:' + ORO + '}' +
    '.fr-txt h2{font:800 clamp(36px,3.9vw,52px)/1.06 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.02em;margin:0 0 14px;color:#fff}' +
    '.fr-txt h2 span{color:' + R + '}' +
    '.fr-txt .fe-sub{color:' + ORO + ';font:700 clamp(17px,1.6vw,21px)/1.3 "Plus Jakarta Sans",Inter,sans-serif;margin:0 0 14px}' +
    '.fr-txt p{color:#D3D5DB;font-size:16.5px;line-height:1.6;margin:0 0 22px;max-width:56ch}' +
    '.fr-marcas{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0 0 26px;padding:0}' +
    '.fr-marcas li{border:1.5px solid #4a4a54;border-radius:999px;padding:7px 12px;font:600 12.5px/1 Inter,sans-serif;color:#fff;background:rgba(255,255,255,.03)}' +
    '.fr-marcas li:last-child{color:' + ORO + ';border-color:rgba(201,150,46,.55)}' +
    '.fr-btns{display:flex;flex-wrap:wrap;gap:14px}' +
    '.fr-btns a{text-decoration:none;font:700 16px/1 "Plus Jakarta Sans",Inter,sans-serif;padding:17px 26px;border-radius:10px;transition:transform .15s}' +
    '.fr-btns a:hover{transform:translateY(-1px)}' +
    '.fr-b1{background:linear-gradient(180deg,#F6DA7A,#E3B83F 55%,#C9962E);color:' + GRAF + ';box-shadow:0 8px 22px rgba(227,184,63,.28)}' +
    '.fr-b2{background:linear-gradient(180deg,#2EE57A,#1FB95C);color:#fff;box-shadow:0 8px 24px rgba(37,211,102,.35)}' +
    '@media(max-width:1000px){.fr-sec{display:block;min-height:0}.fr-img{position:relative;width:100%;height:auto;aspect-ratio:1440/1334;max-height:620px;background-position:center;-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 14%);mask-image:linear-gradient(180deg,transparent 0%,#000 14%)}.fr-in{padding:44px 22px 10px}.fr-txt{max-width:none;text-align:center}.fr-txt .fe-expo{justify-content:center}.fr-txt p{margin-left:auto;margin-right:auto}.fr-marcas,.fr-btns{justify-content:center}.fr-sec{display:flex;flex-direction:column-reverse}}' +
    '@media(max-width:600px){.fr-btns a{flex:1 1 100%;text-align:center}.fr-txt .fe-expo{flex-direction:column;gap:12px}.fr-txt .fe-expo-txt{border-left:0;border-top:1px solid ' + ORO + ';padding:10px 0 0;text-align:center}.fr-txt .fe-expo-txt br{display:none}}';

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
    var ref = document.getElementById('catalogo');
    var EXPO = '<img class="fx-expo" src="/assets/feria-expo-tachira.webp" alt="Expo Feria Táchira 2027" width="720" height="248">';
    var FISS = '<span class="fx-sello"><img src="/assets/feria-fiss-logo.webp" alt="FISS 2027" width="760" height="964"></span>';
    var STANDIMG = '<img class="fx-stand" src="/assets/feria-stand-frente.webp" alt="Stand de Keys Cars Motos &amp; House en la feria" width="620" height="640">';
    var BTNS = '<div class="fx-btns"><a class="fx-b1" href="#catalogo">Ver catálogo</a><a class="fx-b2 fe-wa" href="#contacto" rel="noopener">Escríbenos por WhatsApp</a></div>';
    if (ESTILO === 'referencia'){
      var rf = document.createElement('section'); rf.className = 'fr-sec'; rf.setAttribute('aria-label', 'Keys Cars en la Feria Internacional de San Sebastián 2027');
      rf.innerHTML = '<div class="fr-img" role="img" aria-label="Stand de Keys Cars Motos &amp; House en la feria, con la credencial de expositor FISS 2027"></div>' +
        '<div class="fr-in"><div class="fr-txt">' +
          '<div class="fe-expo"><img src="/assets/feria-expo-tachira.webp" alt="Expo Feria Táchira 2027" width="720" height="248"><span class="fe-expo-txt"><b>Feria Internacional <br>de San Sebastián 2027</b></span></div>' +
          '<h2>¡Te esperamos <br>en <span>nuestro stand</span>!</h2>' +
          '<strong class="fe-sub">Todas las marcas del ramo, en un solo lugar.</strong>' +
          '<p>Llaves, controles, cerraduras, candados y equipos de programación para tu carro, tu moto y tu casa. Te asesoramos en el momento y cotizas por WhatsApp.</p>' +
          '<ul class="fr-marcas"><li>Visalock</li><li>CISA</li><li>Xhorse</li><li>KEYDIY</li><li>Silca</li><li>Flexon</li><li>Yes</li><li>Ferco</li><li>y más</li></ul>' +
          '<div class="fr-btns"><a class="fr-b1" href="#catalogo">Ver catálogo</a><a class="fr-b2 fe-wa" href="#contacto" rel="noopener">Escríbenos por WhatsApp</a></div>' +
        '</div></div>';
      if (ref && ref.parentNode) ref.parentNode.insertBefore(rf, ref);
    } else if (ESTILO === 'corporativo'){
      if (ref && ref.parentNode) ref.parentNode.insertBefore(sec, ref);
    } else if (ESTILO === 'portada'){
      var hero = document.querySelector('.hero');
      var po = document.createElement('section'); po.className = 'fx-portada'; po.setAttribute('aria-label', 'Keys Cars en la Feria Internacional de San Sebastián 2027');
      po.innerHTML = '<div class="fx-in">' +
        '<div class="fx-top">' + EXPO + '<span class="fx-top-txt">Feria Internacional de San Sebastián 2027</span>' + FISS + '</div>' +
        '<div class="fx-grid"><div class="fx-txt"><span class="fx-kick">Expositor oficial</span><h1>¡Visítanos en<br>nuestro stand!</h1>' +
        '<p>Todas las marcas del ramo de la cerrajería automotriz y residencial, en un solo lugar. Te asesoramos en el momento.</p>' + BTNS + '</div>' +
        '<div class="fx-esc"><span class="fx-foco"></span><span class="fx-piso"></span>' + STANDIMG + '</div></div></div>';
      if (hero && hero.parentNode){ hero.parentNode.insertBefore(po, hero); hero.style.display = 'none'; }
    } else if (ESTILO === 'afiche'){
      var af = document.createElement('section'); af.className = 'fx-afiche-sec'; af.setAttribute('aria-label', 'Keys Cars en la Feria Internacional de San Sebastián 2027');
      af.innerHTML = '<div class="fx-afiche">' +
        '<div class="fx-af-izq"><span class="fx-foco"></span><span class="fx-piso"></span>' + STANDIMG + '</div>' +
        '<div class="fx-af-der"><span class="fx-kick">Feria Internacional de San Sebastián</span>' +
        '<h2><span>KEYS CARS</span><br>EN LA <em>FISS 2027</em></h2>' +
        '<p>Visítanos en el <b>Stand Keys Cars Motos &amp; House</b>. Todas las marcas del ramo, en un solo lugar.</p>' + BTNS +
        '<div class="fx-af-logos">' + EXPO + FISS + '</div></div></div>';
      if (ref && ref.parentNode) ref.parentNode.insertBefore(af, ref);
    } else if (ESTILO === 'minimo'){
      var mi = document.createElement('section'); mi.className = 'fx-minimo-sec'; mi.setAttribute('aria-label', 'Keys Cars en la Feria Internacional de San Sebastián 2027');
      mi.innerHTML = '<div class="fx-minimo"><div class="fx-mi-logos">' + EXPO + FISS + '</div>' +
        '<div class="fx-mi-txt"><b>Estamos en la Feria Internacional de San Sebastián 2027</b><span>Visítanos en el Stand Keys Cars Motos &amp; House · Todas las marcas del ramo</span></div>' +
        '<a class="fx-b1" href="#catalogo">Ver catálogo →</a></div>';
      if (ref && ref.parentNode) ref.parentNode.insertBefore(mi, ref);
    }
    try{ if (typeof WHATSAPP_NUMBER !== 'undefined') [].forEach.call(document.querySelectorAll('#feWa,.fe-wa'), function(a){ a.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hola Keys Cars, los vi en la Feria de San Sebastián y quiero información.'); }); }catch(e){}

    var panel = document.querySelector('.game-panel');
    if (panel){
      panel.insertAdjacentHTML('afterbegin', '<div class="fe-toldo" aria-hidden="true"></div>');
      var h3 = panel.querySelector('h3');
      if (h3) h3.insertAdjacentHTML('beforebegin', '<div style="text-align:center"><span class="fe-badge">★ Edición Feria · FISS 2027</span></div>');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
