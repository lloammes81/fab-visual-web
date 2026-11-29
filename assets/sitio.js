/* Fab-Visual — funciones de la página (idioma, menú, formulario, calculadora, etc.) */
(function(){
  var C = window.FV_CONFIG || {};
  var root = document.documentElement;
  var $ = function(s){ return document.querySelector(s); };
  var $$ = function(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };

  var T = {
    es:{ ph:{fNom:'Tu nombre',fCom:'Nombre de tu compañía',fMail:'tu@correo.com',fTel:'(000) 000-0000',fMsg:'Cuéntanos cuántos camiones tienes y qué necesitas…'},
         subj:'Fab-Visual: consulta sobre ', falta:'Escribe tu nombre, tu correo y el mensaje.', menu:'Menú',
         enviando:'Enviando…', ok:'¡Listo! Recibimos tu mensaje y te respondemos pronto.', err:'No se pudo enviar. Escríbenos a support@fab-visual.net o inténtalo de nuevo.',
         limite:'Enviaste varios mensajes seguidos. Espera un rato o escríbenos a support@fab-visual.net.',
         espera:'Quiero entrar a la lista de espera de ', esperaFin:'. Avísenme cuando salga.',
         wa:'Hola, vi la página de Fab-Visual y quiero información.', cerrar:'Cerrar', ant:'Anterior', sig:'Siguiente',
         fnoteMail:'Al enviar se abre tu programa de correo con el mensaje listo para mandar a support@fab-visual.net.',
         fnoteForm:'Tu mensaje nos llega directo. Te respondemos personalmente.' },
    en:{ ph:{fNom:'Your name',fCom:'Your company name',fMail:'you@email.com',fTel:'(000) 000-0000',fMsg:'Tell us how many trucks you run and what you need…'},
         subj:'Fab-Visual: inquiry about ', falta:'Please enter your name, email and message.', menu:'Menu',
         enviando:'Sending…', ok:'Done! We got your message and will get back to you soon.', err:"Couldn't send. Email us at support@fab-visual.net or try again.",
         limite:'You sent several messages in a row. Please wait a bit or email us at support@fab-visual.net.',
         espera:'I want to join the waiting list for ', esperaFin:'. Let me know when it launches.',
         wa:"Hi, I saw the Fab-Visual website and I'd like more information.", cerrar:'Close', ant:'Previous', sig:'Next',
         fnoteMail:'Sending opens your email app with the message ready to go to support@fab-visual.net.',
         fnoteForm:'Your message comes straight to us. We answer personally.' }
  };
  var titles = { es: root.getAttribute('data-title-es') || document.title, en: root.getAttribute('data-title-en') || document.title };
  var lang = function(){ return root.getAttribute('data-lang') === 'en' ? 'en' : 'es'; };

  /* ── idioma ── */
  function guardar(l){ try{ localStorage.setItem('fv-lang', l); }catch(e){} }
  function leer(){ try{ return localStorage.getItem('fv-lang'); }catch(e){ return null; } }
  var alCambiar = [];
  function poner(l){
    if(!T[l]) l = 'es';
    root.lang = l; root.setAttribute('data-lang', l); document.title = titles[l];
    Object.keys(T[l].ph).forEach(function(id){ var el = document.getElementById(id); if(el) el.placeholder = T[l].ph[id]; });
    $$('option[data-'+l+']').forEach(function(o){ o.textContent = o.getAttribute('data-'+l); });
    $$('.lang button').forEach(function(b){ var on = b.getAttribute('data-set') === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    var m = $('#menu'); if(m) m.setAttribute('aria-label', T[l].menu);
    alCambiar.forEach(function(f){ f(l); });
  }
  $$('.lang button').forEach(function(b){ b.addEventListener('click', function(){ var l = b.getAttribute('data-set'); poner(l); guardar(l); }); });

  /* ── menú en el celular ── */
  var menu = $('#menu'), links = $('#links');
  if(menu && links){
    menu.addEventListener('click', function(){ var o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
    links.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ links.classList.remove('open'); menu.setAttribute('aria-expanded', false); }); });
  }

  /* ── borde de la barra al bajar ── */
  var hd = $('header');
  if(hd){ var sc = function(){ hd.classList.toggle('sc', window.scrollY > 8); }; sc(); window.addEventListener('scroll', sc, {passive:true}); }

  /* ── formulario ── */
  var form = $('#form'), prodSel = $('#fProd'), msg = $('#fMsg');
  function elegir(prod, texto){
    if(prodSel && prod) prodSel.value = prod;
    if(msg && texto && !msg.value.trim()) msg.value = texto;
  }
  $$('[data-prod]').forEach(function(a){
    a.addEventListener('click', function(){
      var p = a.getAttribute('data-prod'), l = lang(), txt = '';
      if(a.hasAttribute('data-espera')){
        var o = prodSel && prodSel.querySelector('option[value="'+p+'"]');
        txt = T[l].espera + (o ? (o.getAttribute('data-'+l) || o.textContent) : p) + T[l].esperaFin;
      }
      elegir(p, txt);
    });
  });
  // Llegar desde otra página con index.html?producto=…(&espera=1)#contacto
  var desdeUrl = null;
  if(C.descarga) document.querySelectorAll('[data-descarga]').forEach(function(a){ a.href = C.descarga; });
  try{ var q = new URLSearchParams(location.search); if(q.get('producto')) desdeUrl = { p: q.get('producto'), espera: !!q.get('espera') }; }catch(e){}

  if(form){
    var fnote = form.querySelector('.fnote [lang="es"]'), fnoteEn = form.querySelector('.fnote [lang="en"]');
    if(C.formEndpoint){ if(fnote) fnote.textContent = T.es.fnoteForm; if(fnoteEn) fnoteEn.textContent = T.en.fnoteForm; }
    var aviso = function(clase, texto){
      var p = form.querySelector('.fmsg');
      if(!p){ p = document.createElement('p'); p.setAttribute('role','status'); form.appendChild(p); }
      p.className = 'fmsg ' + clase; p.textContent = texto;
    };
    // Mensaje enviado: número de confirmación en pantalla (y aviso de que llegó al correo).
    var confirmado = function(l, num, correo, enviado){
      var p = form.querySelector('.fmsg');
      if(!p){ p = document.createElement('p'); p.setAttribute('role','status'); form.appendChild(p); }
      p.className = 'fmsg ok fconf'; p.textContent = '';
      var t1 = document.createElement('b'); t1.textContent = l === 'en' ? 'Done! We got your message.' : '¡Listo! Recibimos tu mensaje.';
      var t2 = document.createElement('span'); t2.textContent = l === 'en' ? 'Your confirmation number' : 'Tu número de confirmación';
      var t3 = document.createElement('strong'); t3.textContent = num;
      var t4 = document.createElement('small');
      t4.textContent = enviado ? (l === 'en' ? 'We also sent it to ' + correo + '. We will answer you personally soon.' : 'También te lo enviamos a ' + correo + '. Te respondemos personalmente muy pronto.')
                               : (l === 'en' ? 'Keep this number. We will answer you personally soon.' : 'Guarda este número. Te respondemos personalmente muy pronto.');
      [t1, t2, t3, t4].forEach(function(x){ p.appendChild(x); });
      p.scrollIntoView({behavior:'smooth', block:'center'});
    };
    // Teléfono con sus espacios mientras se escribe: 5612368835 → (561) 236-8835.
    // Si empieza con + (otro país) se deja como lo escriba el cliente.
    var tel = document.getElementById('fTel');
    if(tel){
      tel.setAttribute('inputmode', 'tel'); tel.setAttribute('maxlength', '22');
      var formatoTel = function(val){
        if(/^\s*\+/.test(val) && !/^\s*\+\s*1/.test(val)) return val;
        var d = val.replace(/\D/g, ''), pre = '';
        if(d.length > 10 && d[0] === '1'){ pre = '+1 '; d = d.slice(1); }
        d = d.slice(0, 10);
        if(!d) return pre.trim();
        if(d.length < 4) return pre + '(' + d;
        if(d.length < 7) return pre + '(' + d.slice(0,3) + ') ' + d.slice(3);
        return pre + '(' + d.slice(0,3) + ') ' + d.slice(3,6) + '-' + d.slice(6);
      };
      tel.addEventListener('input', function(e){
        if(e.inputType && e.inputType.indexOf('delete') === 0) return;   // al borrar, no se reacomoda
        var n = formatoTel(tel.value); if(n !== tel.value) tel.value = n;
      });
      tel.addEventListener('blur', function(){ tel.value = formatoTel(tel.value); });
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var l = lang(), v = function(id){ var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      if(!v('fNom') || !v('fMail') || !v('fMsg')){ aviso('err', T[l].falta); return; }
      if(form.querySelector('.hp input') && form.querySelector('.hp input').value) return; // robot
      var o = prodSel.options[prodSel.selectedIndex], prod = o.textContent;
      var datos = { nombre:v('fNom'), compania:v('fCom'), correo:v('fMail'), telefono:v('fTel'), producto:prod, mensaje:v('fMsg'), idioma:l, pagina:location.pathname };
      if(C.formEndpoint){
        var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
        var txt = btn.innerHTML; btn.textContent = T[l].enviando;
        datos.producto = o.value || prod;
        fetch(C.formEndpoint, { method:'POST', headers:{'Accept':'application/json','Content-Type':'application/json'},
          body: JSON.stringify(datos) })
          .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){
            if(!r.ok || j.ok === false){ var e = new Error(r.status); e.status = r.status; throw e; }
            form.reset();
            if(j.confirmacion) confirmado(l, j.confirmacion, datos.correo, j.enviado !== false);
            else aviso('ok', T[l].ok); }); })
          .catch(function(e){ aviso('err', e && e.status === 429 ? T[l].limite : T[l].err); })
          .then(function(){ btn.disabled = false; btn.innerHTML = txt; });
        return;
      }
      var cuerpo = [(l==='es'?'Nombre: ':'Name: ')+datos.nombre, (l==='es'?'Compañía: ':'Company: ')+datos.compania, (l==='es'?'Correo: ':'Email: ')+datos.correo,
                    (l==='es'?'Teléfono: ':'Phone: ')+datos.telefono, (l==='es'?'Me interesa: ':'Interested in: ')+prod, '', datos.mensaje].join('\n');
      location.href = 'mailto:support@fab-visual.net?subject=' + encodeURIComponent(T[l].subj + prod) + '&body=' + encodeURIComponent(cuerpo);
    });
  }

  /* ── Descargar DumpTrack Pro: pide nombre+correo, genera un código ──
     (ver functions/index.js → pedirDescarga, y admin-dev.html → "Mensajes
     del sitio" no aplica acá: esto se valida al registrar la empresa en
     la app, ver app.py → register_company). Sin estos elementos (otras
     páginas) no hace nada. */
  (function(){
    var btn = document.getElementById('descBtn'), band0 = document.getElementById('descargar'),
        bandForm = document.getElementById('descForm'), bandListo = document.getElementById('descListo'),
        pedir = document.getElementById('descPedir');
    if(!btn || !bandForm || !bandListo || !pedir) return;
    var err = document.getElementById('descErr');
    var mostrarErr = function(msg){ if(!err) return; err.className = 'fmsg err'; err.hidden = false; err.textContent = msg; };
    btn.addEventListener('click', function(){ band0.hidden = true; bandForm.hidden = false; });
    pedir.addEventListener('click', function(){
      var l = lang();
      var nom = (document.getElementById('descNom').value || '').trim();
      var mail = (document.getElementById('descMail').value || '').trim();
      if(err) err.hidden = true;
      if(!nom || !mail){ mostrarErr(T[l].falta); return; }
      if(!C.pedirDescargaEndpoint){ mostrarErr(T[l].err); return; }
      pedir.disabled = true; var txt = pedir.innerHTML; pedir.textContent = T[l].enviando;
      fetch(C.pedirDescargaEndpoint, { method:'POST', headers:{'Accept':'application/json','Content-Type':'application/json'},
        body: JSON.stringify({ nombre:nom, correo:mail }) })
        .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){
          if(!r.ok || j.ok === false){ var e = new Error(r.status); e.status = r.status; throw e; }
          bandForm.hidden = true; bandListo.hidden = false;
          var cc = document.getElementById('descCodigo'); if(cc) cc.textContent = j.codigo || '';
        }); })
        .catch(function(e){ pedir.disabled = false; pedir.innerHTML = txt;
          mostrarErr(e && e.status === 429 ? T[l].limite : T[l].err); });
    });
  })();

  /* ── WhatsApp ── */
  var waNum = String(C.whatsapp || '').replace(/\D/g, '');
  if(waNum){
    var wa = document.createElement('a');
    wa.className = 'wa'; wa.target = '_blank'; wa.rel = 'noopener';
    wa.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg><span class="t"><span lang="es">Escríbenos</span><span lang="en">Message us</span></span>';
    var setWa = function(l){ wa.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(T[l].wa); wa.setAttribute('aria-label', 'WhatsApp'); };
    alCambiar.push(setWa);
    document.body.appendChild(wa);
    $$('[data-wa]').forEach(function(el){ el.hidden = false; var a = el.querySelector('a'); if(a){ alCambiar.push(function(l){ a.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(T[l].wa); }); } });
  }

  /* ── precio ── */
  if(C.precioDesde){
    $$('[data-precio]').forEach(function(el){
      el.innerHTML = '<span lang="es">Desde</span><span lang="en">From</span> ' + esc(C.precioDesde) +
        ' <small><span lang="es">' + esc((C.precioPeriodo||{}).es || '') + '</span><span lang="en">' + esc((C.precioPeriodo||{}).en || '') + '</span></small>';
    });
  }

  /* ── video ── */
  var vSec = $('#video');
  if(vSec && C.video){
    var box = vSec.querySelector('.vid'), v = String(C.video);
    if(/\.(mp4|webm)$/i.test(v)) box.innerHTML = '<video src="' + esc(v) + '" controls preload="metadata" playsinline></video>';
    else box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v) + '?rel=0" title="DumpTrack Pro" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    vSec.hidden = false;
  }

  /* ── capturas + visor ── */
  var gSec = $('#capturas'), caps = (C.capturas || []).filter(function(c){ return c && c.img; });
  if(gSec && caps.length){
    var gal = gSec.querySelector('.gal');
    gal.innerHTML = caps.map(function(c, i){
      return '<button type="button" data-i="' + i + '"><img src="' + esc(c.img) + '" alt="" loading="lazy"><span><span lang="es">' + esc(c.es) + '</span><span lang="en">' + esc(c.en || c.es) + '</span></span></button>';
    }).join('');
    gSec.hidden = false;
    var lb = null, cur = 0, ultimo = null;
    var mostrar = function(i){
      cur = (i + caps.length) % caps.length;
      lb.querySelector('img').src = caps[cur].img;
      lb.querySelector('p').innerHTML = '<span lang="es">' + esc(caps[cur].es) + '</span><span lang="en">' + esc(caps[cur].en || caps[cur].es) + '</span>';
    };
    var cerrar = function(){ if(lb){ lb.remove(); lb = null; document.removeEventListener('keydown', teclas); if(ultimo) ultimo.focus(); } };
    var teclas = function(e){ if(e.key === 'Escape') cerrar(); if(e.key === 'ArrowRight') mostrar(cur + 1); if(e.key === 'ArrowLeft') mostrar(cur - 1); };
    gal.addEventListener('click', function(e){
      var b = e.target.closest('button[data-i]'); if(!b) return;
      ultimo = b; var l = lang();
      lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true');
      lb.innerHTML = '<div><img alt=""><p></p></div><button class="x" aria-label="' + T[l].cerrar + '">×</button>' +
        (caps.length > 1 ? '<button class="pv" aria-label="' + T[l].ant + '">‹</button><button class="nx" aria-label="' + T[l].sig + '">›</button>' : '');
      lb.addEventListener('click', function(ev){
        if(ev.target === lb || ev.target.classList.contains('x')) cerrar();
        else if(ev.target.classList.contains('pv')) mostrar(cur - 1);
        else if(ev.target.classList.contains('nx')) mostrar(cur + 1);
      });
      document.body.appendChild(lb); mostrar(+b.getAttribute('data-i'));
      document.addEventListener('keydown', teclas); lb.querySelector('.x').focus();
    });
  }

  /* ── testimonios ── */
  var tSec = $('#testimonios'), tes = (C.testimonios || []).filter(function(t){ return t && t.nombre && (t.es || t.en); });
  if(tSec && tes.length){
    tSec.querySelector('.testi').innerHTML = tes.map(function(t){
      var cam = t.camiones ? ' · ' + esc(t.camiones) + ' <span lang="es">camiones</span><span lang="en">trucks</span>' : '';
      return '<figure><blockquote><span lang="es">' + esc(t.es || t.en) + '</span><span lang="en">' + esc(t.en || t.es) + '</span></blockquote>' +
             '<figcaption><b>' + esc(t.nombre) + '</b>' + esc(t.compania || '') + cam + '</figcaption></figure>';
    }).join('');
    tSec.hidden = false;
  }

  /* ── calculadora ── */
  var calc = $('#calc');
  if(calc){
    var num = function(id){ var n = parseFloat(document.getElementById(id).value); return isFinite(n) && n > 0 ? n : 0; };
    var fmt = function(n, d){ return n.toLocaleString(lang() === 'es' ? 'es-US' : 'en-US', {maximumFractionDigits: d || 0}); };
    var calcular = function(){
      var semana = (num('cCho') * num('cMinCho') + num('cCam') * num('cMinCam')) / 60;
      var anio = semana * 52, dinero = anio * num('cHora');
      $('#rSem').textContent = fmt(semana, 1);
      $('#rAnio').textContent = fmt(anio);
      $('#rDin').textContent = '$' + fmt(dinero);
      $('#rDias').textContent = fmt(anio / 8);
    };
    calc.addEventListener('input', calcular);
    alCambiar.push(calcular);
  }

  /* ── estadísticas (Cloudflare Web Analytics, sin cookies) ── */
  if(C.cloudflareToken){
    var s = document.createElement('script'); s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({token: C.cloudflareToken})); document.head.appendChild(s);
  }

  /* ── aparición suave al bajar ── */
  var els = $$('.rv');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }); }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){ io.observe(el); });
  } else els.forEach(function(el){ el.classList.add('in'); });

  var ano = $('#ano'); if(ano) ano.textContent = new Date().getFullYear();

  poner(leer() || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'));

  if(desdeUrl && prodSel){
    var l0 = lang(), o0 = prodSel.querySelector('option[value="' + desdeUrl.p.replace(/"/g, '') + '"]');
    if(o0) elegir(desdeUrl.p, desdeUrl.espera ? T[l0].espera + (o0.getAttribute('data-' + l0) || o0.textContent) + T[l0].esperaFin : '');
  }
})();

