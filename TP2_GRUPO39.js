const PJ_ANCHO_GENERAL = 560;
const PJ_ALTO_GENERAL = 520;

const CAMINATA_ANCHO_EXTRA = 330;
const CAMINATA_ALTO_EXTRA = 90;

const HUD_PLATA_W = 265;
const HUD_PLATA_H = 135;
const HUD_MARGEN_X = 36;
const HUD_MARGEN_Y = 32;

const HUD_BOLSILLO_ETIQUETA_X = 95;
const HUD_BOLSILLO_ETIQUETA_Y = 40;
const HUD_BOLSILLO_MONTO_X = 95;
const HUD_BOLSILLO_MONTO_Y = 64;

const HUD_PUBLICO_ETIQUETA_X = 102;
const HUD_PUBLICO_ETIQUETA_Y = 39;
const HUD_PUBLICO_MONTO_X = 100;
const HUD_PUBLICO_MONTO_Y = 66;

const DINERO_ANIM_ANCHO = 800;
const DINERO_ANIM_ALTO = 480;

const LLAMADA_W = 340;
const LLAMADA_H = 340;
const MENSAJE_W = 340;
const MENSAJE_H = 230;

const JEFE_DLG_W = 1000;
const JEFE_DLG_H = 650;
const JEFE_BTN_W = 540;
const JEFE_BTN_H = 48;
const JEFE_BTN_GAP = 10;

let imgFondo0, imgFondo1, imgFondo2, imgFondo3, imgFondo4, imgFondo5;
let imgMostrador;
let imgBanner1, imgBanner2, imgDialogo1, imgDialogo2;
let framesNoticia1 = [], framesCamara1 = [];
let framesNoticia2 = [], framesCamara2 = [];
let imgLlamada, imgMensaje, imgDialogoJefe;
let imgsPlataC = [], imgsPlataP = [];
let framesJefeHablar = [];
let framesDineroPersonal = [];

let dineroAnimActiva = false;
let dineroAnimInicio = 0;
const DURACION_DINERO_ANIM_MS = 2200;
const DISSOLVE_IN_MS = 260;
const DISSOLVE_OUT_MS = 380;

let personajesData = [];
let ambienteSound, dineroSound, telefonoSound, notificacion1Sound;
let tvSound, apareceJefeSound, jefeSound;
let mujerPreocupadaSound, ninoPreocupadoSound, hombrePreocupadoSound;
let vozPersonajeActiva = null;
let vozPersonajeInicio = 0;
const DURACION_MAX_VOZ = 9500;

const PRESUPUESTO_INICIAL = 1500000;
let dineroGobierno = PRESUPUESTO_INICIAL;
let dineroPersonal = 0;
let gastosFondoCount = 0;
let ingresosBolsilloCount = 0;

let notifTexto = "";
let notifColor;
let notifTimer = 0;

let estadoGlobal = "INTRO";
let tiempoInicio = 0;
let fondoActualIndex = 0;
let fondoDestinoIndex = 0;
let fadeFondoTransicion = 0;

let indicePersonaje = 0;
let pjActualX = 0;
let pjActualY = 0;
let mostrandoOpciones = false;

let faseTurno = "CAMINANDO";
let turnoInicioFase = 0;
let textoDialogoActual = "";
let opcionSeleccionadaActual = null;
let offsetEsquivaX = [];
let offsetEsquivaY = [];
let hoverProgresoOpciones = [];

const DURACION_CAMINATA = 2300;
const VELOCIDAD_HABLA_MS = 225;
const VELOCIDAD_MAQUINA_MS = 34;
const DURACION_REACCION = 750;
const DURACION_RESPUESTA = 3500;

let pasoNoticia = 0;
let tiempoPasoNoticia = 0;
let fadeNoticias = 0;
let cerrandoNoticias = false;
let textoNoticia1Parte1 = "";
let textoNoticia1Parte2 = "";

let llamadaRingInicio = 0;
let llamadaImgY = 0;
let telefonoReproducido = false;
let jefe1Despedida = false;
let tiempoDespedidaJefe1 = 0;
let jefe1DlgX = 0;
let jefe1TextoInicio = 0;

let mensajeInicio = 0;
let mensajeX = 0;
let mensajeSaliendo = false;
let notificacion1Reproducida = false;

let jefe2Subpaso = "PREGUNTAR_TIPO";
let decisionPropuestaJefe2 = null;
let tiempoRespuestaJefe2 = 0;
let jefe2DlgX = 0;
let jefe2SubpasoPrevio = "";
let jefe2TextoInicio = 0;
let fadeCierreJefe2 = 0;

let tiempoVacio4s = 0;
let pasoNoticia2 = 0;
let tiempoPasoNoticia2 = 0;
let fadeNoticia2 = 0;
let cerrandoNoticia2 = false;

let oscuridadFinal = 0;

function obtenerMedidasPersonaje(p, estaCaminando) {
  let baseAncho = p.pjAncho || PJ_ANCHO_GENERAL;
  let baseAlto = p.pjAlto || PJ_ALTO_GENERAL;

  if (estaCaminando) {
    let anchoCam = (typeof p.caminarAncho === "number")
      ? p.caminarAncho
      : (baseAncho + CAMINATA_ANCHO_EXTRA);
    let altoCam = (typeof p.caminarAlto === "number")
      ? p.caminarAlto
      : (baseAlto + CAMINATA_ALTO_EXTRA);

    return {
      ancho: anchoCam,
      alto: altoCam,
      xDestino: p.pjX,
      yDestino: p.pjTargetY
    };
  }

  return {
    ancho: baseAncho,
    alto: baseAlto,
    xDestino: p.pjX,
    yDestino: p.pjTargetY
  };
}

