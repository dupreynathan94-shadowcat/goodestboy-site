/* Goodest Boy Software - site language switcher.
   English is the HTML default; add a language by adding an object to `dict`
   and an <option> to the #gbs-lang selects. Keys map to [data-i18n] (innerHTML),
   [data-i18n-ph] (placeholder), and are read by pages via window.gbsT(key). */
(function(){
  var dict = {
    es: {
      /* shared */
      "nav.home":"Inicio",
      "nav.products":"Productos",
      "nav.contact":"Contacto",
      "status.available":"Disponible",
      "status.dev":"En desarrollo",
      "footer.tag":"&mdash; una DBA de Goodest Boy Transport LLC, Michigan.",
      "hero.cta1":"Iniciar un proyecto",
      "prod.am.go":"Ver Area Master &rarr;",
      "prod.soon.h3":"M&aacute;s en camino",
      "prod.soon.go":"&Uacute;nete a la lista &rarr;",

      /* home */
      "hero.eyebrow":"Software y automatizaci&oacute;n a medida",
      "hero.h1":"Software a medida que vale lo que cuesta.",
      "hero.lead":"Goodest Boy Software es una peque&ntilde;a empresa de software que crea las herramientas y automatizaciones a medida que los negocios realmente necesitan &mdash; bien hechas, explicadas en palabras claras y sin vueltas. &iquest;Tambi&eacute;n necesitas resolver la nube, la inform&aacute;tica o la parte de IA? Lo hacemos, y adem&aacute;s creamos nuestros propios productos.",
      "hero.cta2":"Ver lo que hacemos",
      "services.h2":"Lo que hacemos",
      "services.eyebrow":"Software, bien hecho",
      "svc1.h3":"Software y automatizaci&oacute;n a medida<span class='lead-flag'>Nuestro trabajo principal</span>",
      "svc1.p":"Aplicaciones, herramientas y scripts a la medida de c&oacute;mo ya trabajas &mdash; y automatizaciones que te quitan de encima el trabajo repetitivo. La herramienta a medida correcta puede ahorrar horas cada semana y pagarse sola r&aacute;pido. Aqu&iacute; es donde brillamos.",
      "svc2.h3":"Migraci&oacute;n a la nube y TI",
      "svc2.p":"M&uacute;date a la nube sin dolores de cabeza &mdash; AWS WorkSpaces, migraciones de Windows, copias de seguridad y configuraciones que simplemente funcionan, gestionadas de principio a fin.",
      "svc3.h3":"Herramientas asistidas por IA",
      "svc3.p":"Pon la IA a trabajar en las partes aburridas &mdash; asistentes inteligentes, manejo de documentos y flujos de trabajo que ahorran tiempo real, sin exageraciones.",
      "svc4.h3":"Software para peque&ntilde;as empresas",
      "svc4.p":"Cotizaciones, agendas, inventario, reportes &mdash; el software diario con el que funciona tu negocio, instalado y con soporte de alguien que contesta el tel&eacute;fono.",
      "products.h2":"Productos que creamos",
      "products.eyebrow":"Software que vendemos",
      "prod.am.p":"Una app de medici&oacute;n para Windows para pintores &mdash; paredes, techos, molduras y un estimado de galones, listo para cotizar en aproximadamente un minuto.",
      "prod.soon.p":"Estamos creando m&aacute;s herramientas de campo y para peque&ntilde;as empresas. &iquest;Quieres ser el primero en enterarte? Escr&iacute;benos.",
      "products.all":"Ver todos los productos",
      "proof.h2":"Hecho en casa. Todo.",
      "proof.eyebrow":"La prueba detr&aacute;s de la promesa",
      "proof.p":"Todo lo que ves aqu&iacute; lo construimos nosotros mismos, de principio a fin &mdash; nuestros productos como Area Master, el software detr&aacute;s de nuestras propias herramientas y este mismo sitio web. Sin agencias externas y sin desarrollo subcontratado. Cuando nos contratas para software a medida, contratas a un equipo que de verdad lanza productos reales &mdash; no a uno que revende el trabajo de otro.",
      "proof.cta":"Contr&aacute;tanos para software a medida",
      "why.h2":"Por qu&eacute; Goodest Boy Software",
      "why1.h3":"Respuestas claras",
      "why1.p":"Cotizaciones justas y fijas y avances en palabras claras &mdash; siempre sabes qu&eacute; recibes y cu&aacute;nto cuesta.",
      "why2.h3":"Soporte humano real",
      "why2.p":"Hablas con la persona que crea tu software, no con un n&uacute;mero de ticket en una fila.",
      "why3.h3":"Hecho para durar",
      "why3.p":"Tecnolog&iacute;a s&oacute;lida, moderna y mantenible &mdash; software que sigue valiendo lo que cuesta mucho despu&eacute;s de su lanzamiento.",
      "why4.h3":"Primero el negocio, despu&eacute;s la tecnolog&iacute;a",
      "why4.p":"Aprendemos c&oacute;mo funciona de verdad tu trabajo y luego creamos la herramienta para que encaje &mdash; no al rev&eacute;s.",
      "contact.h2":"Construyamos algo bueno.",
      "contact.p":"Cu&eacute;ntanos qu&eacute; est&aacute; frenando tu negocio. Te diremos con franqueza si el software puede resolverlo &mdash; y cu&aacute;nto costar&iacute;a.",
      "contact.cta":"Escr&iacute;benos sobre tu proyecto",

      /* products page */
      "pr.hero.eyebrow":"Productos que creamos",
      "pr.hero.h1":"Software que creamos y vendemos.",
      "pr.hero.lead":"Adem&aacute;s de nuestro trabajo a medida, Goodest Boy Software crea sus propias herramientas &mdash; software pr&aacute;ctico y probado en el campo, hecho por un contratista en activo. Cada producto empieza con una prueba gratis de 30 d&iacute;as, sin tarjeta.",
      "pr.catalog.h2":"Nuestros productos",
      "pr.catalog.eyebrow":"M&aacute;s pr&oacute;ximamente",
      "pr.am.plat":"Windows y tabletas Windows ARM",
      "pr.am.p":"Una app de medici&oacute;n para pintores. Dibuja la habitaci&oacute;n y obt&eacute;n los pies cuadrados de paredes y techos, los pies de moldura y un estimado de galones &mdash; los n&uacute;meros listos para cotizar, en aproximadamente un minuto. Prueba gratis de 30 d&iacute;as, sin tarjeta.",
      "pr.soon.plat":"Pr&oacute;ximamente",
      "pr.soon.p":"Estamos creando m&aacute;s herramientas de campo y para peque&ntilde;as empresas. &iquest;Quieres ser el primero en saber cu&aacute;ndo llega la pr&oacute;xima? Escr&iacute;benos y te mantendremos al tanto.",
      "pr.custom.h2":"&iquest;Necesitas algo a medida?",
      "pr.custom.p":"&iquest;Los productos no encajan del todo? Crear software y automatizaci&oacute;n a medida es nuestro trabajo principal &mdash; dinos qu&eacute; necesita tu negocio y lo construimos.",
      "pr.custom.back":"Volver al inicio",

      /* area master page */
      "am.by":"por Goodest Boy Software",
      "am.nav.features":"Funciones",
      "am.nav.pricing":"Precios",
      "am.nav.trial":"Prueba gratis",
      "am.hero.eyebrow":"Mide una vez. Cotiza con confianza.",
      "am.hero.h1":"Paredes. Techos. Molduras. Bien medidas.",
      "am.hero.lead":"Area Master es una app de medici&oacute;n para Windows hecha para <strong>pintores</strong>. Dibuja la habitaci&oacute;n y obt&eacute;n los pies cuadrados de paredes y techos, los pies de moldura y un estimado de galones &mdash; los n&uacute;meros con los que cotizas. Se acabaron los bocetos en papel, las remedidas y las cuentas sobre el cofre de la camioneta.",
      "am.hero.plat":"Funciona en <strong>Windows 10 y 11, incluidas las tabletas Windows ARM</strong> &mdash; las &uacute;nicas plataformas que admite hoy.",
      "am.hero.pill":"Prueba gratis de 30 d&iacute;as &mdash; sin tarjeta, sin compromiso",
      "am.hero.cta1":"Comienza tu prueba gratis",
      "am.hero.cta2":"Mira lo que hace",
      "am.demo.h2":"M&iacute;ralo en acci&oacute;n",
      "am.demo.eyebrow":"Anuncio de 53 segundos",
      "am.demo.cap":"Dibuja la habitaci&oacute;n, m&iacute;rala en 3D y obt&eacute;n paredes por color, techos, molduras y galones &mdash; todo en aproximadamente un minuto. &nbsp;<a href='https://youtu.be/tLWooUaQkqc' target='_blank' rel='noopener'>Ver en YouTube &#8599;</a>",
      "am.feat.h2":"Lo que hace",
      "am.feat.eyebrow":"Hecho para pintores",
      "am.f1.h3":"Dibuja la habitaci&oacute;n a escala",
      "am.f1.p":"Traza la habitaci&oacute;n a las medidas reales, con las puertas definidas por alto y marco. Fija la altura del techo y anota las molduras sobre la marcha.",
      "am.f2.h3":"Techos, planos o abovedados",
      "am.f2.p":"Ingresa una altura por pared y Area Master calcula las pendientes y las cumbreras &mdash; as&iacute; un techo abovedado se mide tan r&aacute;pido como uno plano.",
      "am.f3.h3":"Molduras, sumadas por separado",
      "am.f3.p":"Z&oacute;calo, cornisa y riel de silla por pared, m&aacute;s el marco de puertas y molduras de ventanas &mdash; se mantienen como su propio total, aparte del &aacute;rea de pared, para que las molduras nunca queden enterradas en los pies cuadrados.",
      "am.f4.h3":"Un color para cada pared",
      "am.f4.p":"Asigna un color &mdash; c&oacute;digo de muestra o nombre &mdash; por pared, por habitaci&oacute;n o para todo el trabajo, para que la cotizaci&oacute;n detalle exactamente qu&eacute; va en d&oacute;nde.",
      "am.f5.h3":"M&iacute;ralo en 3D",
      "am.f5.p":"Elige una pared, dale un color y agrega las ventanas y puertas. Cada abertura se descuenta autom&aacute;ticamente de los pies cuadrados de la pared &mdash; sin restar a mano.",
      "am.f6.h3":"Los n&uacute;meros que importan",
      "am.f6.p":"Paredes por color, techos, molduras como su propio total y un estimado de galones &mdash; calculado a 350 pies cuadrados por gal&oacute;n, por mano. Todo lo que necesitas pasa directo a una cotizaci&oacute;n.",
      "am.trial.h2":"Pru&eacute;balo gratis por 30 d&iacute;as",
      "am.trial.eyebrow":"Sin tarjeta",
      "am.s1.k":"PASO 1",
      "am.s1.h3":"Empieza gratis",
      "am.s1.p":"Obt&eacute;n el programa completo por 30 d&iacute;as. Sin tarjeta de cr&eacute;dito, sin compromiso &mdash; solo ponlo a trabajar.",
      "am.s2.k":"PASO 2",
      "am.s2.h3":"&Uacute;salo en trabajos reales",
      "am.s2.p":"Mide tu trabajo real con tu equipo real, para que sepas que encaja en tu taller antes de gastar un centavo.",
      "am.s3.k":"PASO 3",
      "am.s3.h3":"Qu&eacute;datelo &mdash; o no",
      "am.s3.p":"Si vale lo que cuesta, elige un plan abajo. Si no te resulta &uacute;til, ret&iacute;rate y no pagues nada.",
      "am.pricing.h2":"Precios",
      "am.pricing.eyebrow":"Por licencia de estimador &middot; facturaci&oacute;n mensual",
      "am.t1.size":"1 licencia",
      "am.t1.h3":"Estimador individual",
      "am.permo":" / mes",
      "am.t1.sub":"Para el due&ntilde;o o encargado que escribe los estimados.",
      "am.t1.flag":"Una licencia cubre a una persona escribiendo cotizaciones &mdash; tu cuadrilla no necesita una.",
      "am.t2.size":"2&ndash;4 licencias",
      "am.t2.h3":"Taller peque&ntilde;o",
      "am.perseatmo":" / licencia / mes",
      "am.t2.sub":"Mejor tarifa cuando entra un segundo estimador.",
      "am.t2.flag":"Donde cae la mayor&iacute;a de los talleres de pintura &mdash; una o dos personas escribiendo cotizaciones.",
      "am.t3.size":"5+ licencias",
      "am.t3.h3":"Taller m&aacute;s grande",
      "am.t3.sub":"La mejor tarifa por licencia cuando varias personas estiman.",
      "am.t3.flag":"Cuantos m&aacute;s estimadores agregas, menos cuesta cada licencia.",
      "am.pricing.note":"Cada plan empieza con una <strong>prueba gratis de 30 d&iacute;as &mdash; sin tarjeta</strong>. Pagas <strong>por licencia de estimador</strong> &mdash; solo las personas que realmente escriben estimados necesitan una, no toda tu cuadrilla &mdash; as&iacute; que la mayor&iacute;a de los talleres necesitan solo una o dos. Cancela cuando quieras.",
      "am.why.h2":"Por qu&eacute; Area Master",
      "am.w1.h3":"Hecho por un contratista",
      "am.w1.p":"Creado por alguien que trabaja en los oficios para ganarse la vida &mdash; funciona como realmente funciona el campo, no como una oficina cree que deber&iacute;a.",
      "am.w2.h3":"Cubre el trabajo de pintura",
      "am.w2.p":"Paredes por color, techos, molduras y un estimado de galones &mdash; todo en un solo lugar, como los pintores realmente cotizan.",
      "am.w3.h3":"Prueba antes de pagar",
      "am.w3.p":"Un mes completo gratis, sin tarjeta. Si no encaja en tu taller, no debes nada.",
      "am.w4.h3":"Precios justos",
      "am.w4.p":"Paga por licencia de estimador &mdash; solo las personas que escriben cotizaciones necesitan una, no toda tu cuadrilla. La mayor&iacute;a de los talleres necesitan solo una o dos.",
      "am.start.h2":"Comienza tu prueba gratis",
      "am.start.pitch":"Cu&eacute;ntame sobre tu taller y te dejo listo con tu prueba gratis de 30 d&iacute;as. Sin tarjeta, sin compromiso &mdash; solo pru&eacute;balo en trabajos reales y mira si encaja.",
      "am.start.or":"O escr&iacute;benos directamente:",
      "am.f.name":"Tu nombre",
      "am.f.company":"Empresa",
      "am.f.email":"Correo electr&oacute;nico",
      "am.f.platform":"&iquest;Qu&eacute; Windows usas?",
      "am.f.select":"Selecciona&hellip;",
      "am.opt.x64":"PC o laptop con Windows (Intel / AMD)",
      "am.opt.arm64":"Tableta o laptop con Windows con chip ARM (Snapdragon, Surface Pro X / 11)",
      "am.opt.unsure":"No estoy seguro",
      "am.f.platnote":"Configuraci&oacute;n &gt; Sistema &gt; Acerca de &gt; Tipo de sistema muestra si es x64 o ARM.",
      "am.f.phone":"Tel&eacute;fono",
      "am.f.seats":"&iquest;Cu&aacute;ntos hacen estimados?",
      "am.seat.1":"1 licencia",
      "am.seat.24":"2&ndash;4 licencias",
      "am.seat.5":"5+ licencias",
      "am.f.trade":"Tu especialidad",
      "am.f.trade.ph":"p. ej. interior, exterior, comercial",
      "am.f.note":"&iquest;Algo m&aacute;s? (opcional)",
      "am.f.note.ph":"Cu&eacute;ntame sobre tu taller o qu&eacute; quieres medir.",
      "am.f.submit":"Solicitar mi prueba gratis",
      "am.f.fallback":"No se pudo enviar autom&aacute;ticamente &mdash; por favor escribe a <a href='mailto:nate@goodestboysoftware.com'>nate@goodestboysoftware.com</a> y te dejo listo.",
      "am.footer":"&mdash; un producto de <strong class='mono'>Goodest Boy Software</strong>, una DBA de Goodest Boy Transport LLC, Michigan.",

      /* form status messages (set via textContent - use literal characters) */
      "form.thanks":"Gracias \u2014 recibimos tu solicitud. Me pondr\u00e9 en contacto pronto.",
      "form.need":"Por favor ingresa tu nombre y un correo electr\u00f3nico v\u00e1lido.",
      "form.needplatform":"Por favor elige qu\u00e9 Windows usas.",
      "form.sending":"Enviando\u2026",
      "form.sent":"Enviado \u2713",
      "form.err":"Algo sali\u00f3 mal al enviar.",
      "form.unreach":"No se pudo conectar con el servidor."
    }
  };

  var curLang = 'en';

  function applyTo(el, val, isPh){
    if(isPh){
      if(el.dataset.i18nPhEn == null) el.dataset.i18nPhEn = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', val);
    } else {
      if(el.dataset.i18nEn == null) el.dataset.i18nEn = el.innerHTML;
      el.innerHTML = val;
    }
  }
  function restore(el, isPh){
    if(isPh){ if(el.dataset.i18nPhEn != null) el.setAttribute('placeholder', el.dataset.i18nPhEn); }
    else { if(el.dataset.i18nEn != null) el.innerHTML = el.dataset.i18nEn; }
  }

  function apply(lang){
    curLang = lang;
    document.documentElement.lang = lang;
    var d = dict[lang];
    var nodes = document.querySelectorAll('[data-i18n]');
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i], k=el.getAttribute('data-i18n');
      if(d && d[k]!=null) applyTo(el, d[k], false); else restore(el, false);
    }
    var ph = document.querySelectorAll('[data-i18n-ph]');
    for(var j=0;j<ph.length;j++){
      var e2=ph[j], k2=e2.getAttribute('data-i18n-ph');
      if(d && d[k2]!=null) applyTo(e2, d[k2], true); else restore(e2, true);
    }
  }

  window.gbsT = function(k){ var d=dict[curLang]; return (d && d[k]!=null) ? d[k] : null; };
  window.gbsSetLang = function(lang){
    try{ localStorage.setItem('gbs_lang', lang); }catch(e){}
    apply(lang);
    var s=document.getElementById('gbs-lang'); if(s) s.value=lang;
  };

  function init(){
    var saved=null;
    try{ saved=localStorage.getItem('gbs_lang'); }catch(e){}
    if(!saved){
      var nav=(navigator.language||'en').slice(0,2).toLowerCase();
      saved = (nav==='en' || dict[nav]) ? nav : 'en';
    }
    if(saved!=='en' && !dict[saved]) saved='en';
    var sel=document.getElementById('gbs-lang');
    if(sel){ sel.value=saved; sel.addEventListener('change', function(){ window.gbsSetLang(sel.value); }); }
    apply(saved);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