/* ── ambiente futurista: luces de fondo, red de nodos, gráfico en vivo, luz bajo el cursor ── */
(function(){
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var amb = document.createElement('div'); amb.className = 'amb'; amb.setAttribute('aria-hidden','true');
  amb.innerHTML = '<i></i><i></i><i></i>'; document.body.insertBefore(amb, document.body.firstChild);
  if(quieto) return;

  // red de nodos (como la línea con círculos del logo) en el encabezado de cada página
  document.querySelectorAll('.hero,.phero').forEach(function(sec){
    var cv = document.createElement('canvas'); cv.className = 'red'; cv.setAttribute('aria-hidden','true');
    sec.insertBefore(cv, sec.firstChild);
    var cx = cv.getContext('2d'), W = 0, H = 0, pts = [], vivo = false, raf = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = {x:-999, y:-999};
    function medir(){
      W = sec.clientWidth; H = sec.clientHeight; cv.width = W*dpr; cv.height = H*dpr; cx.setTransform(dpr,0,0,dpr,0,0);
      var n = Math.round(Math.min(70, W*H/16000)); pts = [];
      for(var i=0;i<n;i++) pts.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.8+1.1});
    }
    function cuadro(){
      cx.clearRect(0,0,W,H);
      for(var i=0;i<pts.length;i++){
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if(p.x<0||p.x>W) p.vx*=-1;
        if(p.y<0||p.y>H) p.vy*=-1;
        for(var j=i+1;j<pts.length;j++){
          var q = pts[j], dx = p.x-q.x, dy = p.y-q.y, d = dx*dx+dy*dy;
          if(d < 16000){ cx.strokeStyle = 'rgba(63,184,180,'+(0.38*(1-d/16000))+')'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(q.x,q.y); cx.stroke(); }
        }
        var mx = p.x-mouse.x, my = p.y-mouse.y, md = mx*mx+my*my;
        if(md < 26000){ cx.strokeStyle = 'rgba(116,214,207,'+(0.45*(1-md/26000))+')'; cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(mouse.x,mouse.y); cx.stroke(); }
        cx.fillStyle = 'rgba(130,225,218,.95)'; cx.beginPath(); cx.arc(p.x,p.y,p.r,0,6.283); cx.fill();
      }
      raf = vivo ? requestAnimationFrame(cuadro) : 0;
    }
    function arrancar(){ if(!vivo && !document.hidden){ vivo = true; raf = requestAnimationFrame(cuadro); } }
    function parar(){ vivo = false; if(raf) cancelAnimationFrame(raf); raf = 0; }
    medir();
    var t; window.addEventListener('resize', function(){ clearTimeout(t); t = setTimeout(medir, 200); });
    sec.addEventListener('pointermove', function(e){ var b = sec.getBoundingClientRect(); mouse.x = e.clientX-b.left; mouse.y = e.clientY-b.top; });
    sec.addEventListener('pointerleave', function(){ mouse.x = mouse.y = -999; });
    if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ if(es[0].isIntersecting) arrancar(); else parar(); }).observe(sec); } else arrancar();
    document.addEventListener('visibilitychange', function(){ if(document.hidden) parar(); else arrancar(); });
  });

  // gráfico del panel de ejemplo "en vivo"
  var barras = document.querySelectorAll('.mock .bars i');
  if(barras.length){
    var base = [].map.call(barras, function(b){ return parseFloat(b.style.height) || 50; });
    setInterval(function(){
      if(document.hidden) return;
      barras.forEach(function(b,i){ var v = base[i] + (Math.random()-.5)*22; b.style.height = Math.max(25, Math.min(100, v))+'%'; });
    }, 2600);
  }

  // luz que sigue al cursor en las tarjetas
  if(matchMedia('(hover: hover)').matches){
    document.querySelectorAll('.prod,.feat,.ver,.guide').forEach(function(c){
      if(getComputedStyle(c).position === 'static') c.style.position = 'relative';
      var s = document.createElement('span'); s.className = 'spot'; s.setAttribute('aria-hidden','true');
      c.insertBefore(s, c.firstChild); c.classList.add('spot-on');
      c.addEventListener('pointermove', function(e){ var b = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX-b.left)+'px'); c.style.setProperty('--my', (e.clientY-b.top)+'px'); });
    });
  }
})();