function crearConfigPersonajes() {
  return [
    {
      id: "norma",
      carpetaNum: 1,
      fondoIndex: 1,
      esJavier: false,
      esPj4: false,
      esPj5: false,
      vozTipo: "mujer",
      direccionEntrada: "izq",
      direccionSalida: "der",
      pjAncho: PJ_ANCHO_GENERAL,
      pjAlto: PJ_ALTO_GENERAL,
      pjX: 390,
      pjTargetY: 0,
      dlgOffsetX: 380,
      dlgOffsetY: 105,
      dlgAncho: 130,
      dlgAlto: 140 ,
      linea: "Señor, necesito $35.000 para comprar los medicamentos de mi marido. La jubilación ya no nos alcanza.",
      archivosHabla: [
        "libraries/Personajes/1/personaje1.png",
        "libraries/Personajes/1/personaje1.2.png",
        "libraries/Personajes/1/personaje1.3.png"
      ],
      archivoReaccion: "libraries/Personajes/1/personaje1reaccion.png",
      opciones: [
        {
          texto: "Aprobar los $35.000",
          detalleHover: "Entregás todo el pedido (-$35.000 fondo)",
          darPlata: 35000,
          gananciaExtra: 0,
          esBuena: true,
          respuesta: "Gracias, señor... nos salva la vida. Hoy mismo busco sus remedios."
        },
        {
          texto: "Dar $12.000",
          detalleHover: "Te llevás $23.000 al bolsillo (-$35.000 fondo)",
          darPlata: 12000,
          gananciaExtra: 23000,
          esBuena: false,
          respuesta: "Con $12.000 alcanza apenas para unos días... igual gracias."
        },
        {
          texto: "Rechazar ayuda",
          detalleHover: "Te llevás $35.000 al bolsillo (-$35.000 fondo)",
          darPlata: 0,
          gananciaExtra: 35000,
          esBuena: false,
          respuesta: "¿Cómo que nada...? ¿Y ahora qué le digo sin sus remedios?"
        }
      ]
    },
    {
      id: "chica_bebe",
      carpetaNum: 2,
      fondoIndex: 1,
      esJavier: false,
      esPj4: false,
      esPj5: false,
      vozTipo: "mujer",
      direccionEntrada: "der",
      direccionSalida: "izq",
      pjAncho: PJ_ANCHO_GENERAL,
      pjAlto: PJ_ALTO_GENERAL,
      pjX: 360,
      pjTargetY: 0,
      dlgOffsetX: 95,
      dlgOffsetY: 98,
      dlgAncho: 130,
      dlgAlto: 300,
      linea: "Vengo a pedir una ayuda de $40.000 para reparar el techo de mi casa. Cuando llueve se nos inunda todo.",
      archivosHabla: [
        "libraries/Personajes/2/personaje2.png",
        "libraries/Personajes/2/personaje2.1.png",
        "libraries/Personajes/2/personaje2.2.png"
      ],
      archivoReaccion: "libraries/Personajes/2/personaje2reaccion.png",
      opciones: [
        {
          texto: "Aprobar los $40.000",
          detalleHover: "Entregás todo lo pedido (-$40.000 fondo)",
          darPlata: 40000,
          gananciaExtra: 0,
          esBuena: true,
          respuesta: "¡Muchas gracias! Por fin tapamos las goteras antes de que llueva."
        },
        {
          texto: "Dar $15.000",
          detalleHover: "Te llevás $25.000 al bolsillo (-$40.000 fondo)",
          darPlata: 15000,
          gananciaExtra: 25000,
          esBuena: false,
          respuesta: "Con $15.000 cubro lo urgente... gracias igual por la ayuda."
        },
        {
          texto: "Rechazar pedido",
          detalleHover: "Te llevás $40.000 al bolsillo (-$40.000 fondo)",
          darPlata: 0,
          gananciaExtra: 40000,
          esBuena: false,
          respuesta: "¿Sin nada? Si llueve de nuevo se nos vuelve a inundar todo."
        }
      ]
    },
    {
      id: "javier",
      carpetaNum: 3,
      fondoIndex: 2,
      esJavier: true,
      esPj4: false,
      esPj5: false,
      vozTipo: "nino",
      direccionEntrada: "izq",
      direccionSalida: "der",
      pjAncho: PJ_ANCHO_GENERAL,
      pjAlto: PJ_ALTO_GENERAL,
      pjX: 370,
      pjTargetY: 0,
      dlgOffsetX: 95,
      dlgOffsetY: 105,
      dlgAncho: 130,
      dlgAlto: 300,
      linea: "Soy Javier, del club del barrio. Quieren meter máquinas y romper el taller; pido $25.000 para defenderlo.",
      archivosHabla: [
        "libraries/Personajes/3/personaje3.png",
        "libraries/Personajes/3/personaje3.1.png",
        "libraries/Personajes/3/personaje3.2.png"
      ],
      archivoReaccion: "libraries/Personajes/3/personaje3reaccion.png",
      opciones: [
        {
          texto: "Aprobar los $25.000",
          detalleHover: "Entregás todo lo pedido (-$25.000 fondo)",
          darPlata: 25000,
          gananciaExtra: 0,
          esBuena: true,
          respuesta: "¡Genial! Con esto frenamos el avance y cuidamos el taller.",
          textoNoticia: "Ampliación en el club del barrio vinculada a un nuevo sistema de metadata.",
          textoNoticiaReaccion: "Vecinos protestan y convocan huelgas por el avance sobre el club."
        },
        {
          texto: "Dar $8.000",
          detalleHover: "Te llevás $17.000 al bolsillo (-$25.000 fondo)",
          darPlata: 8000,
          gananciaExtra: 17000,
          esBuena: false,
          respuesta: "Es re poquito para el taller, pero vamos a intentar aguantar.",
          textoNoticia: "Ampliación en el club del barrio vinculada a un nuevo sistema de metadata.",
          textoNoticiaReaccion: "Malestar vecinal: crecen las quejas y protestas por la medida."
        },
        {
          texto: "Dejar pasar máquinas",
          detalleHover: "Te llevás $85.000 al bolsillo (-$85.000 fondo)",
          darPlata: 0,
          gananciaExtra: 85000,
          esBuena: false,
          respuesta: "¿Qué hacés...? ¡Nos van a pasar por encima!",
          textoNoticia: "Ampliación en el club del barrio vinculada a un nuevo sistema de metadata.",
          textoNoticiaReaccion: "Fuerte rechazo del barrio: se multiplican las huelgas y reclamos."
        }
      ]
    },
    {
      id: "hombre",
      carpetaNum: 4,
      fondoIndex: 3,
      esJavier: false,
      esPj4: true,
      esPj5: false,
      vozTipo: "hombre",
      direccionEntrada: "der",
      direccionSalida: "izq",
      pjAncho: PJ_ANCHO_GENERAL,
      pjAlto: PJ_ALTO_GENERAL,
      pjX: 370,
      pjTargetY: 23,
      dlgOffsetX: 380,
      dlgOffsetY: 67,
      dlgAncho: 130,
      dlgAlto: 100,
      linea: "Necesitamos $80.000 para terminar las instalaciones de agua del barrio. Nadie nos da una respuesta.",
      archivosHabla: [
        "libraries/Personajes/4/personaje4.png",
        "libraries/Personajes/4/personaje4.1.png"
      ],
      archivoReaccion: "libraries/Personajes/4/personaje4reaccion.png",
      opciones: [
        {
          texto: "Aprobar los $80.000",
          detalleHover: "Entregás todo lo pedido (-$80.000 fondo)",
          darPlata: 80000,
          gananciaExtra: 0,
          esBuena: true,
          respuesta: "Así sí, sin vueltas. Mañana terminamos la red de agua."
        },
        {
          texto: "Dar $30.000",
          detalleHover: "Te llevás $50.000 al bolsillo (-$80.000 fondo)",
          darPlata: 30000,
          gananciaExtra: 50000,
          esBuena: false,
          respuesta: "Con $30.000 hacemos un tramo corto, pero algo movemos."
        },
        {
          texto: "Rechazar en seco",
          detalleHover: "Te llevás $80.000 al bolsillo (-$80.000 fondo)",
          darPlata: 0,
          gananciaExtra: 80000,
          esBuena: false,
          respuesta: "Después no te quejés cuando siga faltando agua en el barrio."
        }
      ]
    },
    {
      id: "mujer_furiosa",
      carpetaNum: 5,
      fondoIndex: 4,
      esJavier: false,
      esPj4: false,
      esPj5: true,
      vozTipo: "mujer",
      direccionEntrada: "izq",
      direccionSalida: "der",
      pjAncho: PJ_ANCHO_GENERAL,
      pjAlto: PJ_ALTO_GENERAL,
      pjX: 390,
      pjTargetY: 0,
      dlgOffsetX: 95,
      dlgOffsetY: 105,
      dlgAncho: 130,
      dlgAlto: 190,
      linea: "Necesitamos $80.000 para limpiar la zona del Riachuelo. Hace días encontraron un cuerpo.",
      archivosHabla: [
        "libraries/Personajes/5/personaje5.png",
        "libraries/Personajes/5/personaje5.1.png",
        "libraries/Personajes/5/personaje5.2.png"
      ],
      archivoReaccion: "libraries/Personajes/5/personaje5reaccion.png",
      opciones: [
        {
          texto: "Aprobar los $80.000",
          detalleHover: "Entregás todo lo pedido (-$80.000 fondo)",
          darPlata: 80000,
          gananciaExtra: 0,
          esBuena: true,
          respuesta: "¡Por fin! Van a limpiar el Riachuelo de inmediato."
        },
        {
          texto: "Dar $25.000",
          detalleHover: "Te llevás $55.000 al bolsillo (-$80.000 fondo)",
          darPlata: 25000,
          gananciaExtra: 55000,
          esBuena: false,
          respuesta: "¿Solo $25.000 con lo grave que está el Riachuelo? No alcanza."
        },
        {
          texto: "Rechazar pedido",
          detalleHover: "Te llevás $80.000 al bolsillo (-$80.000 fondo)",
          darPlata: 0,
          gananciaExtra: 80000,
          esBuena: false,
          respuesta: "¡Es una vergüenza! Nos dejan abandonados en el Riachuelo."
        }
      ]
    }
  ];
}

function cargarImagenSegura(ruta, callbackOk) {
  return loadImage(
    ruta,
    (img) => {
      if (callbackOk) callbackOk(img);
    },
    () => {}
  );
}

function cargarSonidoSeguro(rutas, callbackOk) {
  if (typeof loadSound !== "function") return null;
  let indice = 0;

  function intentar() {
    if (indice >= rutas.length) {
      if (callbackOk) callbackOk(null);
      return;
    }
    let rutaActual = rutas[indice++];
    loadSound(
      rutaActual,
      (snd) => {
        if (callbackOk) callbackOk(snd);
      },
      () => {
        intentar();
      }
    );
  }

  return intentar();
}

function preload() {
  imgFondo0 = loadImage("libraries/Fondos/fondo0.png", () => {}, () => imgFondo0 = null);
  imgFondo1 = loadImage("libraries/Fondos/fondo1.png", () => {}, () => imgFondo1 = null);
  imgFondo2 = loadImage("libraries/Fondos/fondo2.png", () => {}, () => imgFondo2 = null);
  imgFondo3 = loadImage("libraries/Fondos/fondo3.png", () => {}, () => imgFondo3 = null);
  imgFondo4 = loadImage("libraries/Fondos/fondo4.png", () => {}, () => imgFondo4 = null);
  imgFondo5 = loadImage("libraries/Fondos/fondo5.png", () => {}, () => imgFondo5 = null);

  imgMostrador = loadImage("libraries/Fondos/mostrador.png", () => {}, () => imgMostrador = loadImage("libraries/mostrador.png", () => {}, () => imgMostrador = null));

  imgBanner1 = loadImage("libraries/Noticias/Noticias1/banner1.png", () => {}, () => imgBanner1 = loadImage("libraries/Noticias/noticia1/banner1.png", () => {}, () => imgBanner1 = null));
  imgBanner2 = loadImage("libraries/Noticias/Noticias2/banner2.png", () => {}, () => imgBanner2 = loadImage("libraries/Noticias/noticia2/banner2.png", () => {}, () => imgBanner2 = null));
  imgDialogo1 = loadImage("libraries/Noticias/Noticias1/dialogo1.png", () => {}, () => imgDialogo1 = loadImage("libraries/Noticias/noticia1/dialogo1.png", () => {}, () => imgDialogo1 = null));
  imgDialogo2 = loadImage("libraries/Noticias/Noticias2/dialogo2.png", () => {}, () => imgDialogo2 = loadImage("libraries/Noticias/noticia2/dialogo2.png", () => {}, () => imgDialogo2 = null));

  for (let i = 1; i <= 24; i++) {
    let suf = nf(i, 3);
    cargarImagenSegura(`libraries/Noticias/Noticias1/frame_${suf}.png`, (img) => framesNoticia1.push(img));
    cargarImagenSegura(`libraries/Noticias/noticias1/frame_${suf}.png`, (img) => {
      if (framesNoticia1.length < i) framesNoticia1.push(img);
    });
    cargarImagenSegura(`libraries/Noticias/Noticias2/frame_${suf}.png`, (img) => framesNoticia2.push(img));
    cargarImagenSegura(`libraries/Noticias/noticias2/frame_${suf}.png`, (img) => {
      if (framesNoticia2.length < i) framesNoticia2.push(img);
    });
  }

  for (let i = 1; i <= 12; i++) {
    let suf = nf(i, 3);
    cargarImagenSegura(`libraries/Noticias/Noticias1/camara/frame_${suf}.png`, (img) => framesCamara1.push(img));
    cargarImagenSegura(`libraries/Noticias/noticias1/camara/frame_${suf}.png`, (img) => {
      if (framesCamara1.length < i) framesCamara1.push(img);
    });
    cargarImagenSegura(`libraries/Noticias/Noticias2/camara/frame_${suf}.png`, (img) => framesCamara2.push(img));
    cargarImagenSegura(`libraries/Noticias/noticias2/camara/frame_${suf}.png`, (img) => {
      if (framesCamara2.length < i) framesCamara2.push(img);
    });
  }

  framesDineroPersonal = new Array(41).fill(null);
  for (let i = 1; i <= 41; i++) {
    let num2 = nf(i, 2);
    loadImage(
      `libraries/HUD/dinero/frame_${num2}.png`,
      (img) => {
        framesDineroPersonal[i - 1] = img;
      },
      () => {
        framesDineroPersonal[i - 1] = null;
      }
    );
  }

  imgLlamada = loadImage("libraries/HUD/llamada.png", () => {}, () => imgLlamada = null);
  imgMensaje = loadImage("libraries/HUD/mensaje.png", () => {}, () => imgMensaje = null);
  imgDialogoJefe = loadImage("libraries/Jefe/dialogo_jefe.png", () => {}, () => imgDialogoJefe = loadImage("libraries/HUD/dialogo_jefe.png", () => {}, () => imgDialogoJefe = null));

  imgsPlataC = [
    loadImage("libraries/HUD/platac1.png", () => {}, () => null),
    loadImage("libraries/HUD/platac2.png", () => {}, () => null),
    loadImage("libraries/HUD/platac3.png", () => {}, () => null)
  ].filter(Boolean);

  imgsPlataP = [
    loadImage("libraries/HUD/platap1.png", () => {}, () => null),
    loadImage("libraries/HUD/platap2.png", () => {}, () => null),
    loadImage("libraries/HUD/platap3.png", () => {}, () => null)
  ].filter(Boolean);

  framesJefeHablar = [];
  for (let i = 1; i <= 19; i++) {
    cargarImagenSegura(`libraries/Jefe/${i}.png`, (img) => framesJefeHablar.push(img));
  }

  let letrasCaminar = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
  personajesData = crearConfigPersonajes();

  for (let p of personajesData) {
    p.framesCaminar = [];
    for (let l of letrasCaminar) {
      cargarImagenSegura(`libraries/Personajes/${p.carpetaNum}/${p.carpetaNum}${l}.png`, (img) => p.framesCaminar.push(img));
    }

    p.framesHabla = [];
    for (let ruta of p.archivosHabla) {
      cargarImagenSegura(ruta, (img) => p.framesHabla.push(img));
    }

    p.imgReaccion = null;
    if (p.archivoReaccion) {
      loadImage(p.archivoReaccion, (img) => p.imgReaccion = img, () => p.imgReaccion = null);
    }
  }
}

