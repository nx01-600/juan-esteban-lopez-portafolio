import { pick } from './images';

export interface Strategy {
  title: string;
  text?: string;
}

export interface Document {
  label: string;
  driveId: string;
}

export interface Project {
  slug: string;
  order: string;
  title: string;
  shortTitle: string;
  semester: string;
  course: string;
  period: string;
  typology: string;
  location: string;
  place: string;
  summary: string;
  description: string[];
  theme: string;
  objective?: string;
  semesterObjective?: string;
  strategies: Strategy[];
  facts: { label: string; value: string }[];
  documents?: Document[];
  cover: ImageMetadata;
  coverAlt: string;
  gallery: { src: ImageMetadata; alt: string }[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'mirador-salado-de-consota',
    order: '01',
    title: 'Mirador del Salado de Consotá',
    shortTitle: 'Mirador',
    semester: 'I',
    course: 'Proyectos 1',
    period: '2023 · I',
    typology: 'Mirador y recorrido paisajístico',
    location: 'Pereira, Risaralda',
    place: 'Salado de Consotá',
    summary:
      'Volúmenes circulares que se acomodan a la pendiente para convertir un hallazgo arqueológico en recorrido.',
    description: [
      'Este proyecto arquitectónico se desarrolla como un mirador ubicado en el Salado de Consotá, en Pereira, Colombia. La propuesta se compone a partir de volúmenes circulares y semicirculares que se adaptan a la topografía del lugar, generando una relación directa entre la arquitectura, el recorrido y el paisaje natural.',
      'El proyecto se resuelve como una secuencia: el pabellón de acceso, el sendero que recorre el hallazgo arqueológico y, al final del trayecto, el mirador desde donde se observa la naturaleza del parque.',
    ],
    theme:
      'Durante el primer semestre se introducen los fundamentos del manejo de la forma, esenciales para la delimitación de espacios arquitectónicos.',
    semesterObjective:
      'Realizar un recorrido por el Salado de Consotá, dividido en tres partes: el pabellón de acceso, el sendero que recorre el hallazgo arqueológico y, finalmente, un mirador donde se puede observar la naturaleza del parque.',
    objective:
      'Generar espacios de contemplación que se integren con la topografía del terreno en lugar de imponerse sobre ella.',
    strategies: [
      { title: 'Geometría circular', text: 'Volúmenes circulares y semicirculares como unidad formal del conjunto.' },
      { title: 'Adaptación a la topografía', text: 'La arquitectura sigue las curvas de nivel y se escalona con el terreno.' },
      { title: 'Recorrido en tres actos', text: 'Pabellón de acceso, sendero arqueológico y mirador final.' },
      { title: 'Contemplación del paisaje', text: 'El remate del recorrido se abre por completo hacia el parque.' },
    ],
    facts: [
      { label: 'Ubicación', value: 'Salado de Consotá, variante de Armenia, Pereira' },
      { label: 'Curso', value: 'Proyectos 1 · Forma' },
      { label: 'Escala', value: 'Pabellón, sendero y mirador' },
    ],
    documents: [{ label: 'Bitácora virtual · Proyecto 1 G4', driveId: '1Cd2Mcq9smesK4jTyFR4VjXXTYnxjNFRD' }],
    cover: pick('p1', '03'),
    coverAlt: 'Maqueta en vista superior del mirador del Salado de Consotá sobre curvas de nivel en cartón.',
    gallery: [
      { src: pick('p1', '03'), alt: 'Vista cenital de la maqueta con los volúmenes circulares y el sendero.' },
      { src: pick('p1', '04'), alt: 'Detalle de la maqueta del mirador y su relación con la pendiente.' },
      { src: pick('p1', '06'), alt: 'Maqueta del conjunto con el pabellón de acceso y la vegetación del parque.' },
      { src: pick('p1', '02'), alt: 'Esquema de implantación del proyecto en el Salado de Consotá.' },
      { src: pick('p1', '05'), alt: 'Corte del recorrido entre el acceso y el mirador.' },
    ],
    featured: false,
  },
  {
    slug: 'restaurante-diner',
    order: '02',
    title: 'Parador Restaurante',
    shortTitle: 'Restaurante',
    semester: 'II',
    course: 'Proyectos 2',
    period: '2023 · II',
    typology: 'Restaurante tipo diner',
    location: 'Zona montañosa, clima cálido y seco',
    place: 'Parador de carretera',
    summary:
      'Volúmenes irregulares encadenados que separan de forma tajante lo público del servicio.',
    description: [
      'El proyecto se centra en el diseño de un restaurante tipo diner. La propuesta se compone a partir de volúmenes irregulares conectados entre sí, los cuales organizan las diferentes actividades del restaurante y generan una arquitectura dinámica que se adapta al terreno.',
      'La planta establece una separación clara entre las zonas públicas —recepción, caja, barra, heladería y comensales— y las zonas de servicio —cocina, bodegas, baños, administración, lockers y desechos—, de modo que los recorridos del cliente y del trabajador nunca se crucen.',
    ],
    theme:
      'El curso de Proyectos 2 se centra en el estudio de cómo las actividades humanas se materializan en la forma arquitectónica de los edificios.',
    semesterObjective:
      'Desarrollar un parador restaurante para 60 u 80 comensales, retomando los conocimientos de primer semestre y sumando la función: proponer las distintas actividades que desarrollan los usuarios dentro del proyecto.',
    objective:
      'Resolver un programa completo de restaurante donde la forma sea consecuencia directa de la actividad que aloja.',
    strategies: [
      { title: 'Zonificación funcional', text: 'Cada actividad ocupa un volumen reconocible dentro del conjunto.' },
      { title: 'Circulación diferenciada', text: 'Recorridos independientes para comensales y para personal de servicio.' },
      { title: 'Relación con el entorno', text: 'El edificio se implanta entre los árboles existentes y aprovecha las visuales.' },
      { title: 'Cubiertas inclinadas', text: 'El juego de cubiertas diagonales define el carácter formal del parador.' },
      { title: 'Iluminación y ventilación natural', text: 'Aberturas orientadas según el asoleamiento y el clima cálido seco.' },
    ],
    facts: [
      { label: 'Capacidad', value: '60 a 80 comensales' },
      { label: 'Curso', value: 'Proyectos 2 · Función' },
      { label: 'Materialidad', value: 'Paneles de aluminio, acero cortén y revestimiento en PVC' },
    ],
    documents: [{ label: 'Portafolio · II semestre', driveId: '1gty08mCxQ3ZzY8LyQ4Sner6q-mThjxMq' }],
    cover: pick('inicio', '05'),
    coverAlt: 'Maqueta del parador restaurante implantado sobre una ladera, con cubiertas inclinadas.',
    gallery: [
      { src: pick('inicio', '05'), alt: 'Maqueta del restaurante sobre la topografía del terreno.' },
      { src: pick('p2', '06'), alt: 'Lámina de memoria específica: zonificación, programa, volumetría y renders interiores.' },
      { src: pick('p2', '02'), alt: 'Volumetría del restaurante y juego de cubiertas.' },
      { src: pick('p2', '03'), alt: 'Vista del acceso y el parqueadero del parador.' },
      { src: pick('p2', '04'), alt: 'Aproximación al volumen principal del restaurante.' },
      { src: pick('p2', '05'), alt: 'Estudio de la relación del edificio con la vegetación existente.' },
    ],
    featured: true,
  },
  {
    slug: 'uva-santa-rosa-de-cabal',
    order: '03',
    title: 'UVA Deportiva y Lúdico-Recreativa',
    shortTitle: 'Equipamiento colectivo',
    semester: 'III',
    course: 'Proyectos 3',
    period: '2024 · I',
    typology: 'Equipamiento público deportivo y recreativo',
    location: 'Santa Rosa de Cabal, Risaralda',
    place: 'Sector de instituciones educativas',
    summary:
      'Módulos enlazados por plazas y recorridos exteriores: un equipamiento que funciona como punto de encuentro barrial.',
    description: [
      'El proyecto plantea una UVA deportiva y lúdico-recreativa ubicada en Santa Rosa de Cabal, Risaralda, concebida como un equipamiento público para el encuentro, la actividad física, el aprendizaje y la recreación comunitaria.',
      'El proyecto se organiza mediante una serie de módulos conectados por recorridos exteriores, plazas y zonas de permanencia. Dentro de la propuesta se integran canchas polideportivas, espacios lúdicos, salones de actividad, zonas de gradería, áreas cubiertas y espacios abiertos que permiten diferentes formas de uso para niños, jóvenes, adultos y la comunidad en general.',
    ],
    theme:
      'Proyectos 3 tiene como tema la tectónica: reflexionar sobre el proceso proyectual asociado a los materiales, a las lógicas constructivas y estructurales, y a la definición espacial.',
    objective:
      'Crear una UVA deportiva y lúdico-recreativa que funcione como punto de integración social para los habitantes de Santa Rosa de Cabal.',
    strategies: [
      { title: 'Articulación de actividades', text: 'Los módulos se enlazan para que una actividad conduzca a la siguiente.' },
      { title: 'Plaza y permanencia central', text: 'Un vacío central organiza el conjunto y concentra el encuentro.' },
      { title: 'Relación con el paisaje', text: 'Los recorridos exteriores incorporan la vegetación existente del sector.' },
      { title: 'Cubiertas y estructura como lenguaje', text: 'La solución tectónica es la que da identidad al equipamiento.' },
      { title: 'Espacios flexibles', text: 'Salones y áreas cubiertas admiten usos distintos según la franja horaria.' },
    ],
    facts: [
      { label: 'Usuarios', value: 'Niños, jóvenes, adultos y comunidad' },
      { label: 'Curso', value: 'Proyectos 3 · Tectónica' },
      { label: 'Programa', value: 'Canchas, salones, graderías y espacios lúdicos' },
    ],
    documents: [{ label: 'Portafolio · III semestre', driveId: '1gDrqcrez54F1KbNEjCSsFil1qvVUThRz' }],
    cover: pick('inicio', '07'),
    coverAlt: 'Maqueta de la UVA con plazas circulares, senderos y arborización.',
    gallery: [
      { src: pick('inicio', '07'), alt: 'Maqueta general de la UVA con sus recorridos y plazas.' },
      { src: pick('p3', '02'), alt: 'Vista de la maqueta con los módulos deportivos y las zonas de permanencia.' },
      { src: pick('p3', '03'), alt: 'Detalle de las cubiertas y la estructura del equipamiento.' },
      { src: pick('p3', '04'), alt: 'Relación entre las canchas polideportivas y las graderías.' },
      { src: pick('p3', '06'), alt: 'Aproximación a los espacios lúdicos y las áreas cubiertas.' },
    ],
    featured: true,
  },
  {
    slug: 'vivienda-colectiva-pereira',
    order: '04',
    title: 'Vivienda Colectiva de Uso Mixto',
    shortTitle: 'Vivienda colectiva',
    semester: 'IV',
    course: 'Proyectos 4',
    period: '2024 · II',
    typology: 'Vivienda colectiva, comercio y espacio público',
    location: 'Pereira, Risaralda',
    place: 'Manzana 4 · Carreras 15–16, Calles 20–21',
    summary:
      'Dos torres sobre una plataforma comercial: el lleno antrópico deja de ser un límite y se vuelve espacio público.',
    description: [
      'El proyecto plantea una vivienda colectiva de uso mixto que integra comercio, espacio público, zonas comunes y unidades habitacionales. La propuesta se organiza a partir de una plataforma comercial en los primeros niveles, sobre la cual se desarrollan dos torres residenciales conectadas por circulaciones, terrazas y espacios colectivos.',
      'La forma del lote se utiliza como punto de partida para definir la implantación del edificio, generando una base que responde a la geometría triangular del predio.',
      'La localización presenta una condición particular por la existencia de llenos antrópicos y vacíos urbanos, por lo que el proyecto aprovecha estas áreas para proponer espacio público, zonas verdes y recorridos peatonales que mejoren la relación entre el edificio y la ciudad.',
    ],
    theme:
      'Proyectos 4 tiene como tema la vivienda colectiva, con el interés de reflexionar sobre el diseño en contextos urbanos y su relación con la vida cotidiana. Se busca explorar cómo los espacios habitables, tanto interiores como exteriores, dialogan con el entorno urbano.',
    objective:
      'Diseñar un conjunto de vivienda colectiva que integre la vida residencial con actividades comerciales y espacios públicos de calidad, transformando las zonas de riesgo o vacío urbano en espacios de permanencia y encuentro para la comunidad.',
    strategies: [
      {
        title: 'Plataforma comercial',
        text: 'Se propone una base comercial en los primeros niveles del edificio, con el objetivo de activar la relación con la calle y generar movimiento urbano.',
      },
      {
        title: 'Separación de torres residenciales',
        text: 'Las dos torres se separan mediante una diagonal que organiza el proyecto y permite crear visuales, circulación y espacios abiertos entre los volúmenes.',
      },
      {
        title: 'El lleno antrópico como espacio público',
        text: 'En lugar de ocupar directamente las zonas condicionadas por el lleno antrópico, el proyecto las utiliza para generar áreas verdes, recorridos y espacios de permanencia.',
      },
      {
        title: 'Escalonamiento y terrazas',
        text: 'El edificio se escalona mediante retrocesos, balcones y terrazas que ayudan a disminuir el impacto visual de la altura.',
      },
      {
        title: 'Zonas comunes para residentes',
        text: 'Se integran espacios como gimnasio, salón social, cocina común, sala de juegos y terrazas, con el fin de fortalecer la vida comunitaria dentro del conjunto.',
      },
    ],
    facts: [
      { label: 'Predio', value: 'Manzana 4, geometría triangular' },
      { label: 'Curso', value: 'Proyectos 4 · Vivienda colectiva' },
      { label: 'Usos', value: 'Comercio, vivienda, zonas comunes y espacio público' },
    ],
    documents: [{ label: 'Portafolio · IV semestre', driveId: '1y97THsKVaDOe3Oaec3vrGzc90VWspw2P' }],
    cover: pick('inicio', '06'),
    coverAlt: 'Maqueta de las dos torres residenciales escalonadas sobre la plataforma comercial.',
    gallery: [
      { src: pick('inicio', '06'), alt: 'Maqueta del conjunto residencial con el escalonamiento de terrazas.' },
      { src: pick('p4', '08'), alt: 'Lámina del proyecto de vivienda colectiva con plantas, cortes y esquemas.' },
      { src: pick('p4', '05'), alt: 'Vista de las torres y la separación diagonal entre volúmenes.' },
      { src: pick('p4', '06'), alt: 'Relación del edificio con el espacio público propuesto.' },
      { src: pick('p4', '07'), alt: 'Estudio de la plataforma comercial y su frente sobre la calle.' },
      { src: pick('p4', '03'), alt: 'Esquema de implantación en la manzana y el lleno antrópico.' },
    ],
    featured: true,
  },
  {
    slug: 'espacio-publico-dosquebradas',
    order: '05',
    title: 'La Pradera y Santa Mónica',
    shortTitle: 'Espacio público',
    semester: 'V',
    course: 'Proyectos 5',
    period: '2025 · I',
    typology: 'Análisis urbano y respuesta programática',
    location: 'Dosquebradas, Risaralda',
    place: 'Barrios La Pradera y Santa Mónica',
    summary:
      'Del diagnóstico urbano a la conceptualización gráfica: la ciudad leída antes de ser proyectada.',
    description: [
      'La investigación, análisis y diagnóstico del sector de estudio —La Pradera y Santa Mónica, municipio de Dosquebradas— es el punto de partida para el desarrollo y la generación de una respuesta programática urbana.',
      'Para ello se establece la conceptualización de la respuesta urbano-arquitectónica —edificio, exteriores y espacio público— donde prevalece la graficación como proceso mental de proyección y conceptualización de un análisis urbano en su etapa inicial.',
      'El ejercicio aborda además los requerimientos normativos del Plan de Ordenamiento Territorial del municipio de Dosquebradas, así como la respuesta acorde a la vocación y el papel de este sector dentro de la ciudad.',
    ],
    theme:
      'Proyectos 5 trabaja el espacio público a partir del análisis urbano: la graficación como herramienta de proyecto y la norma como condición de partida.',
    objective:
      'Formular una respuesta programática urbana para el sector, articulando el diagnóstico, la normativa del POT y la vocación del territorio.',
    strategies: [
      { title: 'Investigación y diagnóstico', text: 'Levantamiento del sector como base de toda decisión de proyecto.' },
      { title: 'Graficación como método', text: 'El dibujo analítico se usa para pensar, no solo para representar.' },
      { title: 'Marco normativo', text: 'Lectura del POT de Dosquebradas como condicionante del diseño.' },
      { title: 'Vocación del sector', text: 'La propuesta responde al papel que el sector cumple dentro de la ciudad.' },
    ],
    facts: [
      { label: 'Municipio', value: 'Dosquebradas, Risaralda' },
      { label: 'Curso', value: 'Proyectos 5 · Espacio público' },
      { label: 'Escala', value: 'Urbana y de sector' },
    ],
    documents: [{ label: 'Láminas · Pieza 6', driveId: '1ayq77RmLQe1BbYtxpFtXTxvGv_fGPzYK' }, { label: 'Portafolio · Pieza 6', driveId: '11xiECS7iQhFN7UoaQJcRJN2ZZtyRsord' }],
    cover: pick('p5', '07'),
    coverAlt: 'Maqueta y láminas de análisis urbano del sector La Pradera y Santa Mónica durante la sustentación.',
    gallery: [
      { src: pick('p5', '07'), alt: 'Maqueta sectorial acompañada de las láminas de análisis.' },
      { src: pick('p5', '02'), alt: 'Lámina de análisis urbano del sector de estudio.' },
      { src: pick('p5', '03'), alt: 'Diagnóstico de movilidad y transporte del sector.' },
      { src: pick('p5', '04'), alt: 'Conclusiones de uso de suelo y normativa.' },
      { src: pick('p5', '05'), alt: 'Propuesta de diseño urbano y espacio público.' },
      { src: pick('p5', '06'), alt: 'Cortes generales de la pieza urbana propuesta.' },
      { src: pick('p5', '08'), alt: 'Detalle de la maqueta de la pieza urbana.' },
      { src: pick('p5', '09'), alt: 'Vista de la maqueta y su relación con el entorno construido.' },
      { src: pick('p5', '10'), alt: 'Registro de la sustentación del proyecto.' },
      { src: pick('p5', '11'), alt: 'Material gráfico del análisis del sector.' },
    ],
    featured: false,
  },
  {
    slug: 'eje-san-mateo',
    order: '06',
    title: 'Tejido de Ciudad · Eje San Mateo',
    shortTitle: 'Eje San Mateo',
    semester: 'VI',
    course: 'Proyectos 6',
    period: '2025 · II',
    typology: 'Pieza urbana, espacio público y equipamientos',
    location: 'Pereira, Risaralda',
    place: 'Avenida 30 de Agosto · Eje San Mateo',
    summary:
      'Una pieza urbana de 92.544 m² que cose los fragmentos de la Avenida 30 de Agosto.',
    description: [
      'El proyecto interviene el eje San Mateo en un polígono de 92.544 m². Propone una pieza urbana compuesta por plazas, parques, comercio, vivienda, hotel, miradores, museo de la memoria y una plaza de la memoria.',
      'La intervención busca transformar el sector en un punto de conexión urbana mediante recorridos peatonales, cicloruta, rampas, escaleras y espacios de permanencia.',
    ],
    theme:
      'El tema central de Proyectos 6 es el tejido de ciudad, entendido como el proceso de integrar, articular y reconectar los fragmentos urbanos de la Avenida 30 de Agosto.',
    objective:
      'Consolidar el eje San Mateo como pieza urbana activa: mejorar la conectividad peatonal, transformar los vacíos urbanos en espacio público, integrar vivienda, comercio y equipamientos, y fortalecer la memoria urbana del sector.',
    strategies: [
      { title: 'Recuperación del espacio público', text: 'Los vacíos residuales del eje se convierten en plazas y parques.' },
      { title: 'Movilidad y conectividad', text: 'Recorridos peatonales, cicloruta, rampas y escaleras que salvan los desniveles.' },
      { title: 'Bulevar urbano', text: 'Un eje continuo articula todas las piezas del polígono.' },
      { title: 'Nodos de actividad', text: 'Puntos de intensidad programática distribuidos a lo largo del recorrido.' },
      { title: 'Plan de masas mixto', text: 'Vivienda, comercio, hotel y equipamientos culturales en una misma pieza.' },
    ],
    facts: [
      { label: 'Área de intervención', value: '92.544 m²' },
      { label: 'Curso', value: 'Proyectos 6 · Tejido de ciudad' },
      { label: 'Programa', value: 'Plazas, parques, comercio, vivienda, hotel, miradores y museo de la memoria' },
    ],
    cover: pick('p6', '07'),
    coverAlt: 'Planta urbana general de la intervención del eje San Mateo a escala 1:1500.',
    gallery: [
      { src: pick('p6', '07'), alt: 'Planta general de la pieza urbana propuesta sobre el eje San Mateo.' },
      { src: pick('p6', '14'), alt: 'Render del bulevar urbano y los espacios de permanencia.' },
      { src: pick('p6', '15'), alt: 'Render de la plaza de la memoria propuesta.' },
      { src: pick('p6', '04'), alt: 'Maqueta de la pieza urbana del eje San Mateo.' },
      { src: pick('p6', '06'), alt: 'Detalle de la maqueta con los nodos de actividad.' },
      { src: pick('p6', '08'), alt: 'Corte urbano del eje intervenido.' },
      { src: pick('p6', '09'), alt: 'Perfil del bulevar y la cicloruta propuesta.' },
      { src: pick('p6', '10'), alt: 'Sección de la relación entre vivienda, comercio y espacio público.' },
      { src: pick('p6', '11'), alt: 'Corte por los miradores y las plazas del proyecto.' },
      { src: pick('p6', '02'), alt: 'Esquema de análisis del polígono de intervención.' },
      { src: pick('p6', '03'), alt: 'Diagrama de conectividad y movilidad del eje.' },
    ],
    featured: false,
  },
  {
    slug: 'colectivo-vii',
    order: '07',
    title: 'Ejercicio Colectivo',
    shortTitle: 'Colectivo',
    semester: 'VII',
    course: 'Colectivo de Arquitectura',
    period: '2026 · I',
    typology: 'Ejercicio colectivo de programa y forma',
    location: 'Pereira, Risaralda',
    place: 'Predio urbano normado',
    summary:
      'La norma como material de proyecto: índice de ocupación, paramento y alturas convertidos en forma.',
    description: [
      'El ejercicio parte del análisis del predio: el paramento y las alturas que se tienen con los edificios de alrededor, y la identificación de dos accesos que corresponden a la vía principal y a la vía secundaria.',
      'Las condiciones normativas —un índice de ocupación del 80 % y un índice de construcción de 2— se asumen como punto de partida del proyecto y no como una restricción posterior.',
      'Más que un edificio, este proyecto es un diálogo entre la ley urbana y la forma física. Al integrar recorridos dinámicos y perspectivas abiertas, el diseño logra que la verticalidad y la porosidad actúen como motores de la interacción social.',
    ],
    theme:
      'El colectivo trabaja simultáneamente memoria de forma, función, técnica y contexto sobre un mismo predio, comparando las respuestas de todo el grupo.',
    objective:
      'Demostrar que la estructura, la forma y el programa pueden derivarse de la norma urbana sin renunciar a la calidad espacial.',
    strategies: [
      { title: 'Lectura del paramento', text: 'Las alturas de los edificios vecinos definen el perfil del volumen.' },
      { title: 'Doble acceso', text: 'La vía principal y la secundaria organizan los ingresos del proyecto.' },
      { title: 'Índices como forma', text: 'Ocupación del 80 % e índice de construcción de 2 como generadores volumétricos.' },
      { title: 'Verticalidad y porosidad', text: 'Los vacíos del edificio son los que activan la interacción social.' },
    ],
    facts: [
      { label: 'Índice de ocupación', value: '80 %' },
      { label: 'Índice de construcción', value: '2' },
      { label: 'Curso', value: 'Colectivo · VII semestre' },
    ],
    cover: pick('p7c', '04'),
    coverAlt: 'Lámina a mano del ejercicio colectivo con memorias de forma, función, técnica y contexto.',
    gallery: [
      { src: pick('p7c', '04'), alt: 'Lámina completa del ejercicio colectivo con plantas, cortes y memorias.' },
      { src: pick('p7c', '03'), alt: 'Detalle de los esquemas de forma y contexto del ejercicio.' },
    ],
    featured: false,
  },
  {
    slug: 'museo-batallon-san-mateo',
    order: '08',
    title: 'Museo de Historia y Cultura',
    shortTitle: 'Museo',
    semester: 'VII',
    course: 'Proyectos 7',
    period: '2026 · I',
    typology: 'Equipamiento cultural',
    location: 'Pereira, Risaralda',
    place: 'Antiguo Batallón San Mateo',
    summary:
      'Una megaestructura que libera el primer nivel y devuelve el Batallón San Mateo a la ciudad.',
    description: [
      'El proyecto se plantea como un museo urbano ubicado en el antiguo Batallón San Mateo, entendido como una pieza de transformación cultural dentro de un sector con alto potencial de renovación.',
      'El museo se concibe como un equipamiento de memoria, encuentro y exposición, donde la arquitectura genera la conexión entre el pasado del predio y las dinámicas urbanas contemporáneas. La propuesta incorpora una estructura elevada, grandes voladizos y espacios públicos integrados al recorrido.',
      'El emplazamiento se reconoce como un punto estratégico de escala, conectividad y valor urbano, que permite articular los espacios públicos con la movilidad y los sectores próximos.',
    ],
    theme:
      'El proyecto se enmarca en la idea de componer y tejer ciudad, entendiendo el equipamiento no como un objeto aislado sino como una pieza que dialoga con su entorno urbano. El desarrollo proyectual abarca múltiples escalas —desde la territorial hasta la arquitectónica— articulando análisis urbano, intervención del espacio público y propuesta edificatoria.',
    objective:
      'Transformar el antiguo Batallón San Mateo en un nodo cultural y público para la ciudad, mediante la creación de un museo que integre memoria, espacio público, paisaje y actividad urbana: abrir el predio, generar recorridos accesibles, consolidar zonas de permanencia y activar nuevas relaciones comunitarias.',
    strategies: [
      { title: 'Apertura urbana', text: 'Plazas, recorridos y espacios de transición que conectan el museo con la ciudad.' },
      { title: 'Espacio público', text: 'Red de zonas verdes, plazoletas y áreas de estancia dentro del predio.' },
      { title: 'Memoria y cultura', text: 'Salas de exposición, archivo, auditorio y espacios de encuentro.' },
      { title: 'Estructura y paisaje', text: 'Una megaestructura libera el primer nivel mediante grandes voladizos.' },
    ],
    facts: [
      { label: 'Emplazamiento', value: 'Antiguo Batallón San Mateo, Pereira' },
      { label: 'Curso', value: 'Proyectos 7 · Componer y tejer ciudad' },
      { label: 'Programa', value: 'Salas de exposición, archivo, auditorio y espacio público' },
    ],
    documents: [{ label: 'Portafolio · VII semestre', driveId: '1URYP_nkjToiFtPdBFziuR2IY-oVjMulD' }],
    cover: pick('inicio', '04c'),
    coverAlt: 'Render del museo al atardecer: megaestructura roja en voladizo sobre el primer nivel liberado.',
    gallery: [
      { src: pick('inicio', '04'), alt: 'Render exterior del museo con la estructura roja en voladizo.' },
      { src: pick('p7', '10'), alt: 'Lámina de renders: recepción del primer piso del museo.' },
      { src: pick('p7', '11'), alt: 'Lámina de renders interiores de las salas de exposición.' },
      { src: pick('p7', '08'), alt: 'Vista general del proyecto sobre el predio del Batallón San Mateo.' },
      { src: pick('p7', '07'), alt: 'Aproximación a la megaestructura y al espacio público del acceso.' },
      { src: pick('p7', '05'), alt: 'Planta del museo y su relación con el espacio público propuesto.' },
      { src: pick('p7', '02'), alt: 'Esquema de implantación y análisis del predio.' },
      { src: pick('p7', '04'), alt: 'Diagrama de recorridos y zonas de permanencia.' },
      { src: pick('p7', '06'), alt: 'Corte del museo mostrando la liberación del primer nivel.' },
    ],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getNeighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
