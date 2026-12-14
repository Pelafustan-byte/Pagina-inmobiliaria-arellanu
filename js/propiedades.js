/*
  Lista de propiedades. Cada bloque { ... } es una propiedad.
  La forma más fácil de editar esta lista es abrir admin.html, que genera este archivo listo para reemplazar.

  Campos:
    id              código único, sin espacios (aparece en la dirección de la ficha)
    titulo          título corto
    tipo            casa | departamento | sitio | parcela | local | cabana
    operacion       venta | arriendo
    comuna, sector  ubicación que se muestra
    precio, moneda  número sin puntos y "UF" o "CLP"
    m2Terreno, m2Construidos, dormitorios, banos, estacionamientos  (0 si no aplica)
    destacada       true para mostrarla arriba
    estado          disponible | reservada | vendida | arrendada
    fecha           fecha de publicación, AAAA-MM-DD
    descripcion     texto libre
    caracteristicas lista de detalles
    fotos           lista de rutas a fotos, ej: ["fotos/casa-01/1.jpg", "fotos/casa-01/2.jpg"]
                    si está vacía se muestra una ilustración
    mapa            texto para buscar en el mapa, ej: "Constitución, Maule"
*/
window.PROPIEDADES = [
  {
    id: "casa-costanera",
    titulo: "Casa con vista al río y al mar",
    tipo: "casa", operacion: "venta",
    comuna: "Constitución", sector: "Sector alto",
    precio: 4200, moneda: "UF",
    m2Terreno: 420, m2Construidos: 160, dormitorios: 4, banos: 3, estacionamientos: 2,
    destacada: true, estado: "disponible", fecha: "2026-12-10",
    descripcion: "Casa de dos pisos con living amplio, cocina americana y terraza con vista a la desembocadura del Maule. Patio con quincho y espacio para huerto. A pocos minutos del centro.",
    caracteristicas: ["Terraza con vista", "Quincho", "Calefacción a leña", "Bodega", "Agua potable y alcantarillado"],
    fotos: [], mapa: "Constitución, Maule"
  },
  {
    id: "sitio-putu",
    titulo: "Sitio plano camino a Putú",
    tipo: "sitio", operacion: "venta",
    comuna: "Constitución", sector: "Camino a Putú",
    precio: 890, moneda: "UF",
    m2Terreno: 1000, m2Construidos: 0, dormitorios: 0, banos: 0, estacionamientos: 0,
    destacada: true, estado: "disponible", fecha: "2026-12-08",
    descripcion: "Sitio plano y cercado, ideal para casa o cabañas. Luz en el frente, acceso por camino ripiado en buen estado.",
    caracteristicas: ["Terreno plano", "Cercado", "Factibilidad de luz", "Rol propio"],
    fotos: [], mapa: "Putú, Constitución, Maule"
  },
  {
    id: "parcela-empedrado",
    titulo: "Parcela de agrado con bosque nativo",
    tipo: "parcela", operacion: "venta",
    comuna: "Empedrado", sector: "Sector rural",
    precio: 1650, moneda: "UF",
    m2Terreno: 5000, m2Construidos: 0, dormitorios: 0, banos: 0, estacionamientos: 0,
    destacada: true, estado: "disponible", fecha: "2026-12-05",
    descripcion: "Media hectárea con lomaje suave, árboles nativos y vista despejada al valle. Buena para casa de descanso o proyecto agrícola pequeño.",
    caracteristicas: ["5.000 m²", "Árboles nativos", "Vista al valle", "Derechos de agua por confirmar"],
    fotos: [], mapa: "Empedrado, Maule"
  },
  {
    id: "depto-talca-centro",
    titulo: "Departamento céntrico, 2 dormitorios",
    tipo: "departamento", operacion: "arriendo",
    comuna: "Talca", sector: "Centro",
    precio: 420000, moneda: "CLP",
    m2Terreno: 0, m2Construidos: 58, dormitorios: 2, banos: 1, estacionamientos: 1,
    destacada: false, estado: "disponible", fecha: "2026-12-09",
    descripcion: "Departamento luminoso en piso 6, cerca de comercio y locomoción. Gastos comunes aparte.",
    caracteristicas: ["Piso 6 con ascensor", "Logia", "Estacionamiento", "Conserjería"],
    fotos: [], mapa: "Talca, Maule"
  },
  {
    id: "cabana-pelluhue",
    titulo: "Cabaña a pasos de la playa",
    tipo: "cabana", operacion: "venta",
    comuna: "Pelluhue", sector: "Curanipe",
    precio: 2300, moneda: "UF",
    m2Terreno: 300, m2Construidos: 70, dormitorios: 2, banos: 1, estacionamientos: 1,
    destacada: false, estado: "disponible", fecha: "2026-12-01",
    descripcion: "Cabaña de madera equipada, con deck y vista parcial al mar. Funciona bien como casa de veraneo o para arriendo por temporada.",
    caracteristicas: ["Deck", "Amoblada", "Cerca de la playa", "Leñera"],
    fotos: [], mapa: "Curanipe, Pelluhue, Maule"
  },
  {
    id: "casa-santa-olga",
    titulo: "Casa familiar de un piso",
    tipo: "casa", operacion: "arriendo",
    comuna: "Constitución", sector: "Sector sur",
    precio: 480000, moneda: "CLP",
    m2Terreno: 250, m2Construidos: 95, dormitorios: 3, banos: 2, estacionamientos: 1,
    destacada: false, estado: "disponible", fecha: "2026-11-28",
    descripcion: "Casa sólida de un piso con patio trasero, cocina independiente y dormitorio principal en suite. Disponible desde enero.",
    caracteristicas: ["Un piso", "Patio", "Dormitorio en suite", "Cerca de colegios"],
    fotos: [], mapa: "Constitución, Maule"
  },
  {
    id: "local-centro",
    titulo: "Local comercial en calle principal",
    tipo: "local", operacion: "arriendo",
    comuna: "Constitución", sector: "Centro",
    precio: 650000, moneda: "CLP",
    m2Terreno: 0, m2Construidos: 80, dormitorios: 0, banos: 1, estacionamientos: 0,
    destacada: false, estado: "disponible", fecha: "2026-11-25",
    descripcion: "Local con vitrina a la calle, bodega trasera y baño. Alto flujo de peatones.",
    caracteristicas: ["Vitrina", "Bodega", "Baño", "Cortina metálica"],
    fotos: [], mapa: "Constitución, Maule"
  },
  {
    id: "sitio-chanco",
    titulo: "Sitio con vista al mar",
    tipo: "sitio", operacion: "venta",
    comuna: "Chanco", sector: "Loanco",
    precio: 1200, moneda: "UF",
    m2Terreno: 800, m2Construidos: 0, dormitorios: 0, banos: 0, estacionamientos: 0,
    destacada: false, estado: "reservada", fecha: "2026-11-20",
    descripcion: "Sitio en altura con vista abierta al océano. Ideal para casa de playa.",
    caracteristicas: ["Vista al mar", "Acceso pavimentado", "Factibilidad de agua y luz"],
    fotos: [], mapa: "Loanco, Chanco, Maule"
  },
  {
    id: "casa-curepto",
    titulo: "Casa de campo con galpón",
    tipo: "casa", operacion: "venta",
    comuna: "Curepto", sector: "Sector rural",
    precio: 3100, moneda: "UF",
    m2Terreno: 2500, m2Construidos: 130, dormitorios: 3, banos: 2, estacionamientos: 3,
    destacada: false, estado: "disponible", fecha: "2026-11-15",
    descripcion: "Casa de campo con corredor, árboles frutales y galpón para maquinaria o taller.",
    caracteristicas: ["Galpón", "Frutales", "Pozo", "Corredor techado"],
    fotos: [], mapa: "Curepto, Maule"
  },
  {
    id: "parcela-constitucion",
    titulo: "Parcela con quebrada y agua",
    tipo: "parcela", operacion: "venta",
    comuna: "Constitución", sector: "Interior",
    precio: 1380, moneda: "UF",
    m2Terreno: 5000, m2Construidos: 0, dormitorios: 0, banos: 0, estacionamientos: 0,
    destacada: false, estado: "disponible", fecha: "2026-11-10",
    descripcion: "Parcela con pequeña quebrada, sombra de árboles y acceso todo el año.",
    caracteristicas: ["Quebrada", "Acceso todo el año", "Rol propio"],
    fotos: [], mapa: "Constitución, Maule"
  }
];