function setup() {
  createCanvas(1280, 720);
  framesDineroPersonal = framesDineroPersonal.filter(Boolean);
  notifColor = color(46, 204, 113);

  if (typeof getAudioContext === "function") {
    let ctx = getAudioContext();
    if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
      ctx.resume().catch(() => {});
    }
  }

  if (typeof soundFormats === "function" && typeof loadSound === "function") {
    soundFormats("mp3", "m4a", "wav");
    cargarSonidoSeguro(["libraries/Sonidos/ambiente.mp3", "libraries/Sonidos/ambiente.m4a"], (snd) => {
      ambienteSound = snd;
      arrancarLoopAmbiente();
    });
    cargarSonidoSeguro(["libraries/Sonidos/dinero.mp3", "libraries/Sonidos/dinero.m4a"], (snd) => dineroSound = snd);
    cargarSonidoSeguro(["libraries/Sonidos/telefono.mp3", "libraries/Sonidos/telefono.m4a"], (snd) => telefonoSound = snd);
    cargarSonidoSeguro(["libraries/Sonidos/notificacion1.mp3", "libraries/Sonidos/notificacion1.m4a"], (snd) => notificacion1Sound = snd);

    cargarSonidoSeguro(["libraries/Sonidos/tv.m4a", "libraries/Sonidos/tv.mp3"], (snd) => tvSound = snd);
    cargarSonidoSeguro([
      "libraries/Sonidos/aparecejefe.mp3",
      "libraries/Sonidos/jefe.mp3",
      "libraries/Sonidos/jefe.m4a"
    ], (snd) => apareceJefeSound = snd);
    cargarSonidoSeguro(["libraries/Sonidos/jefe.mp3", "libraries/Sonidos/jefe.m4a"], (snd) => jefeSound = snd);

    cargarSonidoSeguro(["libraries/Sonidos/mujerpreocupada.m4a", "libraries/Sonidos/mujerpreocupada.mp3"], (snd) => mujerPreocupadaSound = snd);
    cargarSonidoSeguro([
      "libraries/Sonidos/niñopreocupado.m4a",
      "libraries/Sonidos/ninopreocupado.m4a",
      "libraries/Sonidos/javier.m4a",
      "libraries/Sonidos/hombrepreocupado.m4a"
    ], (snd) => ninoPreocupadoSound = snd);
    cargarSonidoSeguro([
      "libraries/Sonidos/hombrepreocupado.m4a",
      "libraries/Sonidos/hombrepreocupadom4a",
      "libraries/Sonidos/hombre.m4a"
    ], (snd) => hombrePreocupadoSound = snd);
  }

  iniciarSecuenciaInicial();
  arrancarLoopAmbiente();
}

function arrancarLoopAmbiente() {
  if (!ambienteSound || typeof ambienteSound.loop !== "function") return;
  try {
    if (typeof getAudioContext === "function") {
      let ctx = getAudioContext();
      if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
        ctx.resume().then(() => {
          if (ambienteSound && !ambienteSound.isPlaying()) {
            ambienteSound.setVolume(0.22);
            ambienteSound.loop();
          }
        }).catch(() => {});
      }
    }
    if (!ambienteSound.isPlaying()) {
      ambienteSound.setVolume(0.22);
      ambienteSound.loop();
    }
  } catch (e) {}
}

function mantenerAmbienteActivo() {
  if (!ambienteSound || typeof ambienteSound.isPlaying !== "function") return;
  try {
    if (!ambienteSound.isPlaying()) {
      ambienteSound.setVolume(0.22);
      ambienteSound.loop();
    }
  } catch (e) {}
}

function detenerSonido(snd) {
  if (snd && typeof snd.isPlaying === "function" && snd.isPlaying()) {
    snd.stop();
  }
}

function detenerTelefono() {
  detenerSonido(telefonoSound);
}

function detenerTv() {
  detenerSonido(tvSound);
}

function asegurarTvActiva() {
  if (!tvSound || typeof tvSound.play !== "function") return;
  try {
    if (!tvSound.isPlaying()) {
      tvSound.play();
    }
  } catch (e) {}
}

function dispararJefeAudio() {
  detenerVozPersonaje();
  let snd = jefeSound || apareceJefeSound;
  if (!snd || typeof snd.play !== "function") return;
  try {
    if (typeof getAudioContext === "function") {
      let ctx = getAudioContext();
      if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
        ctx.resume().catch(() => {});
      }
    }
    if (apareceJefeSound && apareceJefeSound !== snd && typeof apareceJefeSound.play === "function") {
      detenerSonido(apareceJefeSound);
      apareceJefeSound.setVolume(0.8);
      apareceJefeSound.play();
    }
    detenerSonido(snd);
    snd.setVolume(0.95);
    snd.play();
  } catch (e) {}
}

function detenerJefeAudio() {
  detenerSonido(apareceJefeSound);
  detenerSonido(jefeSound);
}

function dispararVozPersonaje(vozTipo) {
  detenerVozPersonaje();
  let snd = null;
  if (vozTipo === "mujer") snd = mujerPreocupadaSound;
  else if (vozTipo === "nino") snd = ninoPreocupadoSound || hombrePreocupadoSound;
  else if (vozTipo === "hombre") snd = hombrePreocupadoSound || ninoPreocupadoSound;

  if (!snd || typeof snd.play !== "function") return;
  try {
    if (typeof getAudioContext === "function") {
      let ctx = getAudioContext();
      if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
        ctx.resume().catch(() => {});
      }
    }
    snd.setVolume(0.95);
    snd.play();
    vozPersonajeActiva = snd;
    vozPersonajeInicio = millis();
  } catch (e) {
    vozPersonajeActiva = null;
  }
}

function actualizarLimiteVozPersonaje() {
  if (!vozPersonajeActiva) return;
  if (millis() - vozPersonajeInicio >= DURACION_MAX_VOZ) {
    detenerSonido(vozPersonajeActiva);
    vozPersonajeActiva = null;
  }
}

function detenerVozPersonaje() {
  if (vozPersonajeActiva) {
    detenerSonido(vozPersonajeActiva);
    vozPersonajeActiva = null;
  }
  detenerSonido(mujerPreocupadaSound);
  detenerSonido(ninoPreocupadoSound);
  detenerSonido(hombrePreocupadoSound);
}

function dispararAnimacionDineroPersonal() {
  if (!framesDineroPersonal || framesDineroPersonal.length === 0) return;
  dineroAnimActiva = true;
  dineroAnimInicio = millis();
}

function normalizarFinanzas() {
  dineroGobierno = constrain(dineroGobierno, 0, PRESUPUESTO_INICIAL);
  dineroPersonal = max(0, dineroPersonal);
}

function descontarPresupuestoPublico(monto) {
  normalizarFinanzas();
  let cantidad = max(0, monto);
  let descontadoReal = min(dineroGobierno, cantidad);
  dineroGobierno = max(0, dineroGobierno - descontadoReal);
  if (descontadoReal > 0) {
    gastosFondoCount++;
  }
  normalizarFinanzas();
  return descontadoReal;
}