/* ── pantallas del programa en tarjetas: orden y giro al azar, una destacada a la vez, visor en grande ── */
(function(){
  var caja = document.querySelector('.tjs'); if (!caja) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cards = [].slice.call(caja.querySelectorAll('.tj'));
  function azar(a, b){ return a + Math.random() * (b - a); }
  // orden al azar en cada visita
  for (var i = cards.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cards[i]; cards[i] = cards[j]; cards[j] = t; }
  cards.forEach(function(c){
    caja.appendChild(c);
    c.style.setProperty('--r', azar(-4, 4).toFixed(1) + 'deg');
    c.style.setProperty('--y', Math.round(azar(-14, 14)) + 'px');
    c.style.setProperty('--d', azar(5.5, 9).toFixed(1) + 's');
    c.style.setProperty('--dl', (-azar(0, 8)).toFixed(1) + 's');
  });

  // filtro por versión
  var filtro = 'todo';
  document.querySelectorAll('.tjs-filtro button').forEach(function(b){
    b.addEventListener('click', function(){
      filtro = b.dataset.f;
      document.querySelectorAll('.tjs-filtro button').forEach(function(x){ x.classList.toggle('on', x === b); });
      cards.forEach(function(c){
        var ver = filtro === 'todo' || c.dataset.ed === filtro;
        if (ver) { c.classList.remove('oculta'); requestAnimationFrame(function(){ c.classList.remove('fuera'); }); }
        else { c.classList.add('fuera'); setTimeout(function(){ if (c.classList.contains('fuera')) c.classList.add('oculta'); }, 450); }
      });
    });
  });
  function visibles(){ return cards.filter(function(c){ return !c.classList.contains('oculta') && !c.classList.contains('fuera'); }); }

  // una tarjeta destacada a la vez, como en una presentación
  var enVista = true, sobre = false, ultima = null;
  if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ enVista = es[0].isIntersecting; }).observe(caja);
  caja.addEventListener('mouseenter', function(){ sobre = true; cards.forEach(function(c){ c.classList.remove('dest'); }); });
  caja.addEventListener('mouseleave', function(){ sobre = false; });
  if (!quieto) setInterval(function(){
    if (!enVista || sobre || document.hidden) return;
    var v = visibles().filter(function(c){ return c !== ultima; }); if (!v.length) return;
    cards.forEach(function(c){ c.classList.remove('dest'); });
    ultima = v[Math.floor(Math.random() * v.length)]; ultima.classList.add('dest');
  }, 2800);

  // visor en grande
  var vis = document.getElementById('tjVer'); if (!vis) return;
  var img = vis.querySelector('img'), tit = vis.querySelector('figcaption b'), des = vis.querySelector('figcaption span'), pos = 0, lista = [];
  function lang(){ return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'es'; }
  function pintar(){
    var c = lista[pos], l = lang();
    img.src = c.dataset.src; img.alt = c.querySelector('img').alt;
    tit.textContent = c.querySelector('.tj-txt b [lang="' + l + '"]').textContent;
    des.textContent = c.querySelector('.tj-txt small [lang="' + l + '"]').textContent;
  }
  function abrir(c){ lista = visibles(); if (lista.indexOf(c) < 0) lista = cards.slice(); pos = lista.indexOf(c); pintar(); vis.hidden = false; document.body.style.overflow = 'hidden'; vis.querySelector('.tjv-x').focus(); }
  function cerrar(){ vis.hidden = true; document.body.style.overflow = ''; if (lista[pos]) lista[pos].focus(); }
  function mover(d){ pos = (pos + d + lista.length) % lista.length; pintar(); }
  cards.forEach(function(c){ c.addEventListener('click', function(){ abrir(c); }); });
  vis.querySelector('.tjv-x').addEventListener('click', cerrar);
  vis.querySelector('.tjv-a').addEventListener('click', function(){ mover(-1); });
  vis.querySelector('.tjv-s').addEventListener('click', function(){ mover(1); });
  vis.addEventListener('click', function(e){ if (e.target === vis) cerrar(); });
  document.addEventListener('keydown', function(e){
    if (vis.hidden) return;
    if (e.key === 'Escape') cerrar(); else if (e.key === 'ArrowLeft') mover(-1); else if (e.key === 'ArrowRight') mover(1);
  });
  var x0 = null;
  vis.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
  vis.addEventListener('touchend', function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1); x0 = null; });
})();

/* ── fondos de las tarjetas: copia el icono de cada tarjeta como sombra grande, más un patrón de nodos ── */
(function(){
  document.querySelectorAll('.prod,.feat,.ver,.guide,.why>div').forEach(function(c){
    if (c.querySelector(':scope>.sombra')) return;
    var ic = c.querySelector('.ic svg, .ic img, .vic svg, .n svg, :scope>svg, svg');
    if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
    c.classList.add('sombra-on');
    var pat = document.createElement('span'); pat.className = 'patron'; pat.setAttribute('aria-hidden', 'true');
    c.insertBefore(pat, c.firstChild);
    if (!ic) return;
    var s = document.createElement('span'); s.className = 'sombra'; s.setAttribute('aria-hidden', 'true');
    var copia = ic.cloneNode(true); copia.removeAttribute('id'); if (copia.tagName === 'IMG') copia.alt = '';
    s.appendChild(copia); c.insertBefore(s, c.firstChild);
  });
})();