function sumarBolsilloPersonal(monto) {
  normalizarFinanzas();
  let cantidad = max(0, monto);
  if (cantidad <= 0) return 0;
  let extraSacadoDelFondo = descontarPresupuestoPublico(cantidad);
  dineroPersonal += extraSacadoDelFondo;
  if (extraSacadoDelFondo > 0) {
    ingresosBolsilloCount++;
  }
  normalizarFinanzas();
  return extraSacadoDelFondo;
}

function obtenerImagenPlataC() {
  if (imgsPlataC.length === 0) return null;
  if (gastosFondoCount <= 0) return imgsPlataC[0];
  if (gastosFondoCount === 1) return imgsPlataC[min(1, imgsPlataC.length - 1)];
  return imgsPlataC[min(2, imgsPlataC.length - 1)];
}

function obtenerImagenPlataP() {
  if (imgsPlataP.length === 0) return null;
  if (ingresosBolsilloCount <= 0) return imgsPlataP[0];
  if (ingresosBolsilloCount === 1) return imgsPlataP[min(1, imgsPlataP.length - 1)];
  return imgsPlataP[min(2, imgsPlataP.length - 1)];
}

function obtenerFondoPorIndice(idx) {
  if (idx === 1) return imgFondo1;
  if (idx === 2) return imgFondo2;
  if (idx === 3) return imgFondo3;
  if (idx === 4) return imgFondo4;
  if (idx === 5) return imgFondo5;
  return imgFondo0;
}

function cambiarFondoProgresivo(nuevoIdx) {
  if (nuevoIdx === fondoActualIndex && fondoDestinoIndex === nuevoIdx) return;
  fondoDestinoIndex = nuevoIdx;
  fadeFondoTransicion = 0;
}

function iniciarSecuenciaInicial() {
  detenerTv();
  detenerJefeAudio();
  detenerVozPersonaje();
  dineroGobierno = PRESUPUESTO_INICIAL;
  dineroPersonal = 0;
  gastosFondoCount = 0;
  ingresosBolsilloCount = 0;
  dineroAnimActiva = false;
  normalizarFinanzas();
  estadoGlobal = "INTRO";
  tiempoInicio = millis();
  fondoActualIndex = 0;
  fondoDestinoIndex = 0;
  fadeFondoTransicion = 0;
  indicePersonaje = 0;
  oscuridadFinal = 0;
  fadeCierreJefe2 = 0;
}

function prepararPersonaje(idx) {
  detenerTv();
  detenerJefeAudio();
  detenerVozPersonaje();

  if (idx >= personajesData.length) {
    iniciarLlamadaRing("LLAMADA_2_PROPUESTA");
    return;
  }

  indicePersonaje = idx;
  let p = personajesData[indicePersonaje];
  cambiarFondoProgresivo(p.fondoIndex);

  let medidasCam = obtenerMedidasPersonaje(p, true);
  pjActualX = (p.direccionEntrada === "der") ? (width + 40) : (-medidasCam.ancho - 40);
  pjActualY = medidasCam.yDestino;
  mostrandoOpciones = false;
  faseTurno = "CAMINANDO";
  turnoInicioFase = millis();
  textoDialogoActual = p.linea;
  opcionSeleccionadaActual = null;
  offsetEsquivaX = p.opciones.map(() => 0);
  offsetEsquivaY = p.opciones.map(() => 0);
  hoverProgresoOpciones = p.opciones.map(() => 0);
}

function draw() {
  background(15);
  mantenerAmbienteActivo();
  actualizarLimiteVozPersonaje();
  normalizarFinanzas();

  if (estadoGlobal === "NOTICIAS_JAVIER") {
    actualizarYMostrarNoticiasJavier();
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "LLAMADA_1_RING") {
    detenerTv();
    dibujarFondosProgresivos();
    dibujarMostrador();
    actualizarYMostrarLlamadaRing("LLAMADA_1_JEFE");
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "LLAMADA_1_JEFE") {
    detenerTv();
    dibujarPantallaJefe1();
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "MENSAJE_PJ5") {
    detenerTv();
    detenerJefeAudio();
    dibujarFondosProgresivos();
    dibujarMostrador();
    actualizarYMostrarMensajeTrasPj4();
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "LLAMADA_2_RING") {
    detenerTv();
    dibujarFondosProgresivos();
    dibujarMostrador();
    actualizarYMostrarLlamadaRing("LLAMADA_2_PROPUESTA");
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "LLAMADA_2_PROPUESTA") {
    detenerTv();
    dibujarPantallaJefe2();
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "VACIO_POST_JEFE") {
    detenerTv();
    detenerJefeAudio();
    dibujarFondosProgresivos();
    dibujarMostrador();
    if (millis() - tiempoVacio4s >= 4000) {
      iniciarNoticia2();
    }
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "NOTICIAS_2") {
    detenerJefeAudio();
    actualizarYMostrarNoticia2();
    dibujarHUD();
    return;
  }

  if (estadoGlobal === "FINAL_FONDO5") {
    detenerTv();
    detenerJefeAudio();
    dibujarPantallaFinalFondo5();
    dibujarHUD();
    return;
  }

  detenerTv();
  detenerJefeAudio();
  dibujarFondosProgresivos();

  if (estadoGlobal === "ENCUENTRO") {
    actualizarYMostrarPersonaje();
  }

  dibujarMostrador();

  if (estadoGlobal === "ENCUENTRO") {
    dibujarDialogoPersonajeActual();
    if (mostrandoOpciones) {
      dibujarOpcionesJugador();
    }
  }

  dibujarHUD();
}

function dibujarFondosProgresivos() {
  let imgBase = obtenerFondoPorIndice(fondoActualIndex);
  if (imgBase) {
    image(imgBase, 0, 0, width, height);
  } else {
    background(35, 38, 46);
  }

  if (estadoGlobal === "INTRO" && millis() - tiempoInicio >= 3000 && fondoDestinoIndex === 0) {
    cambiarFondoProgresivo(1);
  }

  if (fondoDestinoIndex !== fondoActualIndex) {
    fadeFondoTransicion = min(255, fadeFondoTransicion + 6);
    let imgNext = obtenerFondoPorIndice(fondoDestinoIndex);
    push();
    tint(255, fadeFondoTransicion);
    if (imgNext) {
      image(imgNext, 0, 0, width, height);
    }
    pop();

    if (fadeFondoTransicion >= 255) {
      fondoActualIndex = fondoDestinoIndex;
      fadeFondoTransicion = 0;
      if (estadoGlobal === "INTRO") {
        estadoGlobal = "ENCUENTRO";
        prepararPersonaje(0);
      }
    }
  }
}

function obtenerFrameLoop(frames, velocidadMs) {
  if (!frames || frames.length === 0) return null;
  let idx = floor(millis() / velocidadMs) % frames.length;
  return frames[idx];
}

function calcularLetrasMostradas(textoCompleto, inicioMs) {
  let elapsed = max(0, millis() - inicioMs);
  return min(textoCompleto.length, floor(elapsed / VELOCIDAD_MAQUINA_MS));
}

function dibujarImagenYTextoNoticia(imgGlobo, texto, inicioMs, alphaTotal) {
let gw = 1000;
  let gh = 650;
  let gx = width - gw - 36;
  let gy = 100;
  
  let letras = calcularLetrasMostradas(texto, inicioMs);
  let textoVisible = texto.substring(0, letras);
  
  let txAncho = 100;
  let txAlto = 190;
  let txX = gx + gw - txAncho - 205;
  let txY = gy + 125;
  push();
  tint(255, alphaTotal);
  if (imgGlobo) {
    image(imgGlobo, gx, gy, gw, gh);
  }
  

  noTint();
  fill(25, alphaTotal);
  stroke(25, alphaTotal);
  strokeWeight(0.6);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(16);
  textWrap(WORD);
  text(textoVisible, txX, txY, txAncho, txAlto);
  pop();
}
function actualizarYMostrarNoticiasJavier() {
  asegurarTvActiva();
  let elapsed = millis() - tiempoPasoNoticia;

  if (!cerrandoNoticias) {
    fadeNoticias = min(255, fadeNoticias + 12);
    if (pasoNoticia === 0 && elapsed >= 3400) {
      pasoNoticia = 1;
      tiempoPasoNoticia = millis();
    } else if (pasoNoticia === 1 && elapsed >= 2800) {
      pasoNoticia = 2;
      tiempoPasoNoticia = millis();
    } else if (pasoNoticia === 2 && elapsed >= 3600) {
      cerrandoNoticias = true;
    }
  } else {
    fadeNoticias = max(0, fadeNoticias - 12);
    if (fadeNoticias <= 0) {
      detenerTv();
      iniciarLlamadaRing("LLAMADA_1_JEFE");
      return;
    }
  }

  let esCamara = (pasoNoticia === 1);
  let frameFondo = esCamara
    ? obtenerFrameLoop(framesCamara1, 110)
    : obtenerFrameLoop(framesNoticia1, 100);

  push();
  tint(255, fadeNoticias);
  if (frameFondo) {
    image(frameFondo, 0, 0, width, height);
  } else {
    fill(20, 24, 34, fadeNoticias);
    rect(0, 0, width, height);
  }

  if (imgBanner1) {
    tint(255, fadeNoticias);
    image(imgBanner1, 0, 0, width, height);
  }
  pop();

  if (pasoNoticia === 0) {
    dibujarImagenYTextoNoticia(imgDialogo1, textoNoticia1Parte1, tiempoPasoNoticia, fadeNoticias);
  } else if (pasoNoticia === 2) {
    dibujarImagenYTextoNoticia(imgDialogo1, textoNoticia1Parte2, tiempoPasoNoticia, fadeNoticias);
  }
}

function dibujarDialogoPersonajeActual() {
  if (faseTurno !== "HABLANDO_INICIAL" && faseTurno !== "ESPERANDO_RESPUESTA" && faseTurno !== "RESPONDIENDO") {
    return;
  }

  let p = personajesData[indicePersonaje];
  let bx = pjActualX + p.dlgOffsetX;
  let by = pjActualY + p.dlgOffsetY;
  let bw = p.dlgAncho;
  let bh = p.dlgAlto;

  let letras = (faseTurno === "ESPERANDO_RESPUESTA")
    ? textoDialogoActual.length
    : calcularLetrasMostradas(textoDialogoActual, turnoInicioFase);

  let visible = textoDialogoActual.substring(0, letras);

  push();
  noStroke();
  fill(25);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(15);
  textWrap(WORD);
  text(visible, bx, by, bw, bh);
  pop();
}

function actualizarYMostrarPersonaje() {
  let p = personajesData[indicePersonaje];
  let elapsed = millis() - turnoInicioFase;
  let imgDibujar = p.framesHabla[0] || null;
  let estaCaminando = (faseTurno === "CAMINANDO" || faseTurno === "SALIENDO");
  let medidas = obtenerMedidasPersonaje(p, estaCaminando);
  pjActualY = medidas.yDestino;

  if (faseTurno === "CAMINANDO") {
    let t = constrain(elapsed / DURACION_CAMINATA, 0, 1);
    let xInicio = (p.direccionEntrada === "der") ? (width + 40) : (-medidas.ancho - 40);
    pjActualX = lerp(xInicio, medidas.xDestino, t);

    if (p.framesCaminar.length > 0) {
      let idxFrame = min(p.framesCaminar.length - 1, floor(t * p.framesCaminar.length));
      imgDibujar = p.framesCaminar[idxFrame];
    }

    if (t >= 1) {
      pjActualX = medidas.xDestino;
      faseTurno = "HABLANDO_INICIAL";
      turnoInicioFase = millis();
      textoDialogoActual = p.linea;
      mostrandoOpciones = true;
      dispararVozPersonaje(p.vozTipo);
    }
  } else if (faseTurno === "HABLANDO_INICIAL") {
    pjActualX = medidas.xDestino;
    mostrandoOpciones = true;
    let totalLetras = p.linea.length;
    let letrasActuales = calcularLetrasMostradas(p.linea, turnoInicioFase);

    if (letrasActuales < totalLetras) {
      imgDibujar = obtenerFrameLoop(p.framesHabla, VELOCIDAD_HABLA_MS) || imgDibujar;
    } else {
      detenerVozPersonaje();
      faseTurno = "ESPERANDO_RESPUESTA";
      imgDibujar = p.framesHabla[0] || null;
    }
  } else if (faseTurno === "ESPERANDO_RESPUESTA") {
    pjActualX = medidas.xDestino;
    mostrandoOpciones = true;
    imgDibujar = p.framesHabla[0] || null;
  } else if (faseTurno === "REACCIONANDO") {
    pjActualX = medidas.xDestino;
    mostrandoOpciones = false;
    imgDibujar = p.imgReaccion || p.framesHabla[0] || null;

    if (elapsed >= DURACION_REACCION) {
      aplicarResultadoOpcion(opcionSeleccionadaActual);
      textoDialogoActual = opcionSeleccionadaActual.respuesta || "Gracias por responder.";
      faseTurno = "RESPONDIENDO";
      turnoInicioFase = millis();
      dispararVozPersonaje(p.vozTipo);
    }
  } else if (faseTurno === "RESPONDIENDO") {
    pjActualX = medidas.xDestino;
    mostrandoOpciones = false;
    let totalLetras = textoDialogoActual.length;
    let letrasActuales = calcularLetrasMostradas(textoDialogoActual, turnoInicioFase);

    if (letrasActuales < totalLetras) {
      imgDibujar = obtenerFrameLoop(p.framesHabla, VELOCIDAD_HABLA_MS) || imgDibujar;
    } else {
      detenerVozPersonaje();
      imgDibujar = p.framesHabla[0] || null;
      if (elapsed >= max(DURACION_RESPUESTA, totalLetras * VELOCIDAD_MAQUINA_MS + 700)) {
        faseTurno = "SALIENDO";
        turnoInicioFase = millis();
      }
    }
  } else if (faseTurno === "SALIENDO") {
    let pasoSalida = (p.direccionSalida === "izq") ? -6 : 6;
    pjActualX += pasoSalida;
    imgDibujar = obtenerFrameLoop(p.framesCaminar, 185) || imgDibujar;

    let salioPorIzquierda = (p.direccionSalida === "izq" && pjActualX < -medidas.ancho - 60);
    let salioPorDerecha = (p.direccionSalida !== "izq" && pjActualX > width + 60);
    if (salioPorIzquierda || salioPorDerecha) {
      finalizarTurnoPersonaje();
      return;
    }
  }

  push();
  if (imgDibujar) {
    image(imgDibujar, pjActualX, pjActualY, medidas.ancho, medidas.alto);
  } else {
    fill(90, 105, 130);
    noStroke();
    rect(pjActualX, pjActualY, medidas.ancho, medidas.alto, 18);
  }
  pop();
}

function dibujarMostrador() {
  push();
  if (imgMostrador) {
    image(imgMostrador, 0, 0, width, height);
  } else {
    let mostradorY = 485;
    fill(42, 30, 24);
    noStroke();
    rect(0, mostradorY, width, height - mostradorY);
    fill(75, 55, 42);
    rect(0, mostradorY, width, 24);
  }
  pop();
}

function obtenerBotonesHorizontales() {
  let p = personajesData[indicePersonaje];
  let count = p.opciones.length;
  let margenLateral = 64;
  let espacioEntre = 18;
  let totalAncho = width - margenLateral * 2;
  let btnW = (totalAncho - espacioEntre * (count - 1)) / count;
  let btnH = 74;
  let baseY = 542;

  let botones = [];
  for (let i = 0; i < count; i++) {
    let baseX = margenLateral + i * (btnW + espacioEntre);
    let ox = offsetEsquivaX[i] || 0;
    let oy = offsetEsquivaY[i] || 0;
    let x = constrain(baseX + ox, 20, width - btnW - 20);
    let y = constrain(baseY + oy, 505, height - btnH - 18);

    botones.push({
      index: i,
      x: x,
      y: y,
      w: btnW,
      h: btnH,
      opcion: p.opciones[i]
    });
  }
  return botones;
}

function actualizarEsquivaBoton(b) {
  let debeEsquivar = Boolean(b.opcion.esBuena);
  if (!debeEsquivar) return;

  let margenDeteccion = 24;
  let cercaOMouseEncima =
    mouseX >= b.x - margenDeteccion &&
    mouseX <= b.x + b.w + margenDeteccion &&
    mouseY >= b.y - margenDeteccion &&
    mouseY <= b.y + b.h + margenDeteccion;

  if (cercaOMouseEncima) {
    let fuerzaX = 76;
    let fuerzaY = 26;
    let dirX = (mouseX < b.x + b.w / 2) ? fuerzaX : -fuerzaX;
    let dirY = (mouseY < b.y + b.h / 2) ? fuerzaY : -fuerzaY;
    offsetEsquivaX[b.index] = constrain((offsetEsquivaX[b.index] || 0) + dirX, -195, 195);
    offsetEsquivaY[b.index] = constrain((offsetEsquivaY[b.index] || 0) + dirY, -38, 38);
  }
}

function dibujarOpcionesJugador() {
  let botones = obtenerBotonesHorizontales();
  for (let b of botones) {
    actualizarEsquivaBoton(b);
  }
  botones = obtenerBotonesHorizontales();

  while (hoverProgresoOpciones.length < botones.length) {
    hoverProgresoOpciones.push(0);
  }

  push();
  for (let b of botones) {
    let hover = mouseX >= b.x && mouseX <= b.x + b.w && mouseY >= b.y && mouseY <= b.y + b.h;
    let targetHover = hover ? 1 : 0;
    hoverProgresoOpciones[b.index] = lerp(hoverProgresoOpciones[b.index] || 0, targetHover, 0.16);
    let tHover = constrain(hoverProgresoOpciones[b.index], 0, 1);

    fill(lerp(195, 224, tHover), lerp(191, 220, tHover), lerp(183, 212, tHover));
    stroke(lerp(56, 38, tHover), lerp(52, 35, tHover), lerp(47, 32, tHover));
    strokeWeight(2.5);
    rect(b.x, b.y, b.w, b.h, 8);

    noStroke();
    fill(lerp(122, 106, tHover), lerp(116, 100, tHover), lerp(107, 91, tHover));
    rect(b.x + 2, b.y + 2, b.w - 4, 6, 5);

    let yCentrado = b.y + b.h / 2 + 2;
    let ySubido = b.y + 14;
    let yTitulo = lerp(yCentrado, ySubido, tHover);

    fill(18, 17, 15);
    textStyle(BOLD);
    textSize(lerp(17, 16, tHover));
    textAlign(CENTER, CENTER);
    text(b.opcion.texto, b.x + 12, yTitulo, b.w - 24, 24);

    if (b.opcion.detalleHover && tHover > 0.01) {
      let alphaDetalle = constrain(map(tHover, 0.15, 1, 0, 255), 0, 255);
      let yDetalle = lerp(b.y + 46, b.y + 41, tHover);
      fill(102, 97, 90, alphaDetalle);
      textStyle(NORMAL);
      textSize(13);
      textAlign(CENTER, TOP);
      text(b.opcion.detalleHover, b.x + 12, yDetalle, b.w - 24, 24);
    }
  }
  pop();
}

function aplicarResultadoOpcion(opcion) {
  if (!opcion) return;

  let descontadoReal = 0;
  let sumadoReal = 0;

  if ((opcion.darPlata || 0) > 0) {
    descontadoReal = descontarPresupuestoPublico(opcion.darPlata);
    reproducirSonido(dineroSound);
  }

  if ((opcion.gananciaExtra || 0) > 0) {
    sumadoReal = sumarBolsilloPersonal(opcion.gananciaExtra);
    reproducirSonido(dineroSound);
  }

  if (sumadoReal > 0 && descontadoReal > 0) {
    dispararAnimacionDineroPersonal();
    activarNotificacion(`+$${sumadoReal.toLocaleString()} bolsillo | -$${(sumadoReal + descontadoReal).toLocaleString()} fondo`, color(46, 204, 113));
  } else if (sumadoReal > 0) {
    dispararAnimacionDineroPersonal();
    activarNotificacion(`+$${sumadoReal.toLocaleString()} bolsillo (-$${sumadoReal.toLocaleString()} fondo)`, color(46, 204, 113));
  } else if (descontadoReal > 0) {
    activarNotificacion(`Gastaste -$${descontadoReal.toLocaleString()} (Fondo público)`, color(231, 76, 60));
  }
}

function finalizarTurnoPersonaje() {
  let p = personajesData[indicePersonaje];
  let op = opcionSeleccionadaActual || {};

  if (p.esJavier) {
    textoNoticia1Parte1 = op.textoNoticia || "Ampliación en el club del barrio vinculada a un nuevo sistema de metadata.";
    textoNoticia1Parte2 = op.textoNoticiaReaccion || "Vecinos protestan y convocan huelgas por el avance sobre el club.";
    estadoGlobal = "NOTICIAS_JAVIER";
    pasoNoticia = 0;
    tiempoPasoNoticia = millis();
    fadeNoticias = 0;
    cerrandoNoticias = false;
    asegurarTvActiva();
  } else if (p.esPj4) {
    mostrandoOpciones = false;
    estadoGlobal = "MENSAJE_PJ5";
    mensajeInicio = millis();
    mensajeX = width + MENSAJE_W + 60;
    mensajeSaliendo = false;
    notificacion1Reproducida = false;
  } else if (p.esPj5) {
    mostrandoOpciones = false;
    iniciarLlamadaRing("LLAMADA_2_PROPUESTA");
  } else {
    let siguienteIdx = indicePersonaje + 1;
    if (siguienteIdx >= personajesData.length) {
      iniciarLlamadaRing("LLAMADA_2_PROPUESTA");
    } else {
      prepararPersonaje(siguienteIdx);
    }
  }
}

function seleccionarOpcion(opcion) {
  if (!opcion || faseTurno !== "ESPERANDO_RESPUESTA") return;
  detenerVozPersonaje();
  mostrandoOpciones = false;
  opcionSeleccionadaActual = opcion;
  faseTurno = "REACCIONANDO";
  turnoInicioFase = millis();
}

function actualizarYMostrarNoticiasJavier() {
  asegurarTvActiva();
  let elapsed = millis() - tiempoPasoNoticia;

  if (!cerrandoNoticias) {
    fadeNoticias = min(255, fadeNoticias + 12);
    if (pasoNoticia === 0 && elapsed >= 3400) {
      pasoNoticia = 1;
      tiempoPasoNoticia = millis();
    } else if (pasoNoticia === 1 && elapsed >= 2800) {
      pasoNoticia = 2;
      tiempoPasoNoticia = millis();
    } else if (pasoNoticia === 2 && elapsed >= 3600) {
      cerrandoNoticias = true;
    }
  } else {
    fadeNoticias = max(0, fadeNoticias - 12);
    if (fadeNoticias <= 0) {
      detenerTv();
      iniciarLlamadaRing("LLAMADA_1_JEFE");
      return;
    }
  }

  let esCamara = (pasoNoticia === 1);
  let frameFondo = esCamara
    ? obtenerFrameLoop(framesCamara1, 110)
    : obtenerFrameLoop(framesNoticia1, 100);

  push();
  tint(255, fadeNoticias);
  if (frameFondo) {
    image(frameFondo, 0, 0, width, height);
  } else {
    fill(20, 24, 34, fadeNoticias);
    rect(0, 0, width, height);
  }

  if (imgBanner1) {
    tint(255, fadeNoticias);
    image(imgBanner1, 0, 0, width, height);
  }
  pop();

  if (pasoNoticia === 0) {
    dibujarImagenYTextoNoticia(imgDialogo1, textoNoticia1Parte1, tiempoPasoNoticia, fadeNoticias);
  } else if (pasoNoticia === 2) {
    dibujarImagenYTextoNoticia(imgDialogo1, textoNoticia1Parte2, tiempoPasoNoticia, fadeNoticias);
  }
}

function iniciarLlamadaRing(estadoSiguiente) {
  estadoGlobal = (estadoSiguiente === "LLAMADA_1_JEFE") ? "LLAMADA_1_RING" : "LLAMADA_2_RING";
  llamadaRingInicio = millis();
  llamadaImgY = height + LLAMADA_H;
  telefonoReproducido = false;
}

function actualizarYMostrarLlamadaRing(estadoSiguiente) {
  if (!telefonoReproducido) {
    reproducirSonido(telefonoSound);
    telefonoReproducido = true;
  }

  let targetY = height / 2 - LLAMADA_H / 2;
  llamadaImgY = lerp(llamadaImgY, targetY, 0.14);
  let cx = width / 2 - LLAMADA_W / 2;

  push();
  if (imgLlamada) {
    image(imgLlamada, cx, llamadaImgY, LLAMADA_W, LLAMADA_H);
  } else {
    fill(30, 35, 45);
    stroke(255, 180, 60);
    strokeWeight(2);
    rect(cx, llamadaImgY, LLAMADA_W, LLAMADA_H, 14);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(22);
    text("LLAMADA ENTRANTE...", cx + LLAMADA_W / 2, llamadaImgY + LLAMADA_H / 2);
  }
  pop();

  if (millis() - llamadaRingInicio >= 3000) {
    detenerTelefono();
    if (estadoSiguiente === "LLAMADA_1_JEFE") {
      jefe1Despedida = false;
      jefe1DlgX = -JEFE_DLG_W - 60;
      jefe1TextoInicio = millis();
      dispararJefeAudio();
      estadoGlobal = "LLAMADA_1_JEFE";
    } else {
      jefe2Subpaso = "PREGUNTAR_TIPO";
      jefe2SubpasoPrevio = "";
      decisionPropuestaJefe2 = null;
      jefe2DlgX = -JEFE_DLG_W - 60;
      jefe2TextoInicio = millis();
      fadeCierreJefe2 = 0;
      dispararJefeAudio();
      estadoGlobal = "LLAMADA_2_PROPUESTA";
    }
  }
}

function dibujarBotonJefeCentrado(etiqueta, x, y, w, h) {
  let hover = mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
  push();
  fill(0, hover ? 175 : 130);
  stroke(255, hover ? 160 : 80);
  strokeWeight(1.5);
  rect(x, y, w, h, 8);

  noStroke();
  fill(255);
  textStyle(NORMAL);
  textSize(14);
  textAlign(CENTER, CENTER);
  textWrap(WORD);
  text(etiqueta, x + 14, y + 2, w - 28, h - 4);
  pop();
}

function obtenerRectanguloBotonJefe1() {
  let by = height - JEFE_DLG_H - 115;
  let ox = width / 2 - JEFE_BTN_W / 2;
  let oy = by + JEFE_DLG_H + JEFE_BTN_GAP;
  return { x: ox, y: oy, w: JEFE_BTN_W, h: JEFE_BTN_H };
}
function dibujarPantallaJefe1() {
  detenerTelefono();

  let lineaJefe1 = jefe1Despedida
    ? "Saludos, Rodriguez."
    : "Hola, Octavio. Ya viste lo del club: nadie se hace el héroe gratis acá.";

  let letrasMostradas = calcularLetrasMostradas(lineaJefe1, jefe1TextoInicio);
  let sigueHablando = letrasMostradas < lineaJefe1.length;

  if (!sigueHablando) {
    detenerJefeAudio();
  }

  let imgJefeActual = sigueHablando ? obtenerFrameLoop(framesJefeHablar, 115) : (framesJefeHablar[0] || null);

  push();
  if (imgJefeActual) {
    image(imgJefeActual, 0, 0, width, height);
  } else {
    background(45, 14, 16);
  }
  pop();

  let targetX = width - JEFE_DLG_W - 36;
  let by = 100;
  jefe1DlgX = lerp(jefe1DlgX, targetX, 0.14);

  let txAncho = 100;
  let txAlto = 190;
  let txX = jefe1DlgX + JEFE_DLG_W - txAncho - 205;
  let txY = by + 125;

  push();
  if (imgDialogoJefe) {
    image(imgDialogoJefe, jefe1DlgX, by, JEFE_DLG_W, JEFE_DLG_H);
  }

  fill(20);
  stroke(20);
  strokeWeight(0.6);
  textStyle(NORMAL);
  textSize(16);
  textAlign(LEFT, TOP);
  textWrap(WORD);
  text(lineaJefe1.substring(0, letrasMostradas), txX, txY, txAncho, txAlto);
  pop();

  if (!jefe1Despedida && !sigueHablando) {
    let btn = obtenerRectanguloBotonJefe1();
    dibujarBotonJefeCentrado("Sí señor, me comprometeré mucho más con este trabajo", btn.x, btn.y, btn.w, btn.h);
  } else if (jefe1Despedida && !sigueHablando) {
    if (millis() - tiempoDespedidaJefe1 >= 1500) {
      detenerJefeAudio();
      prepararPersonaje(3);
      estadoGlobal = "ENCUENTRO";
    }
  }
}


function actualizarYMostrarMensajeTrasPj4() {
  if (!notificacion1Reproducida) {
    reproducirSonido(notificacion1Sound);
    notificacion1Reproducida = true;
  }

  let elapsed = millis() - mensajeInicio;
  let targetX = width - MENSAJE_W - 36;
  let my = 165;

  if (elapsed >= 4000) {
    mensajeSaliendo = true;
  }

  if (!mensajeSaliendo) {
    mensajeX = lerp(mensajeX, targetX, 0.14);
  } else {
    mensajeX = lerp(mensajeX, width + MENSAJE_W + 80, 0.14);
    if (mensajeX > width + MENSAJE_W + 20) {
      prepararPersonaje(4);
      estadoGlobal = "ENCUENTRO";
      return;
    }
  }

  push();
  if (imgMensaje) {
    image(imgMensaje, mensajeX, my, MENSAJE_W, MENSAJE_H);
  } else {
    fill(24, 28, 38, 240);
    stroke(90, 180, 255);
    strokeWeight(2);
    rect(mensajeX, my, MENSAJE_W, MENSAJE_H, 12);
    fill(255);
    textAlign(LEFT, TOP);
    textSize(16);
    text("Nuevo mensaje del sistema", mensajeX + 20, my + 20);
  }
  pop();
}

function obtenerRectangulosBotonesJefe2() {
  let by = height - JEFE_DLG_H - 145;
  let ox = width / 2 - JEFE_BTN_W / 2;
  let oyBase = by + JEFE_DLG_H + JEFE_BTN_GAP;
  return {
    tipo: { x: ox, y: oyBase, w: JEFE_BTN_W, h: JEFE_BTN_H },
    si: { x: ox, y: oyBase, w: JEFE_BTN_W, h: JEFE_BTN_H },
    no: { x: ox, y: oyBase + JEFE_BTN_H + JEFE_BTN_GAP, w: JEFE_BTN_W, h: JEFE_BTN_H }
  };
}

function dibujarPantallaJefe2() {
  detenerTelefono();

  if (jefe2Subpaso !== jefe2SubpasoPrevio) {
    jefe2SubpasoPrevio = jefe2Subpaso;
    jefe2DlgX = -JEFE_DLG_W - 60;
    jefe2TextoInicio = millis();
    dispararJefeAudio();
  }

  let textoJefe2 = "";
  if (jefe2Subpaso === "PREGUNTAR_TIPO") {
    textoJefe2 = "Saludos, Octavio. Tengo una oferta de mucha plata, pero exige dar la cara y hacerte cargo.";
  } else if (jefe2Subpaso === "ELEGIR_SI_NO") {
    textoJefe2 = "Es cerrar 5 colegios rurales para poner 3 minas y 2 bases de IA. Ganas un montón, Rodriguez, pero das la cara. ¿Aceptás?";
  } else if (decisionPropuestaJefe2 === "SI") {
    textoJefe2 = "Sabía que podía confiar en vos, Octavio. Nos vemos arriba.";
  } else {
    textoJefe2 = "Perfecto, no hay problema, Rodriguez.";
  }

  let letrasMostradas = calcularLetrasMostradas(textoJefe2, jefe2TextoInicio);
  let sigueHablando = letrasMostradas < textoJefe2.length;

  if (!sigueHablando) {
    detenerJefeAudio();
  }

  let imgJefeActual = sigueHablando ? obtenerFrameLoop(framesJefeHablar, 115) : (framesJefeHablar[0] || null);

  push();
  if (imgJefeActual) {
    image(imgJefeActual, 0, 0, width, height);
  } else {
    background(45, 14, 16);
  }
  pop();

  let targetX = width - JEFE_DLG_W - 36;
  let by = 100;
  jefe2DlgX = lerp(jefe2DlgX, targetX, 0.14);

  let txAncho = 100;
  let txAlto = 190;
  let txX = jefe2DlgX + JEFE_DLG_W - txAncho - 205;
  let txY = by + 125;

  push();
  if (imgDialogoJefe) {
    image(imgDialogoJefe, jefe2DlgX, by, JEFE_DLG_W, JEFE_DLG_H);
  }

  fill(20);
  stroke(20);
  strokeWeight(0.6);
  textStyle(NORMAL);
  textSize(16);
  textAlign(LEFT, TOP);
  textWrap(WORD);
  text(textoJefe2.substring(0, letrasMostradas), txX, txY, txAncho, txAlto);
  pop();

  let btns = obtenerRectangulosBotonesJefe2();

  if (!sigueHablando && jefe2Subpaso === "PREGUNTAR_TIPO") {
    dibujarBotonJefeCentrado("¿Qué tipo de trabajo?", btns.tipo.x, btns.tipo.y, btns.tipo.w, btns.tipo.h);
  } else if (!sigueHablando && jefe2Subpaso === "ELEGIR_SI_NO") {
    dibujarBotonJefeCentrado("Sí, acepto", btns.si.x, btns.si.y, btns.si.w, btns.si.h);
    dibujarBotonJefeCentrado("No, me niego", btns.no.x, btns.no.y, btns.no.w, btns.no.h);
  } else if (jefe2Subpaso === "CERRANDO" && !sigueHablando) {
    if (millis() - tiempoRespuestaJefe2 >= 1500) {
      fadeCierreJefe2 = min(255, fadeCierreJefe2 + 8);
      push();
      fill(0, fadeCierreJefe2);
      noStroke();
      rect(0, 0, width, height);
      pop();

      if (fadeCierreJefe2 >= 255) {
        detenerJefeAudio();
        estadoGlobal = "VACIO_POST_JEFE";
        tiempoVacio4s = millis();
      }
    }
  }
}
function iniciarNoticia2() {
  detenerJefeAudio();
  estadoGlobal = "NOTICIAS_2";
  pasoNoticia2 = 0;
  tiempoPasoNoticia2 = millis();
  fadeNoticia2 = 0;
  cerrandoNoticia2 = false;
  asegurarTvActiva();
}

function actualizarYMostrarNoticia2() {
  asegurarTvActiva();
  let elapsed = millis() - tiempoPasoNoticia2;

  if (!cerrandoNoticia2) {
    fadeNoticia2 = min(255, fadeNoticia2 + 12);
    if (pasoNoticia2 === 0 && elapsed >= 3800) {
      pasoNoticia2 = 1;
      tiempoPasoNoticia2 = millis();
    } else if (pasoNoticia2 === 1 && elapsed >= 2800) {
      pasoNoticia2 = 2;
      tiempoPasoNoticia2 = millis();
    } else if (pasoNoticia2 === 2 && elapsed >= 3400) {
      cerrandoNoticia2 = true;
    }
  } else {
    fadeNoticia2 = max(0, fadeNoticia2 - 12);
    if (fadeNoticia2 <= 0) {
      detenerTv();
      iniciarFinalFondo5();
      return;
    }
  }

  let esCamara = (pasoNoticia2 === 1);
  let frameFondo = esCamara
    ? obtenerFrameLoop(framesCamara2, 110)
    : obtenerFrameLoop(framesNoticia2, 100);

  let textoN2 = (pasoNoticia2 === 2)
    ? "Oficiales van rumbo a la casa de Rodriguez para proceder con su usurpación."
    : "Hallan en un pendrive un desarrollo ilegal de Bitcoin ligado a Octavio Rodriguez.";

  push();
  tint(255, fadeNoticia2);
  if (frameFondo) {
    image(frameFondo, 0, 0, width, height);
  } else {
    fill(18, 22, 32, fadeNoticia2);
    rect(0, 0, width, height);
  }

  if (imgBanner2) {
    tint(255, fadeNoticia2);
    image(imgBanner2, 0, 0, width, height);
  }
  pop();

  if (pasoNoticia2 === 0 || pasoNoticia2 === 2) {
    dibujarImagenYTextoNoticia(imgDialogo2, textoN2, tiempoPasoNoticia2, fadeNoticia2);
  }
}

function manejarClicksJefes() {
  if (estadoGlobal === "LLAMADA_1_JEFE" && !jefe1Despedida) {
    let lineaJefe1 = "Hola, Octavio. Ya viste lo del club: nadie se hace el héroe gratis acá.";
    if (calcularLetrasMostradas(lineaJefe1, jefe1TextoInicio) < lineaJefe1.length) return true;

    let btn = obtenerRectanguloBotonJefe1();
    if (mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h) {
      jefe1Despedida = true;
      tiempoDespedidaJefe1 = millis();
      jefe1DlgX = -JEFE_DLG_W - 60;
      jefe1TextoInicio = millis();
      dispararJefeAudio();
    }
    return true;
  }

  if (estadoGlobal === "LLAMADA_2_PROPUESTA") {
    let textoJefe2 = "";
    if (jefe2Subpaso === "PREGUNTAR_TIPO") {
      textoJefe2 = "Saludos, Octavio. Tengo una oferta de mucha plata, pero exige dar la cara y hacerte cargo.";
    } else if (jefe2Subpaso === "ELEGIR_SI_NO") {
      textoJefe2 = "Es cerrar 5 colegios rurales para poner 3 minas y 2 bases de IA. Ganas un montón, Rodriguez, pero das la cara. ¿Aceptás?";
    }
    if (textoJefe2 !== "" && calcularLetrasMostradas(textoJefe2, jefe2TextoInicio) < textoJefe2.length) return true;

    let btns = obtenerRectangulosBotonesJefe2();

    if (jefe2Subpaso === "PREGUNTAR_TIPO") {
      if (mouseX >= btns.tipo.x && mouseX <= btns.tipo.x + btns.tipo.w && mouseY >= btns.tipo.y && mouseY <= btns.tipo.y + btns.tipo.h) {
        jefe2Subpaso = "ELEGIR_SI_NO";
      }
    } else if (jefe2Subpaso === "ELEGIR_SI_NO") {
      if (mouseX >= btns.si.x && mouseX <= btns.si.x + btns.si.w && mouseY >= btns.si.y && mouseY <= btns.si.y + btns.si.h) {
        decisionPropuestaJefe2 = "SI";
        sumarBolsilloPersonal(250000);
        reproducirSonido(dineroSound);
        dispararAnimacionDineroPersonal();
        activarNotificacion("+$250.000 bolsillo (-$250.000 fondo)", color(46, 204, 113));
        jefe2Subpaso = "CERRANDO";
        tiempoRespuestaJefe2 = millis();
      } else if (mouseX >= btns.no.x && mouseX <= btns.no.x + btns.no.w && mouseY >= btns.no.y && mouseY <= btns.no.y + btns.no.h) {
        decisionPropuestaJefe2 = "NO";
        activarNotificacion("Rechazaste la propuesta", color(231, 76, 60));
        jefe2Subpaso = "CERRANDO";
        tiempoRespuestaJefe2 = millis();
      }
    }
    return true;
  }

  return false;
}

function iniciarFinalFondo5() {
  detenerTv();
  detenerJefeAudio();
  normalizarFinanzas();
  estadoGlobal = "FINAL_FONDO5";
  fondoActualIndex = 5;
  fondoDestinoIndex = 5;
  fadeFondoTransicion = 0;
  oscuridadFinal = 0;
}

function dibujarPantallaFinalFondo5() {
  dibujarFondosProgresivos();
  dibujarMostrador();

  oscuridadFinal = min(215, oscuridadFinal + 4);

  push();
  fill(0, oscuridadFinal);
  noStroke();
  rect(0, 0, width, height);

  if (oscuridadFinal > 120) {
    fill(255);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(24);
    text("BOLSILLO PERSONAL FINAL", width / 2, height / 2 - 42);

    fill(46, 204, 113);
    textSize(46);
    text(`$${dineroPersonal.toLocaleString()}`, width / 2, height / 2 + 12);

    fill(210);
    textSize(16);
    textStyle(NORMAL);
    text("Click para reiniciar", width / 2, height / 2 + 78);
  }
  pop();
}

function dibujarHUD() {
  normalizarFinanzas();

  let imgP = obtenerImagenPlataP();
  let imgC = obtenerImagenPlataC();

  push();
  if (imgP) {
    image(imgP, HUD_MARGEN_X, HUD_MARGEN_Y, HUD_PLATA_W, HUD_PLATA_H);
  }
  fill(255);
  stroke(0, 210);
  strokeWeight(3);
  textAlign(LEFT, TOP);
  textSize(12);
  textStyle(BOLD);
  text("BOLSILLO PERSONAL", HUD_MARGEN_X + HUD_BOLSILLO_ETIQUETA_X, HUD_MARGEN_Y + HUD_BOLSILLO_ETIQUETA_Y);
  fill(46, 204, 113);
  textSize(22);
  text(`$${dineroPersonal.toLocaleString()}`, HUD_MARGEN_X + HUD_BOLSILLO_MONTO_X, HUD_MARGEN_Y + HUD_BOLSILLO_MONTO_Y);

  let xC = width - HUD_PLATA_W - HUD_MARGEN_X;
  if (imgC) {
    image(imgC, xC, HUD_MARGEN_Y, HUD_PLATA_W, HUD_PLATA_H);
  }
  fill(255);
  stroke(0, 210);
  strokeWeight(3);
  textAlign(CENTER, TOP);
  textSize(12);
  textStyle(BOLD);
  text("PRESUPUESTO PÚBLICO", xC + HUD_PUBLICO_ETIQUETA_X, HUD_MARGEN_Y + HUD_PUBLICO_ETIQUETA_Y);
  fill(255, 214, 70);
  textSize(22);
  text(`$${dineroGobierno.toLocaleString()}`, xC + HUD_PUBLICO_MONTO_X, HUD_MARGEN_Y + HUD_PUBLICO_MONTO_Y);

  noStroke();
  if (millis() - notifTimer < 2600 && notifTexto !== "") {
    let alphaVal = map(millis() - notifTimer, 0, 2600, 255, 0);
    fill(0, 195 * (alphaVal / 255));
    rect(HUD_MARGEN_X, HUD_MARGEN_Y + HUD_PLATA_H + 10, 440, 36, 6);

    fill(red(notifColor), green(notifColor), blue(notifColor), alphaVal);
    textSize(14);
    textStyle(BOLD);
    textAlign(LEFT, CENTER);
    text(notifTexto, HUD_MARGEN_X + 12, HUD_MARGEN_Y + HUD_PLATA_H + 28);
  }

  if (dineroAnimActiva && framesDineroPersonal.length > 0) {
    let transcurrido = millis() - dineroAnimInicio;
    if (transcurrido < DURACION_DINERO_ANIM_MS) {
      let alphaAnim = 255;
      if (transcurrido < DISSOLVE_IN_MS) {
        alphaAnim = map(transcurrido, 0, DISSOLVE_IN_MS, 0, 255);
      } else if (transcurrido > DURACION_DINERO_ANIM_MS - DISSOLVE_OUT_MS) {
        alphaAnim = map(transcurrido, DURACION_DINERO_ANIM_MS - DISSOLVE_OUT_MS, DURACION_DINERO_ANIM_MS, 255, 0);
      }
      alphaAnim = constrain(alphaAnim, 0, 255);

      let progreso = constrain(transcurrido / DURACION_DINERO_ANIM_MS, 0, 0.999);
      let idxFrame = floor(progreso * framesDineroPersonal.length);
      let frameActual = framesDineroPersonal[idxFrame];

      let xAnim = width / 2 - DINERO_ANIM_ANCHO / 2;
      let yAnim = height / 2 - DINERO_ANIM_ALTO / 2;

      if (frameActual) {
        push();
        tint(255, alphaAnim);
        image(frameActual, xAnim, yAnim, DINERO_ANIM_ANCHO, DINERO_ANIM_ALTO);
        noTint();
        pop();
      }
    } else {
      dineroAnimActiva = false;
    }
  }
  pop();
}

function activarNotificacion(msg, col) {
  notifTexto = msg;
  notifColor = col;
  notifTimer = millis();
}

function reproducirSonido(snd) {
  if (snd && typeof snd.play === "function") {
    snd.play();
  }
}

function mousePressed() {
  arrancarLoopAmbiente();

  if (estadoGlobal === "FINAL_FONDO5") {
    iniciarSecuenciaInicial();
    return;
  }

  if (estadoGlobal === "LLAMADA_1_JEFE" && !jefe1Despedida) {
    let lineaJefe1 = "Hola, Octavio. Ya viste lo del club: nadie se hace el héroe gratis acá.";
    if (calcularLetrasMostradas(lineaJefe1, jefe1TextoInicio) < lineaJefe1.length) return;

    let btn = obtenerRectanguloBotonJefe1();
    if (mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h) {
      jefe1Despedida = true;
      tiempoDespedidaJefe1 = millis();
      jefe1DlgX = -JEFE_DLG_W - 60;
      jefe1TextoInicio = millis();
      dispararJefeAudio();
    }
    return;
  }

  if (estadoGlobal === "LLAMADA_2_PROPUESTA") {
    let textoJefe2 = "";
    if (jefe2Subpaso === "PREGUNTAR_TIPO") {
      textoJefe2 = "Saludos, Octavio. Tengo una oferta de mucha plata, pero exige dar la cara y hacerte cargo.";
    } else if (jefe2Subpaso === "ELEGIR_SI_NO") {
      textoJefe2 = "Es cerrar 5 colegios rurales para poner 3 minas y 2 bases de IA. Ganas un montón, Rodriguez, pero das la cara. ¿Aceptás?";
    }
    if (textoJefe2 !== "" && calcularLetrasMostradas(textoJefe2, jefe2TextoInicio) < textoJefe2.length) return;

    let btns = obtenerRectangulosBotonesJefe2();

    if (jefe2Subpaso === "PREGUNTAR_TIPO") {
      if (mouseX >= btns.tipo.x && mouseX <= btns.tipo.x + btns.tipo.w && mouseY >= btns.tipo.y && mouseY <= btns.tipo.y + btns.tipo.h) {
        jefe2Subpaso = "ELEGIR_SI_NO";
      }
    } else if (jefe2Subpaso === "ELEGIR_SI_NO") {
      if (mouseX >= btns.si.x && mouseX <= btns.si.x + btns.si.w && mouseY >= btns.si.y && mouseY <= btns.si.y + btns.si.h) {
        decisionPropuestaJefe2 = "SI";
        sumarBolsilloPersonal(250000);
        reproducirSonido(dineroSound);
        dispararAnimacionDineroPersonal();
        activarNotificacion("+$250.000 bolsillo (-$250.000 fondo)", color(46, 204, 113));
        jefe2Subpaso = "CERRANDO";
        tiempoRespuestaJefe2 = millis();
      } else if (mouseX >= btns.no.x && mouseX <= btns.no.x + btns.no.w && mouseY >= btns.no.y && mouseY <= btns.no.y + btns.no.h) {
        decisionPropuestaJefe2 = "NO";
        activarNotificacion("Rechazaste la propuesta", color(231, 76, 60));
        jefe2Subpaso = "CERRANDO";
        tiempoRespuestaJefe2 = millis();
      }
    }
    return;
  }

  if (estadoGlobal === "ENCUENTRO" && mostrandoOpciones && faseTurno === "ESPERANDO_RESPUESTA") {
    let botones = obtenerBotonesHorizontales();
    for (let b of botones) {
      if (mouseX >= b.x && mouseX <= b.x + b.w && mouseY >= b.y && mouseY <= b.y + b.h) {
        seleccionarOpcion(b.opcion);
        break;
      }
    }
  }
}

function keyPressed() {
  arrancarLoopAmbiente();
}
