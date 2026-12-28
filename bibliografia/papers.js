/* LINKS:
  drive:    https://drive.google.com/file/d/ ...
  resumen:  https://docs.google.com/document/d/ ...
*/
const Formato = {/*
  PAPER : {
    // cita
      !nombre : string
      !año: int
      !autores : string | [AUTOR]
      en : string | CONF_LINK | CONF_DIRECT | BIB_REF
      editorial : string
      editores : string | [AUTOR]
      school: string
      isbn : string
      issn : string
      doi : string
      web : string
    // más info
      url : string
      drive : string
      resumen : string
      tags : [string]
      paraCitar : [string]
      citas : [{!id : string, n : int | string, !desc : string | [string]}]
      dup : string (clave de bib.papers)
  }
  AUTOR : string | {A : string | [string], N: string | [string]}
  CONF_LINK : {
    !C : string (clave de bib.conferencias o de bib.revistas)
    a : int // n° artículo
    p : string // páginas en formato nn-nn
  }
  CONF_DIRECT : {
    !T : string
    short : string
    n : int
    v : int
    f : FECHA
    l : string
    cap : int
    caps : string
    a : int // n° artículo
    p : string // páginas en formato nn-nn
    editorial : string
    autores : string | [AUTOR]
    c : string
  }
  BIB_REF : {
    !B : string (clave de bib.papers)
  }
  FECHA : {!a : int, m : int, d : int | string}
*/};

bib.papers = {
  'aele_2019':{ // JADIPRO 19 (poster)
    nombre: "Electrónica aplicada para Ciencias y Tecnología con Arduino en la Escuela",
    año: 2019,
    autores: [{A:"Fernández-Florio",N:"Gonzalo"},{A:"Cossio-Mercado",N:"Christian"},{A:"Macario-Cabral",N:"Daniela"},{A:"Reartes",N:"Christian"}],
    en: {T:"Segundas Jornadas Argentinas de Didáctica de la Programación"},
    url: 'https://jadipro.unc.edu.ar/wp-content/blogs.dir/34/files/sites/34/2019/07/JADIPRO2019_paper_24.pdf',
    tags: ["Arduino","AelE","Bloques"]
  },
  'aele_2021':{ // JADICC 21 - AelE
    nombre: "Arduino en la Escuela: una herramienta versátil para la enseñanza de programación y robótica",
    año: 2021,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:["Ticona","Oquendo"],N:["María","Belén"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {T:"Jornadas Argentinas de Didáctica de las Ciencias de la Computación 2021",p:"32-44"},
    tags: ["Arduino","AelE","Bloques"]
  },
  'enfoqueEspiralado_2022':{ // JADICC 22 - Enfoque espiralado
    nombre: "Aprender programación usando bloques y texto en forma simultánea - Un enfoque espiralado",
    año: 2022,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:["Martínez", "López"],N:["Pablo","E"]},{A:"Martínez",N:["María","Cecilia"]}],
    en: "Jornadas Argentinas de Didáctica de las Ciencias de la Computación (JADiCC), 18-20 de agosto de 2022, Corrientes, Argentina",
    web: 'https://repositorio.unne.edu.ar/handle/123456789/50765',
    tags: ["Enfoque","Bloques"]
  },
  'conocimientosPrevios_2023':{ // JAIIO 23
    nombre: "Relevamiento de conocimientos previos de programación en el nivel universitario",
    año: 2023,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Martínez",N:["María","Cecilia"]},{A:["Martínez", "López"],N:["Pablo","E"]}],
    en: "Simposio Argentino de Educación en Informática (SAEI) - Jornadas Argentinas de Informática e Investigación Operativa (JAIIO) 2023, 4-8 de septiembre de 2023, La Plata, Argentina",
    web: 'https://publicaciones.sadio.org.ar/index.php/JAIIO/article/view/632/647'
  },
  'conocimientosPrevios_2024':{ // JAIIO EXT 24
    nombre: "Relevamiento de conocimientos previos de programación en el nivel universitario",
    año: 2024,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Martínez",N:["María","Cecilia"]},{A:["Martínez", "López"],N:["Pablo","E"]}],
    en: {T:"Electronic Journal of SADIO (EJS)", v:23, n:2, f:{a:2024}, p:"150-175"},
    web: 'https://publicaciones.sadio.org.ar/index.php/EJS/article/view/862/701'
  },
  'dov_2023':{ // JADICC 23 - DOV
    nombre: "Enseñanza de fundamentos conceptuales de programación usando Arduino",
    año: 2023,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {C:"JADICC_2023", p:"390-408"},
    web: "https://rdi.uncoma.edu.ar/handle/uncomaid/18418",
    tags: ["Arduino","AelE","Bloques"]
  },
  'PRENDER_2023':{ // JADICC 23 - PRENDER
    nombre: "PRENDER: Una propuesta didáctico-pedagógica para la enseñanza de las Ciencias de la Computación",
    año: 2023,
    autores: [{A:"Cossio-Mercado",N:"Christian"},{A:"Fernández",N:["Gonzalo","Pablo"]}],
    en: {C:"JADICC_2023", p:"322-354"},
    web: "https://rdi.uncoma.edu.ar/handle/uncomaid/18418",
    tags: ["Enfoque"]
  },
  'aele_2024':{ // CLEI 24
    nombre: "AelE: a versatile tool for teaching programming and robotics using Arduino",
    año: 2024,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {T:"2024 L Latin American Computer Conference (CLEI)", l:"La Plata, Argentina"},
    doi: "10.1109/CLEI64178.2024.10700288",
    tags: ["Arduino","AelE","Bloques"]
  },
  'aele_jar':{ // JAR - AelE
    nombre: "AelE: una herramienta para la enseñanza de programación basada en Arduino",
    año: 2024,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: "Jornadas Argentinas de Robótica (JAR), 4-7 de junio de 2024, Buenos Aires, Argentina",
    tags: ["Arduino","AelE","Bloques"]
  },
  'dov_2024':{ // JADICC 24 ( reversión del rechazado de CLEI )
    nombre: "¿Es posible enseñar los fundamentos de la programación sólo con Arduino?: Análisis de un curso introductorio para estudiantes de secundaria usando bloques",
    año: 2024,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {C:"JADICC_2024"},
    tags: ["Arduino","AelE","Bloques"]
  },
  'ubaxxii_2024':{ // JADICC 24 - UBA XXII
    nombre:"Iniciación a la programación en contextos de encierro con Arduino",
    año: 2024,
    autores: [{A:"Macario-Cabral",N:"Daniela"},{A:"Cossio-Mercado",N:"Christian"},{A:"Fernández",N:["Gonzalo","Pablo"]}],
    en: {C:"JADICC_2024"},
    tags: ["Arduino","AelE","Bloques"]
  },
  'meta_2024':{ // JADICC 24 - Metacognición
    nombre:"¿Cómo llevar lo que sabemos de Metacognición a las clases de programación?",
    año: 2024,
    autores: [{A:"Cossio-Mercado",N:"Christian"},{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Pérez",N:"Gastón"}],
    en: {C:"JADICC_2024"}
  },
  'modelos_computo_2024':{ // JADICC 24 - Modelos de Cómputo
    nombre:"Reflexiones sobre la naturaleza de la Computación",
    año: 2024,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:["Martínez", "López"],N:["Pablo","E"]},{A:"Artopoulos",N:"Alejandro"},{A:"Lliteras",N:"Alejandra"}],
    en: {C:"JADICC_2024"}
  },
  'aeleUnipe_2025':{ // JAIIO 25 - AelE Unipe
    nombre: "Aceptación y apropiación del entorno AelE por parte de docentes en formación",
    año: 2025,
    autores: [{A:"Brassesco",N:"Virginia"},{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Ojeda",N:"Yamila"}],
    en: "Simposio Argentino de Educación en Informática (SAEI) - Jornadas Argentinas de Informática e Investigación Operativa (JAIIO) 2025, 4-7 de agosto de 2025, La Plata, Argentina",
    tags: ["Arduino","AelE","Bloques"]
  },
  'comparativaArduino_2025':{ // CLEI 25 ( reversión del rechazado de WiPSCE )
    nombre: "Assessment of Arduino block-based programming environments for teaching and learning",
    año: 2025,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {T:"2025 LI Latin American Computer Conference (CLEI)", l:"Valparaíso, Chile"},
    doi: "10.1109/CLEI67442.2025.11420361",
    tags: ["Arduino","AelE","Bloques"]
  },
  'desafiosBloques_2025':{ // CLEI 25 ( reversión del rechazado de WiPSCE )
    nombre: "Challenges of the development of a block-based programming environment for Arduino",
    año: 2025,
    autores: [{A:"Cossio-Mercado",N:"Christian"},{A:"Fernández",N:["Gonzalo","Pablo"]}],
    en: {T:"IEEE CHILECON 2025"},
    doi: "10.1109/CHILECON66915.2025.11476003",
    tags: ["Arduino","AelE","Bloques"]
  },
  'Caballero2025':{ // JAIIO 25 - ProgrEval
    nombre: "ProgrEval: Una propuesta metodológica para la evaluación de conocimientos de programación",
    año: 2025,
    autores: [{A:"Caballero", N:"Tomás"},{A:"Fernández-Ortúzar", N:"Agustín"},{A:"Fernández", N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado", N:"Christian"}],
    en: {T:"54 Jornadas Argentinas de Informática (JAIIO), 4-7 de agosto de 2025, La Plata, Argentina"},
    web: "https://revistas.unlp.edu.ar/JAIIO/article/view/19967/20204"
  },
  'Alliani2025':{ // JAIIO 25 - DALA
    nombre: "DALALearn: Una App educativa de programación para enseñar y realizar experimentos",
    año: 2025,
    autores: [{A:"Alliani",N:"Federico"},{A:"Raposeiras",N:"Lucas"},{A:"Fernández",N:["Gonzalo","P"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {T:"54 Jornadas Argentinas de Informática (JAIIO), 4-7 de agosto de 2025, La Plata, Argentina"}
  },
  'Alliani2026':{ // JAIIO 25 EXT - DALA
    nombre: "DALALearn: Una plataforma para la enseñanza y la investigación en programación",
    año: 2026,
    autores: [{A:"Alliani",N:"Federico"},{A:"Raposeiras",N:"Lucas"},{A:"Fernández",N:["Gonzalo","P"]},{A:"Cossio-Mercado",N:"Christian"}],
    en: {T:"SADIO Electronic Journal of Informatics and Operations Research (EJS)", v:25, n:2}
  },
  'problematicasPrimerCurso':{ // JADICC 25 - Problemáticas
    nombre: "Problemáticas del diseño de un primer curso de programación profesional",
    año: 2025,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:["Martínez", "López"],N:["Pablo","E"]},{A:"Garzón",N:"Magdalena"}],
    en: {C:"JADICC_2025"}
  },
  'PCIA':{ // Capítulo PC
    nombre: "Repensando el Pensamiento Computacional en tiempos de IA",
    año: 2026,
    autores: [{A:"Artopoulos",N:"Alejandro"},{A:"Fernández",N:["Gonzalo","Pablo"]},{A:["Martínez", "López"],N:["Pablo","E"]},{A:"Lliteras",N:"Alejandra"}],
    en: 'tecnoPedagogias',
  },
  'tecnoPedagogias':{ // Libro PC
    nombre: "Tecnopedagogías: Superpoderes docentes en la era de la IA",
    año: 2026,
    autores: [{A:"Artopoulos",N:"Alejandro"}],
    editorial: "Aique Grupo Editor",
    isbn: "978-987-06-1140-0"
  },
  'progrEvalJAIIO26':{ // JAIIO 26 - ProgrEval
    nombre: "ProgrEval: Generación asistida de consignas de evaluación para la enseñanza de programación",
    año: 2026,
    autores: [{A:"Caballero", N:"Tomás"},{A:"Fernández-Ortúzar", N:"Agustín"},{A:"Fernández", N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado", N:"Christian"}],
    en: {T:"55 Jornadas Argentinas de Informática (JAIIO), 10-13 de agosto de 2026, La Plata, Argentina", v: 12, n:8, p:"47-60"},
    web: "https://revistas.unlp.edu.ar/JAIIO/article/view/22277/23828"
  },
  'qoCodeJAIIO26':{ // JAIIO 26 - QoCode
    nombre: "QoCode: Evaluación automática de calidad de código en tareas de programación",
    año: 2026,
    autores: [{A:"Varani", N:"Victoria"},{A:"Ventrici", N:"Bruno"},{A:"Fernández", N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado", N:"Christian"}],
    en: {T:"55 Jornadas Argentinas de Informática (JAIIO), 10-13 de agosto de 2026, La Plata, Argentina", v: 12, n:8, p:"33-46"},
    web: "https://revistas.unlp.edu.ar/JAIIO/article/view/22274/23827"
  },
  'progrEvalCLEI26':{ // CLEI 26 - ProgrEval
    nombre: "ProgrEval: Assisted Generation of Assessment Tasks for Programming Education",
    año: 2026,
    autores: [{A:"Caballero", N:"Tomás"},{A:"Fernández-Ortúzar", N:"Agustín"},{A:"Fernández", N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado", N:"Christian"}],
    en: {T:"2026 LII Latin American Computer Conference (CLEI)", l:"Ciudad de México, México"},
    doi: "10.1109/CLEI71791.2026.11808701"
  },
  'qoCodeCLEI26':{ // CLEI 26 - QoCode
    nombre: "QoCode: Automated Code Quality Assessment in Programming Assignments",
    año: 2026,
    autores: [{A:"Varani", N:"Victoria"},{A:"Ventrici", N:"Bruno"},{A:"Fernández", N:["Gonzalo","Pablo"]},{A:"Cossio-Mercado", N:"Christian"}],
    en: {T:"2026 LII Latin American Computer Conference (CLEI)", l:"Ciudad de México, México"},
    doi: "10.1109/CLEI71791.2026.11808794"
  },
  'ar2r4':{ // JAR - AR2-R4
    nombre: "AR2-R4: Robot Educativo de diseño abierto ROS2-compatible basado en Arduino UNO R4",
    año: 2026,
    autores: [{A:"Fernández",N:["Gonzalo","Pablo"]},{A:"Herrera",N:"Leon"},{A:"Cossio-Mercado",N:"Christian"},{A:"de Cristóforis",N:"Pablo"}],
    en: "Jornadas Argentinas de Robótica (JAR), 3-6 de noviembre de 2026, Rosario, Argentina"
  },
  'codingAsLanguage':{
    nombre: "Coding as another language: a pedagogical approach for teaching computer science in early childhood",
    año: 2022,
    autores: [{A:["Umaschi","Bers"],N:"Marina"}],
    en: {T:"Journal of Computers in Education",n:6,p:"499-528"},
    url: "https://doi.org/10.1007/s40692-019-00147-3",
    tags: ["Enfoque"]
  },
  'programAr':{
    nombre: "Program.AR: una propuesta para incorporar Ciencias de la Computación a la escuela argentina",
    año: 2015,
    autores: [{A:"Bonello",N:["M","B"]},{A:"Czemerinski",N:"H"}],
    tags: ["Enfoque"],
    url:'https://es.scribd.com/document/326874109/Bonello-Belen-Una-Propuesta-Para-Incorporar-CC-en-La-Escuela-Argentina-1'
  },
  'Sadosky2016':{
    nombre:"Una propuesta para refundar la enseñanza de la computación en las escuelas argentinas",
    año: 2013,
    autores: "{Fundación Sadosky}",
    web: "https://fundacionsadosky.org.ar/wp-content/uploads/2023/03/cc-2016.pdf",
    tags: ["Enfoque"]
  },
  'fundamentosTeoricos':{
    nombre: "Los fundamentos teóricos de un método para enseñar a programar. Un modelo de cómputo general y su máquina notacional como sistema de decisiones de diseño",
    año: 2026,
    autores: [{A:["Martínez", "López"],N:["Pablo","E"]},{A:["Sawady","O'Connor"],N:"Federico"}],
    en: {C:"JADICC_2026"}
  },
  'propuestaCurricularSadosky':{
    nombre: "Propuesta curricular para la inclusión de las Ciencias de la Computación en la educación obligatoria de la Argentina",
    año: 2024,
    autores: [{A:"Dabbah",N:"Julián"},{A:"Fleitas",N:"Dolores"},{A:"Garzón",N:"Magdalena"},{A:"Gómez",N:["Marcos","Javier"]},{A:"Martínez",N:["María","Cecilia"]},{A:["Martínez", "López"],N:["Pablo","E"]},{A:"Peretti",N:"Gabriela"}],
    editorial: "Fundación Sadosky, Buenos Aires",
    web: 'https://curriculum.program.ar/',
    tags: ["Enfoque"]
  },
  'basesConceptuales':{
    nombre: "Las bases conceptuales de la programación. Una nueva forma de aprender a programar",
    año: 2013,
    autores: [{A:["Martínez", "López"],N:["Pablo","E"]}],
    editorial: "EBook (1era ed.). La Plata, el autor",
    isbn: '978-987-33-4081-9',
    tags: ["Enfoque"],
    url: 'http://www.gobstones.org/bibliografia/Libros/BasesConceptualesProg.pdf',
    // REVISAR :
    resumen: '1ZLxy_ROXFtGPfZYYrG1NkSoDyJWXsUgcQa1EjYJm7Yw',
    citas: [
      {id:'onTheCruelty', desc:['La programación provee formas de explicitar el proceso de abstracción y usarla para resolver problemas','Una de las "novedades radicales" de la programación es que una misma especialidad se encarga de todos los niveles de abstracción']},
      {id:'nombreVerdadero', desc:'Artículo que discute las bases conceptuales del enfoque Gobstones'},
      {id:'InvarianteDeCiclo', desc:'Invariante de ciclo'},
      {id:'Folds', desc:'Folds'},
      {id:'FPwBananas', desc:'Generalizaciones asociadas al fold'},
      {id:'SchemasAlgorithmiques', desc:'Enfoque de esquemas básicos de algoritmos'}
    ]
  },
  'FS2P':{
    nombre: "Ciencias de la Computacion para el aula: 2do ciclo de Primaria",
    año: 2018,
    autores: [{A:"Areces",N:"Carlos"},{A:"Benotti",N:"Luciana"},{A:["Cortez","Sanchez"],N:"Joshep"},{A:"Fervari",N:"Raul"},{A:"Garcia",N:"E"},{A:"Martinez",N:"Cecilia"},{A:"Onetti",N:"Martin"},{A:["Rodriguez","Pesce"],N:"Eduardo"},{A:"Wolovick",N:"Nicolas"},{A:"Gómez",N:["Marcos","Javier"]}],
    en: "Ciencias de la Computacion para el aula. Fundacion Sadosky: Program.ar",
    tags: ["Enfoque"]
  },
  'manualsadosky_secundaria1':{
    nombre: "Ciencias de la computación para el aula: 1er. ciclo de secundaria (libro para docentes)",
    año: 2019,
    autores: [{A:["Martínez","López"],N:["Pablo","Ernesto"]},{A:"Aloi",N:"Federico"},{A:"Ciolek",N:["Daniel","A"]},{A:"Martínez",N:"Federico"},{A:"Pari",N:"Denise"},{A:"Tobia",N:"Pablo"}],
    editorial: "Ciudad Autónoma de La Plata, Argentina: Fundación Sadosky",
    web: 'http://program.ar/descargas/cc_para_el_aula-1er_ciclo_secundaria.pdf',
    tags: ["Enfoque"]
  },
  'manualsadosky_secundaria2':{
    nombre: "Ciencias de la computación para el aula: 2do. ciclo de secundaria (libro para docentes)",
    año: 2019,
    autores: [{A:"Banchoff",N:"Claudia"},{A:"Czemerinski",N:"Hernán"},{A:"Dabbah",N:"Julián"},{A:"Frizzo",N:"Franco"},{A:"Queiruga",N:"Claudia"},{A:"Venosa",N:"Paula"}],
    editorial: "Ciudad Autónoma de La Plata, Argentina: Fundación Sadosky",
    web: 'https://program.ar/descargas/cc_para_el_aula-2do_ciclo_secundaria.pdf',
    tags: ["Enfoque"]
  },
  'Martínez2021':{
    nombre: "Enfoques y perspectivas didácticas globales en la enseñanza de la computación",
    año: 2021,
    autores: [{A:"Martínez",N:["María","Cecilia"]},{A:"Borchardt",N:"Mara"}],
    en: {T:"Anales de SAEI 2021 Simposio Argentino de educación en informática (JAIIO)", p:"95-106"},
    web: "https://50jaiio.sadio.org.ar/pdfs/saei/SAEI-08.pdf",
    tags: ["Enfoque"]
  },
  'Martinez2022':{
    nombre: "Hacia un currículum emancipador de las Ciencias de la Computación",
    año: 2022,
    autores: [{A:"Martínez",N:"Cecilia"},{A:"Gómez",N:"Marcos"},{A:["Martínez","Lopez"],N:"Pablo"},{A:"Borchardt",N:"Mara"},{A:"Garzón",N:"Magdalena"}],
    en: {T:"Revista Latinoamericana de Economía y Sociedad Digital", n:3, p:"1-25"},
    doi: "10.53857/lbus5649",
    tags: ["Enfoque"]
  },
  'Wachenchauzer2014':{
    nombre: "The evolution of computer education in Latin America: the case of Argentina",
    año: 2014,
    autores: [{A:"Wachenchauzer",N:"Rosita"}],
    en: {T:"ACM Inroads", v:5, n:1, p:"70-76", editorial:"Association for Computing Machinery"},
    issn: "2153-2184",
    doi: "10.1145/2568195.2568215",
    web: "doi"
  },
  'CognitiveModel4Curriculum':{
    nombre: "A cognitive model for structuring an introductory programming curriculum",
    año: 1974,
    autores: [{A:"Kreitzberg",N:["C","B"]},{A:"Swanson",N:"L"}],
    en: {T:"Proceedings of the May 6-10, 1974, National Computer Conference and Exposition (AFIPS '74)", f:{a:1974, m:5, d:"6-10"}, l:"New York, NY", p:"307-311", c:"ACM"},
    doi: "10.1145/1734263.1734297",
    tags: ["Enfoque"]
  },
  'theory4IntroProg':{
    nombre: "A theory of instruction for introductory programming skills",
    año: 2019,
    autores: [{A:"Xie",N:"Benjamin"},{A:"Loksa",N:"Dastyni"},{A:"Nelson",N:["Greg","L"]},{A:"Davidson",N:["Mattthew","J"]},{A:"Dong",N:"Dongsheng"},{A:"Kwik",N:"Harrison"},{A:["Hui","Tan"],N:"Alex"},{A:"Hwa",N:"Leanne"},{A:"Li",N:"Min"},{A:"Ko",N:["Amy","J"]}],
    en: {C:"CSEduc_29_2", p:"205-253"},
    doi: '10.1080/08993408.2019.1565235',
    tags: ["Enfoque"],
    url: 'https://faculty.washington.edu/ajko/papers/Xie2019IntroCSTheoryOfInstruction.pdf',
    // REVISAR :
    resumen: '12d2J8NU0kwZzh19p5IyOzJgCSeGfWMD0dQrBpHsiBzs',
    citas: [
            {id:'AssessmentCS1', desc:'Las construcciones básicas de programación'},
            {id:'ModelsNTheories', desc:'Usar las construcciones básicas de programación para seguimiento y escritura de sintaxis'},
            {id:'ThresholdConceptsNSkills', desc:['Usar las construcciones básicas de programación para seguimiento y escritura de sintaxis','Aprender a programar requiere también aprender a usar "habilidades" pero los cursos CS1 no enseñan eso']},
        {id:'ProgrammingPedagogy', desc:['Usar las construcciones básicas de programación para seguimiento y escritura de sintaxis','Todas esas habilidades están relacionadas pero son distintas']},
        {id:'Lopez, Whalley, Robbins, & Lister, 2008', desc:['El seguimiento es una habilidad crítica','Todas esas habilidades están relacionadas pero son distintas','Correlación positiva entre explicar código y escribir código','Sugiere jerarquía de habilidades de programación','Explicar código es una habilidad precursora de Escribir código']},
        {id:'Venables, Tan, & Lister, 2009', desc:['El seguimiento es una habilidad crítica','Todas esas habilidades están relacionadas pero son distintas','Relación causal entre Seguimiento y Escritura','A partir de Seguimiento y Explicación se puede predecir la performance en Escritura','Explicar código es una habilidad precursora de Escribir código']},
        {id:'Nelson, Xie, and Ko, 2017', desc:['Definición de seguimiento de código: Capacidad para observar el código y predecir el estado final y el output','Definición de seguimiento: Entender todos los mapeos entre sintaxis, semántica y estado durante la compilación']},
        {id:'Whalley et al., 2006', desc:['Definición de explicación de código: Leer código y describirlo en función de su propósito','Usa la taxonomía SOLO']},
        {id:'Robins, Rountree, & Rountree, 2003', desc:['Definición de escribir código: Componer código de forma sintácticamente correcta con un propósito en el contexto de un problema o una especificación','Todas esas habilidades están relacionadas pero son distintas']},
        {id:'Corney, Lister, & Teague, 2011', desc:'Todas esas habilidades están relacionadas pero son distintas'},
            {id:'TheoryOfInstruction', desc:['Hay que especificar la estructura del conocimiento para que pueda ser leida por le estudiante y una secuencia para presentar los materiales','una teoría de instrucción debe definir cómo se estructura y secuencia el conocimiento']},
            {id:'CognitiveModel4Curriculum', desc:['Aunque aprenden los conceptos, no pueden aplicarlos en habilidades de programación','Noción de meta-reglas de generalización de técnicas de resolución de problemas (como los templates, abstracciones del conocimiento programático)']},
        {id:'Clear et al., 2011', desc:['Raíz de mucho del trabajo sobre relaciones entre las habilidades de seguimiento, explicación y escritura de código','Investiga el aprendizaje de principiantes con la taxonomía SOLO']},
            {id:'TaxonomySOLO', desc:'Taxonomía SOLO'},
        {id:'Murphy, Fitzgerald, Lister, & McCauley, 2012', desc:'Usa la taxonomía SOLO'},
        {id:'Philpott, Robbins, & Whalley, 2007', desc:['Usa la taxonomía SOLO','El seguimiento es habilidad requerida para explicar código']},
        {id:'Lister et al., 2006', desc:'Expertes ven "el bosque" pero principiantes sólo ven árboles'},
        {id:'Sheard et al., 2008', desc:['Correlación positiva entre explicar código y escribir código','Explicar código es una habilidad precursora de Escribir código']},
        {id:'Clancy & Linn, 1999', desc:['Definición de template: Representación del conocimiento usando porciones de código similares a patrones','Los templates son abstracciones de conocimiento programático que tiene generalidad y reusabilidad','Estudiantes se pueden beneficiar de ejercicios sobre comprensión de código, sobre identificar cuándo usar un patrón y cuándo no, sobre considerar varias representaciones de patrones y sobre comparar patrones relacionados']},
        {id:'Clancy & Linn, 1992', desc:'Los templates son abstracciones de conocimiento programático que tiene generalidad y reusabilidad'},
        {id:'Rist, 1989', desc:['Esquemas (como los templates, abstracciones del conocimiento programático)','Proveer templates reduce la demanda cognitiva y ayuda a la descomposición de problemas']},
        {id:'Anderson et al., 1984', desc:'Noción de weak schemata (como los templates, abstracciones del conocimiento programático)'},
        {id:'Soloway & Ehrlich, 1984', desc:'Noción de plans in the work (como los templates, abstracciones del conocimiento programático)'},
        {id:'Mead et al., 2006', desc:'Proveer templates reduce la demanda cognitiva y ayuda a la descomposición de problemas'},
        {id:'Linn and Dalbey, 1985', desc:'Usar templates para avanzar en la "Chain of Cognitive Accomplishments" (features / planificación, testing, estructura / abstracción)'}
    ]
  },
  'spiralApproach':{
    nombre: "Teaching programming: A spiral approach to syntax and semantics",
    año: 1977,
    autores: [{A:"Shneiderman",N:"Ben"}],
    en: {C:"Comp&Educ_1_4", p:"193-197"},
    tags: ["Enfoque"],
    drive: '1rvF1J2nujMYLtW37Esw0rDy6di2K-w69',
    resumen: '1-QfPtlP57bwdiddpWBGrNYhYYhn8x5VGSUs_FHzqn_s',
    citas: [
      {id:'Shneiderman75', n:1, desc:'El modelo sintáctico/semántico para enseñar a programar'},
      {id:'CognitiveModel4Curriculum', n:2, desc:['El "computer shock" al aprender a programar','Framework psicológico para estructurar un curso introductorio']},
      {id:'TheoryOfInstruction', n:3, desc:'Framework teórico para el desarrollo de habilidades de programación'},
      {id:'Ausubel68', n:4, desc:'Framework teórico para el desarrollo de habilidades de programación'},
      {id:'Mayer75', n:5, desc:['Experimentos psicológicos para determinar el efecto de los modelos, los diagramas de flujo y los lenguajes de programación en el proceso de aprendizaje de principiantes','No hay diferencias significativas entre enseñar con y sin diagramas de flujo']},
      {id:'Mayer76', n:6, desc:['Experimentos psicológicos para determinar el efecto de los modelos, los diagramas de flujo y los lenguajes de programación en el proceso de aprendizaje de principiantes','No hay diferencias significativas entre enseñar con y sin diagramas de flujo']},
      {id:'Shneiderman&Mayer', n:7, desc:'El modelo sintáctico/semántico'},
      {id:'Shneiderman76', n:8, desc:'Modelo precursor del modelo sintáctico/semántico'},
      {id:'Mills71', n:9, desc:'Diseño top-down'},
      {id:'Wirth71', n:10, desc:'Refinamiento por etapas (stepwise refinement)'},
      {id:'Brooks74', n:11, desc:'Crítica a los diagramas de flujo: es documentación sobrevalorada'},
      {id:'Shneiderman&Mayer&McKay&Heller77', n:12, desc:'Falla al probar su utilidad en la composición, la comprensión, el debugging y la modificación de programas'}
    ]
  },
  'CS1WithPython':{
    nombre: "Another breadth-first approach to CS I using python",
    año: 2003,
    autores: [{A:"Shannon",N:"C"}],
    en: {C:"SIGCSEBull_35_1", p:"248-251"},
    tags: ["Enfoque"]
  },
  'didacticsCS':{
    nombre: "Didactics of introduction to computer science in high school",
    año: 2010,
    autores: [{A:"Armoni",N:"Michal"},{A:"Benaya",N:"Tamar"},{A:"Ginat",N:"David"},{A:"Zur",N:"Ela"}],
    en: {T:"Teaching Fundamental Concepts of Informatics", v:5941, c:"Springer", p:"36-48"},
    doi: '10.1007/978-3-642-11376-5_5',
    tags: ["Enfoque","High School"]
  },
  'Mason2024':{dup:'surveyInPr'},
  'surveyInPr':{
    nombre: "A Global Survey of Introductory Programming Courses",
    año: 2024,
    autores: [{A:"Mason",N:"Raina"},"Simon",{A:"Becker",N:["Brett","A"]},{A:"Crick",N:"Tom"},{A:"Davenport",N:["James","H"]}],
    en: {C:"SIGCSE_2024", p:"799-805"},
    isbn: "9798400704239",
    doi: "10.1145/3626252.3630761",
    web: 'https://dl.acm.org/doi/pdf/10.1145/3626252.3630761',
    tags: ["Enfoque","Review"],
    resumen: '1iyyLnEMXbORPshB879sDRu2DQ8f7Ul-4qy8jbxywbuc'
  },
  'surveyIntroProg':{
    nombre: "A survey of literature on the teaching of introductory programming",
    año: 2007,
    autores: [{A:"Pears",N:"A"},{A:"Seidman",N:"S"},{A:"Malmi",N:"L"},{A:"Mannila",N:"L"},{A:"Adams",N:"E"},{A:"Bennedsen",N:"J"},{A:"Paterson",N:"J"}],
    en: {C:"ITiCSE_WGR_2007", p:"204-223"},
    tags: ["Enfoque","Review"]
  },
  'revInPr':{
    nombre: "Introductory programming: a systematic literature review",
    año: 2018,
    autores: [{A:"Luxton-Reilly",N:"Andrew"},"Simon",{A:"Albluwi",N:"Ibrahim"},{A:"Becker",N:["Brett","A"]},{A:"Giannakos",N:"Michail"},{A:"Kumar",N:["Amruth","N"]},{A:"Ott",N:"Linda"},{A:"Paterson",N:"James"},{A:"Scott",N:["Michael","James"]},{A:"Sheard",N:"Judy"},{A:"Szabo",N:"Claudia"}],
    en: {C:"ITiCSE_2018",p:"55-106"},
    web: 'https://dl.acm.org/doi/abs/10.1145/3293881.3295779',
    url: 'https://sci-hub.ru/10.1145/3293881.3295779',
    tags: ["Enfoque","Review"]
  },
  'revTeachNLearnInPr':{
    nombre: "A Systematic Literature Review on Teaching and Learning Introductory Programming in Higher Education",
    año: 2019,
    autores: [{A:"Medeiros",N:["Rodrigo","Pessoa"]},{A:"Ramalho",N:["Geber","Lisboa"]},{A:"Falcão",N:["Taciana","Pontual"]}],
    en: {C:"IEEEed_62_2",p:"77-99"},
    doi: "10.1109/TE.2018.2864133",
    web: 'https://ieeexplore.ieee.org/abstract/document/8447543',
    url: "https://sci-hub.ru/10.1109/TE.2018.2864133",
    tags: ["Enfoque","Review"]
  },
  'LogoHistory':{
    nombre: "History of Logo",
    año: 2020,
    autores: [{A:"Solomon",N:"Cynthia"},{A:"Harvey",N:"Brian"},{A:"Kahn",N:"Ken"},{A:"Lieberman",N:"Henry"},{A:"Miller",N:["Mark","L"]},{A:"Minsky",N:"Margaret"},{A:"Papert",N:"Artemis"},{A:"Silverman",N:"Brian"}],
    en: {T:"Proc. ACM Program. Lang.", v:4, n:"HOPL", a:79, editorial:"Association for Computing Machinery"},
    doi: "10.1145/3386329",
    web: "doi",
    tags: ["Logo","Historia"]
  },
  'Martínez2022':{
    nombre: "Una mirada sobre la historia reciente de la computación en la escuela Argentina",
    año: 2022,
    autores: [{A:"Martínez",N:["María","Cecilia"]}],
    en: {nombre: "Ciencias de la Computación en la Escuela. Guia para enseñar mucho más que a programar", año: 2022, autores:[{A:"Bonello",N:"Belen"},{A:"Schapachnik",N:"Fernando"}], editorial:"Siglo XXI", isbn:"978-987-801-193-6", p:"89-114"},
    tags: ["Historia"]
  },
  'Tew2010': {dup:'AssessmentCS1'},
  'AssessmentCS1':{
    nombre: "Developing a validated assessment of fundamental CS1 concepts",
    año: 2010,
    autores: [{A:"Tew",N:["Allison","Elliott"]},{A:"Guzdial",N:"Mark"}],
    en: {C:"SIGCSE_2010", p:"97-101"},
    isbn: "9781450300063",
    doi: "10.1145/1734263.1734297",
    web: "doi",
    drive: "1DfOQtNRnq3wa2uQHFqu3-NmFGGmRLnV0",
    tags: ["Evaluación"]
  },
  'Tew2011':{
    nombre: "The FCS1: a language independent assessment of CS1 knowledge",
    año: 2011,
    autores: [{A:"Tew",N:["Allison","Elliott"]},{A:"Guzdial",N:"Mark"}],
    en: {C:"SIGCSE_2011", p:"111-116"},
    isbn: "9781450305006",
    doi: "10.1145/1953163.1953200",
    web: "doi",
    drive: "1Xg3pwELPECkAV0sQ6EIezZgBulKTpIkZ",
    tags: ["Evaluación"]
  },
  'Parker2016':{
    nombre: "Replication, Validation, and Use of a Language Independent CS1 Knowledge Assessment",
    año: 2016,
    autores: [{A:"Parker",N:["Miranda","C"]},{A:"Guzdial",N:"Mark"},{A:"Engleman",N:"Shelly"}],
    en: {C:"ICER_2016", p:"93-101"},
    isbn: "9781450344494",
    doi: "10.1145/2960310.2960316",
    web: "doi",
    drive: "106ymZTiszn9DgOr7m3LC4fWHqS8b-hu5",
    tags: ["Evaluación"]
  },
  'Grover2020':{
    nombre: "Designing an Assessment for Introductory Programming Concepts in Middle School Computer Science",
    año: 2020,
    autores: [{A:"Grover",N:"Shuchi"}],
    en: {C:"SIGCSE_2020", p:"678-684"},
    isbn: "9781450367936",
    doi: "10.1145/3328778.3366896",
    web: "doi",
    drive: "1sJI_UBpMYXl9WhT0AVvK_3_SovE3jJpO",
    tags: ["Evaluación"]
  },
  'McCracken2001':{
    nombre: "A multi-national, multi-institutional study of assessment of programming skills of first-year CS students",
    año: 2001,
    autores: [{A:"McCracken",N:"Michael"},{A:"Almstrum",N:"Vicki"},{A:"Diaz",N:"Danny"},{A:"Guzdial",N:"Mark"},{A:"Hagan",N:"Dianne"},{A:"Kolikant",N:["Yifat","Ben-David"]},{A:"Laxer",N:"Cary"},{A:"Thomas",N:"Lynda"},{A:"Utting",N:"Ian"},{A:"Wilusz",N:"Tadeusz"}],
    en: {C:"ITiCSE_WGR_2001", p:"125-180"},
    isbn: "9781450373593",
    doi: "10.1145/572133.572137",
    web: "doi",
    tags: ["Evaluación"],
    url: "https://www.researchgate.net/publication/220613379_A_multi-national_multi-institutional_study_of_assessment_of_programming_skills_of_first-year_CS_students"
  },
  'Black01031998':{
    nombre: "Assessment and Classroom Learning",
    año: 1998,
    autores: [{A:"Black",N:"Paul"},{A:"Dylan Wiliam and",N:"Dylan Wiliam and"}],
    en: {T:"Assessment in Education: Principles, Policy & Practice", v:5, n:1, p:"7-74", editorial:"Routledge"},
    doi: "10.1080/0969595980050102",
    web: "doi",
    tags: ["Evaluación"]
  },
  'Lissitz2013':{
    nombre: "Informing the Practice of Teaching Using Formative and Interim Assessment",
    año: 2013,
    autores: [{A:"Lissitz",N:["Robert","W"]}],
    editorial: "Information Age Publishing",
    isbn:"978-1623961114",
    tags: ["Evaluación"]
  },
  'Programar2022':{
    nombre: "Aportando precisión a la noción de Pensamiento computacional - Diferencias entre Pensamiento Computacional, programación, robótica y Ciencias de la Computación",
    año: 2022,
    autores: "{Fundación Sadosky}",
    web: "https://www.studocu.com/es-ar/document/instituto-superior-de-investigacion-docencia-y-actualizacion-profesional/ciencias-de-la-computacion/actividad-integradora-aportando-precision-al-pensamiento-computacional/128044740"
  },
  'Popham1999':{
    nombre: "Why Standardized Test Scores Don't Measure Educational Quality",
    año: 1999,
    autores: [{A:"Popham",N:"W"}],
    en: {T:"Educational Leadership", v:56, p:"8-15"},
    web: "https://api.semanticscholar.org/CorpusID:140978534",
    tags: ["Evaluación"]
  },
  'MorenoOlivos2016':{
    nombre: "Las pruebas estandarizadas en la escuela contemporánea, ¿llave o cerrojo para la mejora de la educación?",
    año: 2016,
    autores: [{A:["Moreno","Olivos"],N:"Tiburcio"}],
    en: {T:"Temas de Educación", v:22, p:"83-96"},
    tags: ["Evaluación"]
  },
  'parker2021uses':{dup:'Parker2021'},
  'Parker2021':{
    nombre: "Uses, Revisions, and the Future of Validated Assessments in Computing Education: A Case Study of the FCS1 and SCS1",
    año: 2021,
    autores: [{A:"Parker",N:["Miranda","C"]},{A:"Guzdial",N:"Mark"},{A:"Tew",N:["Allison","Elliott"]}],
    en: {C:"ICER_2021", p:"60-68"},
    isbn: "9781450383264",
    doi: "10.1145/3446871.3469744",
    web: "doi",
    tags: ["Evaluación"],
    drive: "1ZTptR60IZuPFYiRDhbGthZbAbeE9BuA7"
  },
  'Grover2021':{
    nombre: "Toward A Framework for Formative Assessment of Conceptual Learning in K-12 Computer Science Classrooms",
    año: 2021,
    autores: [{A:"Grover",N:"Shuchi"}],
    en: {C:"SIGCSE_2021", p:"31-37"},
    doi: "10.1145/3408877.3432460",
    tags: ["Evaluación"]
  },
  'Pintrich2000':{
    nombre: "Assessing Metacognition and Self-Regulated Learning",
    año: 2000,
    autores: [{A:"Pintrich",N:"P"},{A:"Wolters",N:"C"},{A:"Baxter",N:"G"}],
    en:{T:"Issues in the Measurement of Metacognition", p:"43-97", editores:"Schraw, G. e Impara, J.", editorial:"Lincoln, Nebraska: Buros Institute of Mental Measurements"},
    tags: ["Evaluación"]
  },
  'Chatbot2':{
    nombre: "A tool for introducing computer science with automatic formative assessment",
    año: 2017,
    autores: [{A:"Benotti",N:"Luciana"},{A:"Martínez",N:["María","Cecilia"]},{A:"Schapachnik",N:"Fernando"}],
    en: {T:"IEEE Transactions on Learning Technologies", n:12, v:2, p:"179-192"},
    tags: ["Evaluación","Feedback Automático"],
    url: "https://ri.conicet.gov.ar/bitstream/handle/11336/65398/CONICET_Digital_Nro.0bf236cc-2e72-4e7e-b438-9047bb7c3215_D.pdf?sequence=5&isAllowed=y"
  },
  'NoviceProgEnv':{
    nombre: "Evaluating assessments of novice programming environments",
    año: 2005,
    autores: [{A:"Gross",N:"P"},{A:"Powers",N:"K"}],
    en: {C:"ICER_WkSp_2005", p:"99-110"},
    tags: ["Evaluación"]
  },
  'computingAttitudesSurvey':{
    nombre: "Toward a validated computing attitudes survey",
    año: 2012,
    autores: "Tew, A.E. et al.",
    en: "Pro. of the 9th ICER, 135-142.",
    tags: ["Evaluación"]
  },
  'Lockwood2018':{
    nombre: "Developing a Computational Thinking Test using Bebras problems",
    año: 2018,
    autores: [{A:"Lockwood",N:"James"},{A:"Mooney",N:"Aidan"}],
    en: {T:"TACKLE: the 1st Systems of Assessments for Computational Thinking Learning workshop at EC-TEL 2018", l:"Leeds, United Kingdom"},
    tags: ["PC","Evaluación"],
    drive: "1msi8Om4X2CiHvYnzCwsdnqR4wbI1VNgG"
  },
  'Dapozo2022': {dup:'dapozo_2022'},
  'dapozo_2022':{
    nombre: "Evaluación de habilidades de pensamiento computacional al inicio de una asignatura de programación en una carrera de informática",
    año: 2022,
    autores: [{A:"Dapozo", N:["Gladys","N"]}, {A:"Greiner", N:["Cristina", "L"]}, {A:"Petris", N:["Raquel", "H"]}, {A:"Irrazábal", N:"Emanuel"}, {A:"Company", N:["Ana", "María"]}, {A:"Espíndola", N:["María", "Cecilia"]}, {A:"Medina", N:"Yanina"}],
    en: {C:"TE&ET_2022", p:"137-146"},
    isbn: "978-950-698-522-6",
    tags: ["Evaluación","PC"],
    url: "https://sedici.unlp.edu.ar/bitstream/handle/10915/139937/documento_completo.pdf?sequence=1"
  },
  'GutierrezBenitez2022':{
    nombre: "Evaluación estandarizada de los aprendizajes: una revisión sistemática de la literatura",
    año: 2022,
    autores: [{A:"Benítez",N:"Jorge"},{A:"Gamboa",N:["Luis","Alan"]}],
    en: {T:"CPU-e, Revista de Investigación Educativa"},
    doi: "10.25009/cpue.v0i34.2800",
    tags: ["Evaluación","Review"]
  },
  'Denning2019':{
    nombre: "Computational Thinking",
    año: 2019,
    autores: [{A:"Denning",N:["Peter","J"]},{A:"Tedre",N:"Matti "}],
    editorial: "The MIT Press Essential Knowledge Series",
    isbn: "9780262536561",
    tags: ["PC"]
  },
  'Denning2021':{
    nombre: "Computational Thinking: A Disciplinary Perspective",
    año: 2021,
    autores: [{A:"Denning",N:["Peter","J"]},{A:"Tedre",N:"Matti "}],
    en: {C:"InfoEduc_20_1", p:"361-390"},
    doi: "10.15388/infedu.2021.21",
    tags: ["PC"]
  },
  'needCompThink':{
    nombre: "Do we really need computational thinking?",
    año: 2019,
    autores: [{A:"Nardelli",N:"E"}],
    en: {C:"ACMComm_62_2", p:"32-35"},
    tags: ["PC"],
    // REVISAR :
    drive: '1QT8-czRnCZrWFemJBJPLo0IaZeYvw9wj'
  },
  'Guzdial2019':{
    nombre: "Computational thinking should just be good thinking",
    año: 2019,
    autores: [{A:"Guzdial",N:"Mark"},{A:"Kay",N:"Alan"},{A:"Norris",N:"Cathie"},{A:"Soloway",N:"Elliot"}],
    en: {C:"ACMComm_62_11", p:"28-30"},
    issn: "0001-0782",
    doi: "10.1145/3363181",
    web: "doi",
    tags: ["PC"],
    url: "https://dl.acm.org/doi/pdf/10.1145/3363181"
  },
  'CompThinkMiddleSchool':{
    nombre: "The fairy performance assessment: measuring computational thinking in middle school",
    año: 2012,
    autores: [{A:"Werner",N:"L"},{A:"Denner",N:"J"},{A:"Campe",N:"S"},{A:"Kawamoto",N:["D","C"]}],
    en: {C:"SIGCSE_2012", p:"215-220"},
    tags: ["PC","Middle School"]
  },
  'WhyCompThink':{
    nombre: "Why computational thinking should be integrated into the curriculum",
    año: 2010,
    autores: [{A:"Qualls",N:["J","A"]},{A:"Sherrell",N:["L","B"]}],
    en: {C:"CSinCollege_25_5", p:"66-71"},
    tags: ["PC"]
  },
  'CompThink4Youth':{
    nombre: "Computational thinking for youth in practice",
    año: 2013,
    autores: [{A:"Lee",N:"I"},{A:"Martin",N:"F"},{A:"Denner",N:"J"},{A:"Coulter",N:"B"},{A:"Allan",N:"W"},{A:"Erickson",N:"J"},{A:["Malyn","Smith"],N:"J"},{A:"Werner",N:"L"}],
    en: {T:"ACM Inroads", p:"32-37"},
    tags: ["PC"]
  },
  'Lightbot':{
    nombre: "Computational thinking in educational activities: an evaluation of the educational game light-bot",
    año: 2013,
    autores: [{A:"Gouws",N:["Lindsey","A"]},{A:"Bradshaw",N:"Karen"},{A:"Wentworth",N:"Peter"}],
    en: {C:"ITiCSE_CONF_2013", p:"10-15"},
    tags: ["PC"],
    url: 'https://dl.acm.org/doi/pdf/10.1145/2462476.2466518',
    // REVISAR :
    resumen: '1VMoP2QXKwOd0nJLLUfxc_RVaymIkWhq72K1RH8xP92Q',
    citas: [
      {id:'CompThinkNThinkComp', n:8, desc:['El pensamiento computacional incluye las herramientas mentales que nos permiten hacer el mejor uso posible de las herramientas metales','La abstracción es la base del pensamiento computacional']},
      {id:'CompThinkWnW', n:9, desc:'El pensamiento computacional demostró ser útil en varias ramas (ingeniería, medicina, leyes y periodismo)'},
      {id:'CompThinkMM', n:4, desc:['Destaca la habilidad de ver soluciones como procesos', 'Muchos ejercicios se resuelven procesando datos de entrada y generando datos de salida']},
      {id:'CompThink4Everyone', n:2, desc:['La abstracción es la base del pensamiento computacional','Los modelos y las simulaciones refuerzan el entendimiento de la abstracción','La organización lógica y el análisis de datos así como la generalización y transferencia de problemas son esenciales para el pensamiento computacional']},
      {id:'BloomTax', n:1, desc:'Taxonomía de Bloom'},
      {id:'CSTax', n:3, desc:'Taxonomía Revisada de Bloom'}
    ]
  },
  'Montuori2024':{
    nombre: "The cognitive effects of computational thinking: A systematic review and meta-analytic study",
    año: 2024,
    autores: [{A:"Montuori",N:"Chiara"},{A:"Gambarota",N:"Filippo"},{A:"Altoé",N:"Gianmarco"},{A:"Arfé",N:"Barbara"}],
    en: {C:"Comp&Educ_210", p:"104961"},
    issn: "0360-1315",
    doi: "10.1016/j.compedu.2023.104961",
    web: "https://www.sciencedirect.com/science/article/pii/S0360131523002385",
    tags: ["PC"]
  },
  'CompThink4Everyone':{
    nombre: "Computational thinking: A digital age skill for everyone",
    año: 2011,
    autores: [{A:"Barr",N:"D"},{A:"Harrison",N:"J"},{A:"Conery",N:"L"}],
    en: {T:"Learning & Leading with Technology", p:"20-22"},
    tags: ["PC"]
  },
  'CompThinkMM':{
    nombre: "Computational thinking: what it might mean and what we might do about it",
    año: 2011,
    autores: [{A:"Hu",N:"C"}],
    en: {C:"ITiCSE_CONF_2011", p:"223-227"},
    tags: ["PC"]
  },
  'CompThinkNThinkComp':{
    nombre: "Computational thinking and thinking about computing",
    año: 2008,
    autores: [{A:"Wing",N:["Jeannette","M"]}],
    en: {T:"Philosophical Transactions of the Royal Society A: Mathematical, Physical and Engineering Sciences", v:366, n:1881, p:"3717-3725"},
    doi: '10.1098/rsta.2008.0118',
    tags: ["PC"]
  },
  'Castro2024':{
    nombre: "La enseñanza del pensamiento computacional y sus efectos sobre las funciones ejecutivas de los niños",
    año: 2024,
    autores: [{A:"Castro",N:["Carolina","Robledo"]},{A:["Rodríguez","Rodríguez"],N:["Luz","Helena"]},{A:"Castillo",N:["Luis","F"]}],
    en: {T:"Revista EIA", v:21, n:42, p:"1-21"},
    doi: "10.24050/reia.v21i42.1740",
    tags: ["PC"]
  },
  'marinmarin_2024':{
    nombre: "Computational thinking and programming with Arduino in education: A systematic review for secondary education",
    año: 2024,
    autores: [{A:"Marín-Marín",N:"José-Antonio"},{A:"García-Tudela",N:["Pedro","Antonio"]},{A:"Duo-Terrón",N:"Pablo"}],
    en: {T:"Heliyon", f:{a:2024,m:4}, v:10, n:8, p:"e29177"},
    issn: "24058440",
    doi: "10.1016/j.heliyon.2024.e29177",
    web: "https://linkinghub.elsevier.com/retrieve/pii/S2405844024052083",
    tags: ["PC"]
  },
  'Wang2024':{
    nombre: "The effects of metacognitive scaffolding of project-based learning environments on students' metacognitive ability and computational thinking",
    año: 2024,
    autores: [{A:"Wang",N:"Cui-Yu"},{A:"Gao",N:"Bao-Lian"},{A:"Chen",N:"Shu-Jie"}],
    en:{C:"EducInfTechnol_29_5", p:"5485-5508"},
    doi: "10.1007/s10639-023-12022-x",
    web: "doi",
    tags: ["PC"]
  },
  'tools4CompThink':{
    nombre: "Complementary Tools for Computational Thinking Assessment",
    año: 2017,
    autores: [{A:["Román","González"],N:"Marcos"},{A:["Pérez","González"],N:["Juan","Carlos"]},{A:"Robles",N:"Gregorio"}],
    en: {T:"Proceedings of International Conference on Computational Thinking Education (CTE 2017)", p:"154-159"},
    tags: ["PC","Evaluación"]
  },
  'Kong2019':{
    nombre: "Computational thinking education",
    año: 2019,
    autores: [{A:"Kong",N:["S","C"]},{A:"Abelson",N:"H"}],
    editorial: "Springer Nature",
    tags: ["PC"]
  },
  'ISTE2011':{
    nombre: "Operational Definition of Computational Thinking for K-12 Education",
    año: 2011,
    autores: "{CSTA AND ISTE}",
    web: "https://cdn.iste.org/www-root/Computational_Thinking_Operational_Definition_ISTE.pdf",
    tags: ["PC","K12"]
  },
  'Psycharis2017': {dup:'DidacticScenario'},
  'DidacticScenario':{
    nombre: "A Didactic Scenario for Implementation of Computational Thinking Using Inquiry Game Learning",
    año: 2017,
    autores: [{A:"Psycharis",N:"Sarantos"},{A:"Kotzampasaki",N:"Evangelia"}],
    en: {T:"Proceedings of the 2017 International Conference on Education and E-Learning", f:{a:2017,m:11}, l:"New York, NY, USA", p:"26-29", c:"ACM"},
    isbn: "9781450353779",
    doi: "10.1145/3160908.3160918",
    web: "https://dl.acm.org/doi/10.1145/3160908.3160918",
    tags: ["Indagación","PC"]
  },
  'Bers2014': {dup:'CTnTinkering'},
  'CTnTinkering':{
    nombre: "Computational thinking and tinkering: Exploration of an early childhood robotics curriculum",
    año: 2014,
    autores: [{A:"Bers",N:["Marina","Umaschi"]},{A:"Flannery",N:"Louise"},{A:"Kazakoff",N:["Elizabeth","R"]},{A:"Sullivan",N:"Amanda"}],
    en: {C:"Comp&Educ_72", p:"145-157"},
    issn: "03601315",
    doi: "10.1016/j.compedu.2013.10.020",
    web: "dx.doi",
    tags: ["Robótica","PC"]
  },
  'RomanGonzalez2015': {dup:'CTTest'},
  'CTTest':{
    nombre: "Computational Thinking Test: Design Guidelines and Content Validation",
    año: 2015,
    autores: [{A:["Román","González"],N:"Marcos"}],
    en: {T:"Proceedings of the 7th Annual International Conference on Education and New Learning Technologies (EDULEARN 2015)", editorial:"IATED, Barcelona, Spain", p:"2436-2444"},
    isbn: "978-84-606-8243-1",
    issn: "2340-1117",
    doi: '10.13140/RG.2.1.4203.4329',
    tags: ["PC","Evaluación"]
  },
  'criterionCTTest':{
    nombre: "Which cognitive abilities underlie computational thinking? Criterion validity of the Computational Thinking Test",
    año: 2017,
    autores: [{A:["Román","González"],N:"Marcos"},{A:["Pérez","González"],N:["Juan","Carlos"]},{A:["Jiménez","Fernández"],N:"Carmen"}],
    en: {C:"CompHumanBehave_72", p:"678-691"},
    doi: '10.1016/j.chb.2016.08.047',
    tags: ["PC","Evaluación"]
  },
  'CompThinkPrimaria&Secundaria':{
    nombre: "Codigoalfabetización y Pensamiento Computacional en Educación Primaria y Secundaria: Validación de un Instrumento y Evaluación de Programas",
    año: 2016,
    autores: [{A:["Román","González"],N:"Marcos"}],
    editorial: "Ph.D. Dissertation. Universidad Nacional de Educación a Distancia, Madrid, Spain",
    tags: ["PC","Evaluación","Primaria","Secundaria"]
  },
  'UnpluggedNVisual':{
    nombre: "Creating the Computer Player: An Engaging and Collaborative Approach to Introduce Computational Thinking by Combining 'Unplugged' Activities with Visual Programming",
    año: 2017,
    autores: [{A:"Gardeli",N:"Anna"},{A:"Vosinakis",N:"Spyros"}],
    en: {T:"Italian Journal of Educational Technology", n:1},
    doi: '10.17471/2499-4324/910',
    tags: ["PC","Unplugged"]
  },
  'UnpluggedProgramming':{
    nombre: "Teaching Computational Thinking to Primary School Students via Unplugged Programming Lessons",
    año: 2017,
    autores: [{A:"Faber",N:"Hylke"},{A:"Wierdsma",N:"Menno"},{A:"Doornbos",N:"Richard"},{A:["van","der","Ven"],N:["Jan","Salvador"]},{A:["de","Vette"],N:"Kevin"}],
    en: {T:"Journal of the European Teacher Education Network", n:12},
    tags: ["PC","Unplugged"]
  },
  'UnpluggedStorytelling':{
    nombre: "Introducing teachers to computational thinking using unplugged storytelling",
    año: 2014,
    autores: [{A:"Curzon",N:"Paul"},{A:"McOwan",N:["Peter","W"]},{A:"Plant",N:"Nicola"},{A:"Meagher",N:["Laura","R"]}],
    en: {C:"WiPSCE_2014", p:"89-92"},
    tags: ["PC","Unplugged"]
  },
  'CompThinkBr':{
    nombre: "Organização de Informações via Pensamento Computacional: Relato de Atividade Aplicada no Ensino Fundamental",
    año: 2014,
    autores: [{A:"Campos",N:"Gleider"},{A:"Cavalheiro",N:"Simone"},{A:"Foss",N:"Luciana"},{A:"Pernas",N:"Ana"},{A:"Piana",N:"Clause"},{A:"Aguiar",N:"Marilton"},{A:["Du","Bois"],N:"André"},{A:"Reiser",N:"Renata"}],
    en: "20o. Workshop de Informática na Escola (WIE 2014)",
    tags: ["PC"]
  },
  'BrennanResnick2012': {dup:'newFrameworks4CompThink'},
  'newFrameworks4CompThink':{
    nombre: "New frameworks for studying and assessing the development of computational thinking",
    año: 2012,
    autores: [{A:"Brennan",N:"Karen"},{A:"Resnick",N:"Mitchel"}],
    en: {T:"Proceedings of the 2012 annual meeting of the American Educational Research Association", l:"Vancouver, Canada", p:"1-25"},
    tags: ["PC","Evaluación"],
    url: 'http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf'
  },
  'CompThinkInCompulsoryEd':{
    nombre: "Developing Computational Thinking in Compulsory Education - Implications for policy and practice",
    año: 2016,
    autores: [{A:"Bocconi",N:"Stefania"},{A:"Chioccariello",N:"Augusto"},{A:"Dettori",N:"Giuliana"},{A:"Ferrari",N:"Anusca"},{A:"Engelhardt",N:"Katja"},{A:"Kampylis",N:"Panagiotis"},{A:"Punie",N:"Yves"}],
    en: "Publications Office of the European Union",
    doi: '10.2791/792158',
    tags: ["PC"]
  },
  'PhysicalManipulatives4ComputThink':{
    nombre: "Evaluating the Effect of Using Physical Manipulatives to Foster Computational Thinking in Elementary School",
    año: 2017,
    autores: [{A:"Aggarwal",N:"Ashish"},{A:["Gardner","McCune"],N:"Christina"},{A:"Touretzky",N:["David","S"]}],
    en: {T:"ACM Press", p:"9-14"},
    doi: '10.1145/3017680.3017791',
    tags: ["PC","Primaria"]
  },
  'MicroMundos':{
    nombre: "Microworlds, computational thinking, and 21st century learning",
    año: 2012,
    autores: [{A:"Einhorn",N:"Susan"}],
    en: {T:"LCSI White Paper", p:"1-10"},
    tags: ["PC"]
  },
  'CompThinkElemNSec':{
    nombre: "Computational Thinking in Elementary and Secondary Teacher Educ.",
    año: 2014,
    autores: [{A:"Yadav", N:"A"},{A:"Mayfield", N:"C"},{A:"Zhou", N:"N"},{A:"Hambrusch", N:"S"},{A:"Korb", N:["J","T"]}],
    en: {T:"ACM Trans. Computing Educ", n:14, v:1, p:"1-16"},
    tags: ["PC","Primaria","Secundaria"]
  },
  'CompThinkPrim':{
    nombre: "Modeling the learning progressions of computational thinking of primary grade students",
    año: 2013,
    autores: [{A:"Seiter",N:"L"},{A:"Foreman",N:"B"}],
    en: {C:"ICER_CONF_2013", p:59},
    tags: ["PC"]
  },
  'framework4CompThink':{
    nombre: "A Framework for Computational Thinking Based on a Systematic Research Review",
    año: 2016,
    autores: [{A:"Kalelioglu",N:"Filiz"},{A:"Gülbahar",N:"Yasemin"},{A:"Kukul",N:"Volkan"}],
    en: {T:"Baltic Journal of Modern Computing", v:4, n:3, p:583},
    tags: ["PC"]
  },
  'CompThinkWnW':{
    nombre: "Research Notebook: Computational Thinking - What and Why?",
    año: 2011,
    autores: [{A:"Wing",N:["Jeannette","M"]}],
    en:{T:"The link Magazine",v:6,p:"20-23"},
    tags: ["PC"],
    url:'http://www.cs.cmu.edu/~CompThink/resources/TheLinkWing.pdf',
    // REVISAR :
    resumen:'10eeWBP5oRyINMQLnTwBWVd2CX3XCP9mlcrMKQ14VjFU',
    citas: [
      {id:'CompThink', desc:'Justificación de que cualquiera puede beneficiarse del Pensamiento Computacional'},
      {id:'dMistCompThink', desc:'Justificación de que cualquiera puede beneficiarse del Pensamiento Computacional'}
    ]
  },
  'dMistCompThink':{
    nombre: "Demystifying Computational Thinking for Non-Computer Scientists",
    año: 2010,
    autores: [{A:"Cuny",N:"Jan"},{A:"Snyder",N:"Larry"},{A:"Wing",N:["Jeannette","M"]}],
    en: "work in progress",
    tags: ["PC"]
  },
  'Wing2006':{dup:'CompThink'},
  'CompThink':{
    nombre: "Computational Thinking",
    año: 2006,
    autores: [{A:"Wing",N:["Jeannette","M"]}],
    en: {C:"ACMComm_49_3", p:"33-35"},
    isbn: "9780203494455",
    issn: "0001-0782",
    doi: '10.1145/1118178.1118215',
    web: "https://dl.acm.org/doi/10.1145/1118178.1118215",
    tags: ["PC"],
    url:'http://www.cs.cmu.edu/afs/cs/usr/wing/www/publications/Wing06.pdf',
    // REVISAR :
    resumen:'19kBugqvjeRO04h7dvLpX0zv6NbcRi_cxdEOnQszDhsE'
  },
  'CompThinkUnplugged':{
    nombre: "Development of computational thinking skills through unplugged activities in primary school",
    año: 2017,
    autores: [{A:"Brackmann",N:["Christian","P"]},{A:["Román","González"],N:"Marcos"},{A:"Robles",N:"Gregorio"},{A:["Moreno","León"],N:"Jesús"},{A:"Casali",N:"Ana"},{A:"Barone",N:"Dante"}],
    en: {C:"WiPSCE_2017", p:"65-72"},
    doi: '10.1145/3137065.3137069',
    tags: ["PC","Unplugged","Primaria"],
    url: 'https://dl.acm.org/doi/pdf/10.1145/3137065.3137069',
    // REVISAR :
    resumen: '1HYTdDWy79Jnkdoy85vBAUP03aUYEw9ekL6LZ_kQ225I',
    citas: [
      {id:'CompThinkInCompulsoryEd', n:6, desc:'Enseñar PC para habilitar a les estudiantes a pensar de otra forma, expresarse y resolver problemas del mundo real'},
      {id:'framework4CompThink', n:18, desc:['Para enseñar PC se están usando cada vez más actividades desenchufadas como juegos lógicos, cartas, etc.','review que estudia 125 papers sobre PC']},
      {id:'CompThink', n:36, desc:'Teoría de que el PC es una habilidad principalmente de resolución de problemas y, por lo tanto, puede enseñarse no sólo programando computadoras'},
      {id:'CompThinkNThinkComp', n:37, desc:'Teoría de que el PC es una habilidad principalmente de resolución de problemas y, por lo tanto, puede enseñarse no sólo programando computadoras'},
      {id:'CSUOffLine', n:5, desc:'Primeras propuestas de actividades desenchufadas'},
      {id:'teachersPerspective', n:30, desc:'Survey sobre cómo enseñar computación que indica que el 13% de 357 docentes usa actividades desenchufadas'},
      {id:'reviewCompThinkK12', n:22, desc:'Investigación respecto al efecto de la programación sobre el desarrollo del PC'},
      {id:'UnpluggedOnCSView', n:31, desc:'Cuestionarios y entrevistas para examinar el efecto de las actividades desenchufadas en la visión sobre las CC'},
      {id:'CSUnpluggedInHighSchool', n:15, desc:'Usa actividades desenchufadas para incitar a estudiantes a estudiar CC'},
      {id:'CSinElementary', n:20, desc:'Experimento exitoso para promover el interés de las CC a través de actividades desenchufadas'},
      {id:'UnpluggedProgramming ', n:14, desc:'Experimento exitoso para promover el interés de las CC a través de actividades desenchufadas y concluye que las actividades desenchufadas son una buena alternativa a las actividades on-line'},
      {id:'UnpluggedStorytelling', n:12, desc:'Actividades desenchufadas para entrenar docentes'},
      {id:'CompThinkBr', n:9, desc:'Pretest y posttest para medir el desarrollo del PC con actividades desenchufadas pero los resultados fueron no concluyentes'},
      {id:'tools4CompThink', n:26, desc:['Computational Thinking Test (CT Test) para medir habilidades de Pensamiento Computacional','Validación del CT Test en cuanto a convergencia']},
      {id:'CTTest', n:27, desc:['Computational Thinking Test (CT Test) para medir habilidades de Pensamiento Computacional','Validación del CT Test en cuanto a contenido']},
      {id:'criterionCTTest', n:29, desc:['Computational Thinking Test (CT Test) para medir habilidades de Pensamiento Computacional','Validación del CT Test en cuanto a criterio']},
      {id:'HelloRuby', n:21, desc:'Hello Ruby: libro de actividades desenchufadas'},
      {id:'codeMaster', n:13, desc:'Code Master: juego de mesa'},
      {id:'CompThinkPrimaria&Secundaria', n:28, desc:'CT Test con resultados positivos después de 12 semanas usando Code.org'},
      {id:'newFrameworks4CompThink', n:8, desc:'El CT Test tiene algunas limitaciones y es muy reduccionista, cubriendo sólo algunos aspectos del PC'},
      {id:'UnpluggedNVisual', n:16, desc:'Investigación que combina ambos enfoques permitiendo una transición más suave de actividades desenchufadas a on-line'},
      {id:'codingCardGame', n:19, desc:'Investigación que combina ambos enfoques permitiendo una transición más suave de actividades desenchufadas a on-line'},
      {id:'PhysicalManipulatives4ComputThink', n:2, desc:'Investigación que combina ambos enfoques permitiendo una transición más suave de actividades desenchufadas a on-line'}
    ]
  },
  'Zhou2023':{
    nombre: "Application of metacognitive planning scaffolding for the cultivation of computational thinking",
    año: 2023,
    autores: [{A:"Zhou",N:"Ying"},{A:"Chai",N:["Ching","Sing"]},{A:"Li",N:"Xiuting"},{A:"Ma",N:"Chao"},{A:"Li",N:"Baoping"},{A:"Yu",N:"Ding"},{A:"Liang",N:["Jyh","Chong"]}],
    en: {C:"EducCompRes_61_6", p:"1123-1142"},
    doi: "10.1177/07356331231160294",
    tags: ["PC"]
  },
  'Lye2014': {dup:'reviewCompThinkK12'},
  'reviewCompThinkK12':{
    nombre: "Review on teaching and learning of computational thinking through programming: What is next for K-12?",
    año: 2014,
    autores: [{A:"Lye",N:["Sze","Yee"]},{A:"Koh",N:["Joyce","Hwee","Ling"]}],
    en: {C:"CompHumanBehave_41", p:"51-61"},
    doi: '10.1016/j.chb.2014.09.012',
    url: "https://sci-hub.box/storage/2024/2774/7996a586e0e97a7319d7bc580e037b28/lye2014.pdf",
    web: "doi",
    tags: ["PC","Review"]
  },
  'diezPreguntas':{
    nombre: "Diez preguntas frecuentes (y urgentes) sobre pensamiento computacional",
    año: 2020,
    autores: [{A:"Bonello",N:["María","Belén"]},{A:"Schapachnik",N:"Fernando"}],
    en: {C:"VirtEducCien_20_11", p:"156-167"},
    issn: "1853-6530",
    tags: ["PC"],
    // REVISAR :
    drive: '1Hr4RCBLxoxW4yrLSyQJyo8kZLo28yOOZ',
    // REVISAR :
    resumen: '1cqqUL3-qiXjutJsKwsJyZ6tDnR-a1wH75WVgpNaQt_E',
    web: "https://revistas.unc.edu.ar/index.php/vesc/workflow/index/27453/5",
    citas: [
      {id:'CompThink', desc:'Definición original de Pensamiento Computacional'},
      {id:'programTransfer', desc:'Evidencia de transferencia a otras áreas'},
      {id:'needCompThink', desc:'Pensamiento Computacional independiente de Computación'},
      {id:'robtosInSchool', desc:'Estudio exitoso de robótica educativa'},
      {id:'UNCDuino1', desc:'Estudio exitoso de robótica educativa'}
    ]
  },
  'diezPreguntasIA':{
    nombre: "Diez preguntas frecuentes y urgentes sobre Inteligencia Artificial",
    año: 2024,
    autores: [{A:"Gómez",N:["Marcos","J"]},{A:["Martínez","López"],N:["Pabllo","E"]},{A:"Dabbah",N:"Julián"},{A:"Borchardt",N:"Mara"}],
    editorial: "Fundación Sadosky",
    web: "https://program.ar/wp-content/uploads/2024/08/Diez-preguntas-frecuentes-y-urgentes-sobre-Inteligencia-Artificial.pdf",
    tags: ["IA"]
  },
  'LogoSkills':{
    nombre: "LOGO and the Development of Thinking Skills",
    año: 1985,
    autores: [{A:"Pea",N:["Roy","D"]},{A:"Kurtland",N:["D","M"]}],
    tags: ["Logo"],
    url:'https://eclass.uoa.gr/modules/document/file.php/PPP233/%CE%AC%CF%81%CE%B8%CF%81%CE%B1%20%CE%B2%CE%B9%CE%B2%CE%BB%CE%B9%CE%BF%CE%B3%CF%81%CE%B1%CF%86%CE%AF%CE%B1%CF%82/Pea%20et%20al%201985.pdf'
  },
  'EstudiosLogo':{
    nombre: "Estudio sobre Logo: Efectos y Eficacia",
    año: 1992,
    autores: [{A:"Clements",N:["Douglas","H"]},{A:"Meredith",N:["Julie","S"]}],
    en: "State University of New York at Buffalo. Logo Foundation.",
    tags: ["Logo"],
    url:'https://neoparaiso.com/logo/estudio-logo.html',
    // REVISAR :
    resumen:'1CB0lf453_bzpTrvJRWlCRNH1yAV9cG8o2_okhInJagM',
    citas: [
      {id: 'StructureInsight', n:19, desc: "Niveles del pensamiento"},
      {id: 'Mindstorms', n:3, desc: "Concepción de Papert sobre Logo"}
    ]
  },
  'NAPs':{
    nombre: "Núcleos de Aprendizajes Prioritarios para Educación Digital, Programación y Robótica",
    año: 2018,
    autores: "{Consejo Federal de Educación}",
    en: "Anexo I de la Resolución CFE Nro. 343/18",
    web: "http://www.bnm.me.gov.ar/giga1/normas/RCFE_343-18.pdf"
  },
  'cfe_263_15':{
    nombre: "Resolución CFE Nro. 263/15",
    año: 2015,
    autores: "{Consejo Federal de Educación}",
    web: "http://www.bnm.me.gov.ar/giga1/normas/RCFE_263-15.pdf"
  },
  'cfe_343_18':{
    nombre: "Resolución CFE Nro. 343/18",
    año: 2018,
    autores: "{Consejo Federal de Educación}",
    web: "http://www.bnm.me.gov.ar/giga1/normas/RCFE_343-18.pdf"
  },
  'blocklino':{
    nombre: "Blocklino: A graphical language for Arduino",
    año: 2017,
    autores: [{A:"Domokos",N:"Péter"},{A:"Széll",N:"Máté"},{A:"Takács",N:["Viktor","László"]}],
    en: {T:"2017 8th IEEE International Conference on Cognitive Infocommunications"},
    doi: "10.1109/CogInfoCom.2017.8268214",
    tags: ["Arduino","Bloques"]
  },
  'ArViz':{
    nombre: "Arduino Visual Programming",
    año: 2019,
    autores: [{A:"Chochiang",N:"Kitsiri"},{A:"Chaowanawatee",N:"Kullawat"},{A:"Silanon",N:"Kittasil"},{A:"Kliangsuwan",N:"Thitinan"}],
    en: {T:"2019 23rd International Computer Science and Engineering Conference (ICSEC)",p:"82-86"},
    doi: "10.1109/ICSEC47112.2019.8974710",
    tags: ["Arduino","Bloques"]
  },
  'Ardestan':{
    nombre: "Ardestan: A Visual Programming Language for Arduino",
    año: 2019,
    autores: [{A:"Nishino",N:"Hiroki"}],
    en: {T:"Adjunct Proceedings of the 32nd Annual ACM Symposium on User Interface Software and Technology",p:"93-95"},
    isbn: "9781450368179",
    doi: "10.1145/3332167.3357126",
    url: "https://doi.org/10.1145/3332167.3357126",
    tags: ["Arduino","Bloques"]
  },
  'Arduviz':{
    nombre: "Arduviz, A Visual Programming IDE for Arduino",
    año: 2017,
    autores: [{A:"Pratomo",N:["Adin","Baskoro"]},{A:"Perdana",N:["Riza","Satria"]}],
    en: {T:"2017 International Conference on Data and Software Engineering (ICoDSE)",p:"1-6"},
    tags: ["Arduino","Bloques"]
  },
  'BEESM':{
    nombre: "BEESM, a block-based educational programming tool for end users",
    año: 2018,
    autores: [{A:"Seraj",N:"Mazyar"},{A:"Autexier",N:"Serge"},{A:"Janssen",N:"Jan"}],
    en: {T:"Proceedings of the 10th Nordic Conference on Human-Computer Interaction",p:"886-891"},
    isbn: "9781450364379",
    doi: "10.1145/3240167.3240239",
    url: "https://doi.org/10.1145/3240167.3240239",
    tags: ["Arduino","Bloques"]
  },
  'RoboBlockly':{
    nombre: "A Block-Based Arduino Programming Platform for Developing Computational Thinking Skills for K-12 Students",
    año: 2021,
    autores: [{A:"Qian",N:"Binsen"},{A:"Cheng",N:["Harry","H"]}],
    en: {T:"17th IEEE/ASME International Conference on Mechatronic and Embedded Systems and Applications (MESA)"},
    doi: "10.1115/DETC2021-68148",
    url: "https://doi.org/10.1115/DETC2021-68148",
    tags: ["Arduino","Bloques"]
  },
  'CommonCoding':{
    nombre: "Designing Physics Hands-On Experiment for Distance Learning Using Arduino and Block-Based Programing Language",
    año: 2022,
    autores: [{A:"Pratidhina",N:"Elisabeth"},{A:"Rosana",N:"Dadan"},{A:"Kuswanto",N:"Heru"}],
    en: {T:"TEM Journal",v:11,n:1,p:"374-378"},
    issn: "2217-8309",
    doi: "10.18421/TEM111-47",
    url: "https://www.temjournal.com/content/111/TEMJournalFebruary2022_374_378.pdf",
    tags: ["Arduino","Bloques"]
  },
  'arguibot':{
    nombre: "ArguiBot IDE: Un entorno de desarrollo basado en la programación en bloque para la enseñanza de la robótica usando la plataforma Arduino",
    año: 2023,
    autores: [{A:"Streri",N:"Nicolás"},{A:"Daniele",N:"Marcela"},{A:"Uva",N:"Marcelo"}],
    en: "Jornadas Argentinas de Didáctica de las Ciencias de la Computación 2023",
    tags: ["Arduino","Bloques"]
  },
  'RuizMartin2023':{
    nombre: "¿Cómo aprendemos? Una aproximación científica al aprendizaje y la enseñanza",
    año: 2023,
    autores: [{A:["Ruiz","Martín"],N:"Héctor"}],
    editorial: "Editorial Grao"
  },
  'Camilloni2007':{
    nombre: "El saber didáctico",
    año: 2007,
    autores: [{A:"de Camilloni", N:["Alicia","R","W"]},{A:"Cols",N:["Estela","Beatriz"]},{A:"Basabe",N:"Laura"},{A:"Feeney",N:"Silvina"}],
    editorial: "Paidós"
  },
  'Litwin2005':{
    nombre: "Tecnologías educativas en tiempos de Internet",
    año: 2005,
    autores: [{A:"Litwin", N:"Edith"}],
    editorial: "Amorrortu",
    isbn: "950-518-833-1"
  },
  'Sullivan2016':{
    nombre: "Robotic Construction Kits as Computational Manipulatives for Learning in the STEM Disciplines",
    año: 2016,
    autores: [{A:"Sullivan",N:["Florence","R"]},{A:"Heffernan",N:"John"}],
    en: {T:"Journal of Research on Technology in Education", v:48, n:2, p:"105-128", editorial:"Routledge"},
    doi: "10.1080/15391523.2016.1146563",
    web: "doi"
  },
  'Hestenes1992':{
    nombre: "Force concept inventory",
    año: 1992,
    autores: [{A:"Hestenes",N:"David"},{A:"Wells",N:"Malcolm"},{A:"Swackhamer",N:"Gregg"}],
    en: {T:"The Physics Teacher", v:30, n:3, p:"141-158"},
    issn: "0031-921X",
    doi: "10.1119/1.2343497",
    web: "doi"
  },
  'Lee2018':{
    nombre: "AI Superpowers: China, Silicon Valley, and the New World Order",
    año: 2018,
    autores: {A:"Lee",N:"Kai-Fu"},
    editorial: "Houghton Mifflin Harcourt",
    isbn: "9781328606099"
  },
  'Pedro2015':{
    nombre: "Tecnología para la mejora de la educación: experiencias de éxito y expectativas de futuro",
    año: 2015,
    autores: {A:"Pedró",N:"Francesc"},
    editorial: "Santillana",
    url: "https://www.educacionyfp.gob.es/dctm/cee/el-consejo/documentos/docbasico2015semeducsantillana.pdf?documentId=0901e72b81cae7ab"
  },
  'adell_2007':{
    nombre: "Software libre en educación",
    año: 2007,
    autores: [{A:"Adell",N:"Jordi"},{A:"Bernabé",N:"Yolanda"}],
    editorial: 'Madrid: McGraw-Hill',
    isbn: '978-84-481-5613-8'
  },
  'basel_2021':{
    nombre: "Uso de domótica como herramienta para la enseñanza de programación",
    año: 2021,
    autores: [{A:"Basel",N:"Valentín"}],
    en: {T:"Actas Jornadas Argentinas de Didáctica de las Ciencias de la Computación 2021", p:"116-125"},
    web: "https://jadicc2021.program.ar/wp-content/uploads/2022/03/actas-jadicc-2021.pdf"
  },
  'Falloon2024': {dup:'falloon_2024'},
  'falloon_2024':{
    nombre: "Advancing young students' computational thinking: An investigation of structured curriculum in early years primary schooling",
    año: 2024,
    autores: [{A:"Falloon",N:"Garry"}],
    en: {C:"Comp&Educ_216",p:"105045"},
    issn: "03601315",
    doi: "10.1016/j.compedu.2024.105045",
    web: "doi"
  },
  'Scherer2020':{dup:'scherer_2020'},
  'scherer_2020':{
    nombre: "A meta-analysis of teaching and learning computer programming: Effective instructional approaches and conditions",
    año: 2020,
    autores: [{A:"Scherer",N:"Ronny"},{A:"Siddiq",N:"Fazilat"},{A:["Sánchez","Viveros"],N:"Bárbara"}],
    en: {C:"CompHumanBehave_109",p:"106349"},
    issn: "0747-5632",
    doi: "10.1016/j.chb.2020.106349",
    web: "https://www.sciencedirect.com/science/article/pii/S0747563220301023"
  },
  'ComputingDiscipline':{
    nombre: "Computing as a discipline",
    año: 1989,
    autores: [{A:"Comer",N:["D.","E"]},{A:"Gries",N:"David"},{A:"Mulder",N:["Michael","C"]},{A:"Tucker",N:"Allen"},{A:"Turner",N:["A.","Joe"]},{A:"Young",N:["Paul","R"]},{A:"Denning",N:["Peter","J"]}],
    en: {C:"ACMComm_32_1", v:32, n:1, p:"9-23"},
    issn: "0001-0782",
    doi: "10.1145/63238.63239",
    web: "doi"
  },
  'Jacovkis2020':{
    nombre: "Evolución de la computación en FIUBA",
    año: 2020,
    autores: [{A:"Jacovkis",N:["Pablo","Miguel"]},{A:"Wachenchauzer",N:"R"}],
    en: {T:"II Simposio Argentino de Historia, Tecnologías e Informática (SAHTI 2020) y VI Simposio de Historia de la Informática en América Latina y Caribe (SHIALC 2020) - JAIIO 49", p:"197-210", editorial:"Sociedad Argentina de Informática e Investigación Operativa"},
    issn: "2683-8974",
    web: "https://sedici.unlp.edu.ar/handle/10915/116973 https://49jaiio.sadio.org.ar/pdfs/sahti/SAHTI-SHIALC-19.pdf"
  },
  'notaCompuExactas':{
    nombre: "Computación: una carrera con historia",
    año: 2023,
    autores: [{A:"Uman",N:"Ignacio"}],
    web: "https://exactas.uba.ar/computacion-una-carrera-con-historia/"
  },
  'Huang2024':{
    nombre: "Promoting elementary school students' programming learning: Effects of metacognitive vs. cognitive scaffolding",
    año: 2024,
    autores: [{A:"Huang",N:["Yi","Pin"]},{A:"Kim",N:"Hoisoo"},{A:"Pan",N:"Yingying"},{A:"Zheng",N:["Xiao","Li"]},{A:"Tu",N:["Yun","Fang"]}],
    en: {C:"ResTechEduc",p:"1-16"},
    doi: "10.1080/15391523.2024.2338086",
    web: "doi"
  },
  'Li2023':{
    nombre: "Effects of the interaction between metacognition teaching and students' learning achievement on students' computational thinking, critical thinking, and metacognition in collaborative programming learning",
    año: 2023,
    autores: [{A:"Li",N:"Wei"},{A:"Liu",N:["Cheng","Ye"]},{A:"Tseng",N:["Judy","C","R"]}],
    en: {C:"EducInfTechnol_28",p:"12919-12943"},
    doi: "10.1007/s10639-023-11671-2",
    web: "doi"
  },
  'Fedorenko2019':{dup:'fedorenko_2019'},
  'fedorenko_2019':{
    nombre: "The Language of Programming: A Cognitive Perspective",
    año: 2019,
    autores: [{A:"Fedorenko",N:"Evelina"},{A:"Ivanova",N:"Anna"},{A:"Dhamala",N:"Riva"},{A:["Umaschi","Bers"],N:"Marina"}],
    en: {T:"Trends in Cognitive Sciences",v:23,n:7,f:{a:2019,m:7},p:"525-528",c:"Elsevier Ltd"},
    issn: "1364-6613",
    doi: "10.1016/j.tics.2019.04.010",
    web: "https://www.sciencedirect.com/science/article/pii/S1364661319301020"
  },
  'Krusche2023':{
    nombre: "Introduction to Programming using Interactive Learning",
    año: 2023,
    autores: [{A:"Krusche",N:"Stephan"},{A:"Berrezueta-Guzman",N:"Jonnathan"}],
    en: {T:"2023 IEEE 35th International Conference on Software Engineering Education and Training (CSEE&T)", p:"178-182"},
    doi: "10.1109/CSEET58097.2023.00037"
  },
  'Neutens2020':{
    nombre: "Analyzing coding behaviour of novice programmers in different instructional settings: Creating vs. Debugging",
    año: 2020,
    autores: [{A:"Neutens",N:"Tom"},{A:"Wyffels",N:"Francis"}],
    en: {T:"2020 International Conference on Computational Science and Computational Intelligence (CSCI)", f:{a:2020,m:12}, p:"892-897", c:"IEEE"},
    isbn: "978-1-7281-7624-6",
    doi: "10.1109/CSCI51800.2020.00167",
    web: "https://ieeexplore.ieee.org/document/9457999/"
  },
  'Gkintoni2022':{
    nombre: "An overview of cognitive neuroscience in education",
    año: 2022,
    autores: [{A:"Gkintoni",N:"Evgenia"},{A:"Dimakos",N:"Ioannis"}],
    en: {T:"EDULEARN22 Proceedings", v:1, f:{a:2022,m:7}, p:"5698-5707"},
    isbn: "9788409424849",
    doi: "10.21125/edulearn.2022.1343",
    web: "https://library.iated.org/view/GKINTONI2022ANO"
  },
  'Lamers2014a':{
    nombre: "Observations on Tinkering in Scientific Education",
    año: 2014,
    autores: [{A:"Lamers",N:["Maarten","H"]},{A:"van der Putten",N:"Peter"},{A:"Verbeek",N:["Fons","J"]}],
    en: {T:"Entertaining the Whole World", editorial:"Springer, London", editores:[{A:"Cheok",N:"A"},{A:"Nijholt",N:"A"},{A:"Romão",N:"T"}], p:"137-145"},
    isbn: "9781447164463",
    doi: "10.1007/978-1-4471-6446-3_8",
    web: "http://link.springer.com/10.1007/978-1-4471-6446-3_8"
  },
  'tupacyupanqui_2022':{
    nombre: "Exploiting Arduino Features to Develop Programming Competencies",
    año: 2022,
    autores: [{A:"Tupac-Yupanqui",N:"Miguel"},{A:"Vidal-Silva",N:"Cristian"},{A:"Pavesi-Farriol",N:"Leopoldo"},{A:["Sanchez","Ortiz"],N:"Aurora"},{A:"Cardenas-Cobo",N:"Jesennia"},{A:"Pereira",N:"Felipe"}],
    en: {T:"IEEE Access", v:10, p:"20602-20615"},
    issn: "2169-3536",
    doi: "10.1109/ACCESS.2022.3150101",
    web: "https://ieeexplore.ieee.org/document/9707795/",
    tags: ["Arduino"]
  },
  'howardjones_2014':{
    nombre: "Neuroscience and education: myths and messages",
    año: 2014,
    autores: [{A:"Howard-Jones",N:["Paul","A"]}],
    en: {T:"Nature Reviews Neuroscience", v:15, n:12, f:{a:2014,m:12}, p:"817-824", c:"Nature Publishing Group"},
    issn: "1471-003X",
    doi: "10.1038/nrn3817",
    web: "https://www.nature.com/articles/nrn3817"
  },
  'Whiting2021':{
    nombre: "Stress and Learning in Pupils: Neuroscience Evidence and its Relevance for Teachers",
    año: 2021,
    autores: [{A:"Whiting",N:["Sue","B"]},{A:"Wass",N:["Sam","V"]},{A:"Green",N:"Simon"},{A:"Thomas",N:["Michael","S","C"]}],
    en: {T:"Mind, Brain, and Education", v:15, n:2, f:{a:2021,m:5}, p:"177-188"},
    issn: "1751-2271",
    doi: "10.1111/mbe.12282",
    web: "https://onlinelibrary.wiley.com/doi/10.1111/mbe.12282"
  },
  'Matta2021':{
    nombre: "Neuroscience and educational practice - A critical assessment from the perspective of philosophy of science",
    año: 2021,
    autores: [{A:"Matta",N:"Corrado"}],
    en: {T:"Educational Philosophy and Theory", v:53, n:2, f:{a:2021,m:1}, p:"197-211", c:"Routledge"},
    issn: "0013-1857",
    doi: "10.1080/00131857.2020.1773801",
    web: "doi"
  },
  'Kuhail2021':{
    nombre: "Characterizing Visual Programming Approaches for End-User Developers: A Systematic Review",
    año: 2021,
    autores: [{A:"Kuhail",N:["Mohammad","Amin"]},{A:"Farooq",N:"Shahbano"},{A:"Hammad",N:"Rawad"},{A:"Bahja",N:"Mohammed"}],
    en: {T:"IEEE Access", v:9, p:"14181-14202"},
    issn: "2169-3536",
    doi: "10.1109/ACCESS.2021.3051043",
    web: "https://ieeexplore.ieee.org/document/9320477/"
  },
  'roboticsAtPrimary':{
    nombre: "Teaching Robotics at the Primary School: An Innovative Approach",
    año: 2015,
    autores: [{A:"Scaradozzi",N:"David"},{A:"Sorbi",N:"Laura"},{A:"Pedale",N:"Anna"},{A:"Valzano",N:"Mariantonietta"},{A:"Vergine",N:"Cinzia"}],
    en: {T:"Procedia - Social and Behavioral Sciences",v:174,p:"3838-3846"},
    doi: "10.1016/j.sbspro.2015.01.1122",
    tags: ["Enfoque","Robótica","Primaria"]
  },
  'Banchi2008':{dup:'levelsOfInquiry'},
  'levelsOfInquiry':{
    nombre: "The many levels of Inquiry",
    año: 2008,
    autores: [{A:"Banchi",N:"Heather"},{A:"Bell",N:"Randy"}],
    en: {T:"Science and Children",v:46,n:2,p:"26-29"},
    tags: ["Indagación"]
  },
  'Horn2009': {dup: 'tangibleVsGraphical'},
  'tangibleVsGraphical':{
    nombre: "Comparing the Use of Tangible and Graphical Programming Languages for Informal Science Education",
    año: 2009,
    autores: [{A:"Horn",N:["Michael","S"]},{A:"Solovey",N:["Erin","Treacy"]},{A:"Crouser",N:["R","Jordan"]},{A:"Jacob",N:["Robert","J","K"]}],
    en: {C:"HumanFactors_2009",p:"975-984"},
    isbn: "9781605582467",
    doi: "10.1145/1518701.1518851",
    web: "https://dl.acm.org/doi/10.1145/1518701.1518851"
  },
  'roboticsInSecondary':{
    nombre: "Teaching Robotics in Secondary School",
    año: 2017,
    autores: [{A:"Filippov",N:"Sergey"},{A:"Ten",N:"Natalia"},{A:"Shirokolobov",N:"Ilya"},{A:"Fradkov",N:"Alexander"}],
    en: {T:"IFAC-PapersOnLine",v:50,n:1,p:"12155-12160"},
    doi: "10.1016/j.ifacol.2017.08.2143",
    url: "https://www.researchgate.net/profile/Alexander-Fradkov/publication/320494294_Teaching_Robotics_in_Secondary_School/links/6452c88b4af7887352572762/Teaching-Robotics-in-Secondary-School.pdf",
    tags: ["Robótica","Secundaria"]
  },
  'ArtsNCrafts':{
    nombre: "Arts and crafts robots or LEGO® MINDSTORMS robots? A comparative study in educational robotics",
    año: 2017,
    autores: [{A:"Fortunati",N:"Leopoldina"},{A:"Manganelli",N:["Anna","Maria"]},{A:"Ferrin",N:"Giovanni"}],
    en: {C:"IJTDE_32",p:"287-310"},
    doi: "10.1007/s10798-020-09609-7",
    tags: ["Robótica","Lego"]
  },
  'dificilInvestigacion':{
    nombre: "¿Qué es lo que hace difícil una investigación?",
    año: 1994,
    autores: [{A:["Grau","Sánchez"],N:"Ramon"}],
    en: {T:"Revista Alambique. Didáctica de las Ciencias Experimentales",n:2,p:"27-35",editorial:"Graó"}
  },
  'scientInquiry':{
    nombre: "The nature of scientific inquiry",
    año: 1971,
    autores: [{A:"Herron",N:["Marshall","D"]}],
    en: {T:"School Review",v:79,n:2,p:"171-212"},
    tags: ["Indagación"]
  },
  'Lobos2022': {dup:'lobos_2022'},
  'lobos_2022':{
    nombre: "Evaluación de calidad de Entornos de Desarrollo Integrado de Robótica Educativa",
    año: 2022,
    autores: [{A:"Lobos",N:"Martín"},{A:"Bast",N:"Silvia"},{A:"Astudillo",N:"Gustavo"}],
    en: {T:"Actas JADiCC 2022",p:"156-167"},
    isbn: "9789873619816",
    tags: ["Arduino","Bloques","Review"]
  },
  Melo2020: {dup:'revArduino'},
  'revArduino':{
    nombre: "A comprheensive review of Visual Programming Tools for Arduino",
    año: 2020,
    autores: [{A:"Melo",N:"Julio"},{A:"Fidelis",N:"Melquiades"},{A:"Alves",N:"Sidney"},{A:"Freitas",N:"Ulisses"},{A:"Dantas",N:"Rummenigge"}],
    en: {T:"2020 Latin American Robotics Symposium (LARS), 2020 Brazilian Symposium on Robotics (SBR) and 2020 Workshop on Robotics in Education (WRE)", f:{a:2020,m:11}, p:"1-6", c:"IEEE"},
    isbn: "978-0-7381-1153-7",
    doi: "10.1109/LARS/SBR/WRE51543.2020.9307023",
    web: "https://ieeexplore.ieee.org/document/9307023/",
    drive: "1dyLGAqn2Wj5m2SjRMmpgs5DTWWb9ViG8",
    resumen: "1uiGM9izK2OZgB-GvMUhfyEJY7f05PKK76Mzg1a5rZY8",
    tags: ["Arduino","Bloques","Review"]
  },
  'revEducRobots':{
    nombre: "A Systematic Review of Studies on Educational Robotics",
    año: 2019,
    autores: [{A:"Anwar",N:"Saira"},{A:"Bascou",N:["Nicholas","Alexander"]},{A:"Menekse",N:"Muhsin"},{A:"Kardgar1",N:"Asefeh"}],
    en: {T:"Journal of Pre-College Engineering Education Research", short:"J-PEER", v:9, n:2, a:2},
    url: 'https://docs.lib.purdue.edu/cgi/viewcontent.cgi?article=1223&context=jpeer',
    tags: ["Robótica","Review"],
    citas: [
      
    ]
  },
  'revProgWithRobots':{
    nombre: "Systematic literature review: teaching novices programming using robots",
    año: 2011,
    autores: [{A:"Major",N:"L"},{A:"Kyriacou",N:"T"},{A:"Brereton",N:["O","P"]}],
    en: {T:"IET Software", v:6, n:6, p:"502-513", f:{a:2012}},
    url: 'http://romisatriawahono.net/lecture/rm/survey/software%20engineering/Software%20Construction/Major%20-%20teaching%20novices%20programming%20using%20robots%20-%202012.pdf',
    issn: '1751-8806',
    tags: ["Robótica","Review"]
  },
  'textBasedElementary':{
    nombre: "Text-based Programming in Elementary School: A Comparative Study of Programming Abilities in Children with and without Block-based Experience",
    año: 2019,
    autores: [{A:"Gomez",N:["Marcos","Javier"]},{A:"Moresi",N:"Marco"},{A:"Benotti",N:"Luciana"}],
    en: {C:"ITiCSE_CONF_2019", p:"402-408"},
    doi: '10.1145/3304221.3319734',
    // REVISAR :
    drive: '1rgCp9S2b8ufRKn6x5V9za3FpOsOGk8AP',
    // REVISAR :
    resumen: '1n0ntg50m7M59BX9-HE6lk6cH66yuV3Lji-e4gNdhFJM',
    tags: ["Bloques","Bloques > Texto"],
    paraCitar:[
      'Estudiantes de 10-11 años con experiencia en bloques aprenden más fácil texto',
      'Quienes tenían experiencia previa con bloques cometieron significativamente menos errores semánticos (no así sintácticos)',
      'Observamos más prueba y error en la escuela sin experiencia previa',
      'Una buena justificación para empezar con bloques es que no hay que aprender todo a la vez',
      'En primaria, el camino fácil puede ser un paso hacia el camino correcto'
    ],
    citas: [
      {id:'tangibleRobotics', n:6, desc:'Debate sobre si en la primaria ya se puede empezar a programar'},
      {id:'fromScratchToReal', n:2, desc:['Clasificación de actividades en unplugged, visual y robótica','Quienes aprendieron con Scratch en middle school adquirieron los conceptos más rápido en high school con texto, aunque la performance no fue significativamente mayor','Misconceptions comunes en programación']},
      {id:'CSUnplugged', n:3, desc:'Ejemplo de actividades unplugged'},
      {id:'Scratch', n:28, desc:['Ejemplo de actividades programación visual','Herramienta Scratch']},
      {id:'UNCDuino2', n:5, desc:'Ejemplo de actividades robótica'},
      {id:'UNCDuino1', n:21, desc:['Ejemplo de actividades robótica','Estudiantes de 4 a 10 años pueden aprender y aplicar secuencias, condicionales y ciclos']},
      {id:'learningWithScratchB', n:24, desc:'Herramienta Scratch'},
      {id:'SnapBlocks', n:16, desc:'Herramienta Snap!'},
      {id:'ObjectsFirst', n:9, desc:'Herramienta Alice'},
      {id:'CodeOrg1', n:17, desc:'Herramienta Code.org'},
      {id:'ComputersEarly', n:7, desc:'Niñes que usan “computer assisted programs” tienen la oportunidad de analizar una situación y las propiedades de los objetos que tienen que manipular'},
      {id:'RobotHokeyPokey', n:12, desc:'La programación desarrolla habilidades de pensamiento de alto orden como las competencias metacognitivas'},
      {id:'scratchJr', n:13, desc:'Las principales complicaciones en niñes aprendiendo a programar se basan en habilidades motoras inmaduras y problemas de sintaxis'},
      {id:'CookBook', n:25, desc:['Las principales complicaciones en niñes aprendiendo a programar se basan en habilidades motoras inmaduras y problemas de sintaxis','Propuesta de lecciones para jardín y primaria usando ToonTalk','Estrategias para enseñar cada concepto']},
      {id:'commutativeBlocksText', n:31, desc:['Quienes aprenden con bloques tienen mayor entendimiento de las construcciones programáticas','Misconceptions comunes en programación']},
      {id:'teachingMethod', n:19, desc:'Herramienta Gobstones'},
      {id:'Mumuki', n:4, desc:'Herramienta Mumuki'},
      {id:'FS2P', n:1, desc:'Una currícula y secuencias didácticas para enseñar programación en primaria'},
      {id:'fromImperativeToVisual', n:26, desc:'Los bloques no resuelven el problema de la sintaxis sino que sólo lo retrasan'},
      {id:'lookingGlass', n:27, desc:'Los bloques no resuelven el problema de la sintaxis sino que sólo lo retrasan'},
      {id:'misconceptions', n:30, desc:'Misconceptions comunes en programación'},
      {id:'habitsInScratch', n:23, desc:'Se pregunta si hay que hacer las cosas fáciles o enseñar las cosas bien'}
    ]
  },
  'Aho2011':{
    nombre: "Computation and Computational Thinking",
    año:2011,
    autores: [{A:"Aho",N:"Alfred"}],
    en: {"T":"Ubiquity", v:2011, n:"January"},
    web: "http://ubiquity.acm.org/article.cfm?id=1922682",
    tags: ["PC"]
  },
  'Swartz2014':{
    nombre: "El aprendizaje basado en el pensamiento",
    año:2014,
    autores: [{A:"Swartz",N:"R"},{A:"Reagan",N:"R"},{A:"Costa",N:"A"},{A:"Beyer",N:"B"},{A:"Kallick",N:"B"}],
    editorial: "Madrid: Ediciones SM España"
  },
  'Cakiroglu2020':{
    nombre: "Effect of using metacognitive strategies to enhance programming performances",
    año:2014,
    autores: [{A:"Çakiroğlu",N:"Ü"},{A:"Er",N:"B"}],
    en: {C:"InfoEduc_19_2", p:"181-200"}
  },
  'SnapBlocks':{
    nombre: "Snap! (build your own blocks)",
    año:2014,
    autores: [{A:"Harvey",N:"Brian"},{A:"Garcia",N:"Daniel"},{A:"Paley",N:"Josh"},{A:"Segars",N:"Luke"}],
    en: {C:"SIGCSE_2014", p:"749-749"}
  },
  'Eberhard2020':{
    nombre: "Ethnologue: Languages of the World. Twenty-third edition",
    año:2020,
    autores: [{A:"Eberhard",N:["David","M"]},{A:"Simons",N:["Gary","F"]},{A:"Fennig",N:["Charles","D"]}],
    en: "Ethnologue: Languages of the World. Twenty-third edition",
    web: "http://www.ethnologue.com"
  },
  'Kalelioglu2020':{dup:'kalelioglu_2020'},
  'kalelioglu_2020':{
    nombre: "Teaching with physical computing in school: the case of the micro:bit",
    año:2020,
    autores: [{A:"Kalelioglu",N:"Filiz"},{A:"Sentance",N:"Sue"}],
    en: {C:"EducInfTechnol_25_4", p:"2577-2603"},
    issn: '1573-7608',
    doi: '10.1007/s10639-019-10080-8'
  },
  'Lodi2020':{
    nombre: "Introducing Computational Thinking in K-12 Education: Historical, Epistemological, Pedagogical, Cognitive, And Affective Aspects",
    año:2020,
    autores: [{A:"Lodi",N:"Michael"}],
    school: "Universit`a di Bologna",
    web: "https://core.ac.uk/download/pdf/324170144.pdf",
    tags: ["PC"]
  },
  'Fanchamps2023':{dup:'fanchamps_2023'},
  'fanchamps_2023':{
    nombre: "Effect of SRA-programming on computational thinking through different output modalities",
    año:2023,
    autores: [{A:"Fanchamps",N:"Nardie"},{A:"Slangen",N:"Lou"},{A:"Specht",N:"Marcus"},{A:"Hennissen",N:"Paul"}],
    en: {T:"Journal of Computers in Education", v:10, n:2, p:"433-462", c:"Springer Berlin Heidelberg"},
    isbn: "0123456789",
    issn: '2197-9995',
    doi: '10.1007/s40692-022-00236-w',
    web: "doi"
  },
  'Fanchamps2022':{
    nombre: "Computational Thinking Education in K-12",
    año:2022,
    autores: [{A:"Fanchamps",N:"Nardie"},{A:"Specht",N:"Marcus"},{A:"Slangen",N:"Lou"},{A:"Hennissen",N:"Paul"}],
    en: {T:"Computational Thinking Education in K-12", editorial:"The MIT Press", f:{a:2022,m:5}, editores:[{A:"Kong",N:"Siu-Cheung"},{A:"Abelson",N:"Harold"}]},
    isbn: "9780262368971",
    doi: '10.7551/mitpress/13375.001.0001',
    web: "https://direct.mit.edu/books/book/5312/Computational-Thinking-Education-in-K-12Artificial",
    tags: ["PC"]
  },
  'elhamamsy_2021':{
    nombre: "The symbiotic relationship between educational robotics and computer science in formal education",
    año:2021,
    autores: [{A:"El-Hamamsy",N:"Laila"},{A:"Bruno",N:"Barbara"},{A:"Chessel-Lazzarotto",N:"Frédérique"},{A:"Chevalier",N:"Morgane"},{A:"Roy",N:"Didier"},{A:"Zufferey",N:["Jessica","Dehler"]},{A:"Mondada",N:"Francesco"}],
    en: {C:"EducInfTechnol_26_5", p:"5077-5107"},
    issn: "1360-2357",
    doi: '10.1007/s10639-021-10494-3',
    web: "doi",
    tags: ["Robótica"]
  },
  'Mubin2013':{
    nombre: "A review of the applicability of robots in education",
    año:2013,
    autores: [{A:"Mubin",N:"Omar"},{A:"Stevens",N:["Catherine","J"]},{A:"Shahid",N:"Suleman"},{A:"Mahmud",N:["Abdullah","Al"]},{A:"Dong",N:"Jian-Jie"}],
    en: {T:"Technology for Education and Learning", v:1},
    issn: "1916-7008",
    doi: '10.2316/Journal.209.2013.1.209-0015',
    web: "http://www.actapress.com/PaperInfo.aspx?paperId=43268",
    tags: ["Robótica","Review"]
  },
  'Dalton2016':{
    nombre: "Entertaining the Whole World",
    año:2013,
    autores: [{A:"Dalton",N:["Nicholas","S"]}],
    series: "Human-Computer Interaction Series",
    editorial: "Springer London",
    editores: [{A:"Cheok",N:["Adrian","David"]},{A:"Nijholt",N:"Anton"},{A:"Romão",N:"Teresa"}],
    isbn: "978-1-4471-6445-6",
    doi: '10.1007/978-1-4471-6446-3',
    web: "https://link.springer.com/10.1007/978-1-4471-6446-3"
  },
  'Kaplan2009':{
    nombre: "Handbook of educational linguistics",
    año:2009,
    autores: [{A:"Kaplan",N:"Robert"}],
    en: {T:"Journal of Multilingual and Multicultural Development", v:30, n:3, editorial:"Routledge", p:"280-282"},
    isbn: "9781138359475",
    issn: "0143-4632",
    doi: '10.1080/01434630802597813'
  },
  'juskeviciene_2020':{
    nombre: "Computational thinking development through physical computing activities in STEAM education",
    año:2020,
    autores: [{A:"Juškevičienė",N:"Anita"},{A:"Stupurienė",N:"Gabrielė"},{A:"Jevsikova",N:"Tatjana"}],
    en: {T:"Comput Appl Eng Educ", v:2021, n:29, p:"175-190"},
    doi: '10.1002/cae.22365',
    tags: ["PC"]
  },
  'Yang2022a':{dup:'yang_2022'},
  'yang_2022':{
    nombre: "Robot programming versus block play in early childhood education: Effects on computational thinking, sequencing ability, and self-regulation",
    año:2022,
    autores: [{A:"Yang",N:"Weipeng"},{A:"Ng",N:["Davy","Tsz","Kit"]},{A:"Gao",N:"Hongyu"}],
    en: {T:"British Journal of Educational Technology", v:53, n:6, p:"1817-1841"},
    issn: "14678535",
    doi: "10.1111/bjet.13215",
    url: 'https://doi.org/10.1111/bjet.13215',
    tags: ["Robótica","Bloques","PC"]
  },
  'LogoManual':{
    nombre: "LOGO Manual",
    año:1974,
    autores: [{A:"Abelson",N:"Hal"},{A:"Goodman",N:"Nat"},{A:"Rudolph",N:"Lee"}],
    editorial: 'Artificial Intelligence Lab, Massachusetts Institute of Technology',
    web: 'http://hdl.handle.net/1721.1/6226',
    tags: ["Logo"]
  },
  'tangibleRobotics':{
    nombre: "The Tangible Robotics Program: Applied Computational Thinking for Young Children",
    año:2010,
    autores: [{A:["Umaschi","Bers"],N:"Marina"}],
    en: {T:"Early Childhood Research & Practice", v:12, n:2},
    tags: ["Robótica"]
  },
  'CampanarioOtero2000':{
    nombre: "Más allá de las ideas previas como dificultades de aprendizaje: las pautas de pensamiento, las concepciones epistemológicas y las estrategias metacognitivas de los alumnos de ciencias",
    año: 2000,
    autores: [{A:"Campanario",N:"Juan"},{A:"Otero",N:["José","C"]}],
    en: {T:"Enseñanza de las Ciencias. Revista de investigación y experiencias didácticas", v:18, p:"155-169"},
    doi: "10.5565/rev/ensciencias.4036"
  },
  'Carrascosa2005':{
    nombre: "El problema de las concepciones alternativas en la actualidad (Parte I). Análisis sobre las causas que las originan y/o mantienen",
    año: 2017,
    autores: [{A:["Carrascosa","Alís"],N:"Jaime"}],
    en: {T:"Revista Eureka sobre Enseñanza y Divulgación de las Ciencias", v:2, n:2, p:"pp. 183-208"},
    web: "https://revistas.uca.es/index.php/eureka/article/view/3918"
  },
  'Llorens1989':{
    nombre: "La función del lenguaje en un enfoque constructivista del aprendizaje de las ciencias",
    año: 2006,
    autores: [{A:["Llorens","Molina"],N:["Juan","Antonio"]},{A:"de Jaime",N:"Marc"},{A:"Llopis",N:"R."}],
    en: {T:"Enseñanza de las Ciencias. Revista de investigación y experiencias didácticas", v:7, p:"111-119"},
    doi: "10.5565/rev/ensciencias.5013"
  },
  'PozoGomezCrespo1998':{
    nombre: "Aprender y enseñar ciencia: del conocimiento cotidiano al conocimiento científico",
    año: 1998,
    autores: [{A:["Pozo","Municio"],N:["Juan","Ignacio"]},{A:["Gómez","Crespo"],N:["Miguel","Ángel"]}],
    editorial: "Morata",
    isbn: "9788471124401",
    web: "https://books.google.com.ar/books?id=aTo6TMfVEIgC"
  },
  'Lemke1990':{
    nombre: "Talking Science: Language, Learning, and Values",
    año: 1990,
    autores: [{A:"Lemke",N:["Jay","L"]}],
    editorial: "Ablex Publishing Corporation",
    isbn: "0-89391-565-3"
  },
  'Lemke1997': {
    nombre: "Aprender a hablar ciencia. Lenguaje, aprendizaje y valores",
    año: 1997,
    autores: [{A:"Lemke",N:["Jay","L"]}],
    editorial: "La Plata, Argentina: Paidós"
  },
  'Pozo1994': {
    nombre:"La solución de problemas",
    año:1994,
    autores:[{A:"Pozo",N:["Juan","Ignacio"]},{A:["del Puy","Pérez"],N:"María"},{A:"Domínguez",N:"Jesús"},{A:"Gómez",N:["Miguel","Ángel"]},{A:"Postigo",N:"Yolanda"}],
    editorial:"Editorial Santillana",
    tags: ["Problemas"]
  },
  'HistAdeleGoldberg':{
    nombre: "Oral History of Adele Goldberg",
    autores: [{A:"Mashey", N:"John"}],
    año: 2010,
    url: 'https://archive.computerhistory.org/resources/access/text/2013/05/102701984-05-01-acc.pdf',
    // REVISAR :
    resumen: '1FffSsV2XWv_FeX9XbA3K1tNgEtM8vW0_E-IOZOhbypA',
    tags: ["Historia"]
  },
  'recuperarPedagogia':{
    nombre: "Recuperar la pedagogía",
    autores: [{A:"Meirieu", N:"Philippe"}],
    año: 2016,
    // REVISAR :
    drive: '15env9qsNr1KbcpwQhvbLhsX8FNSkGfrH',
    // REVISAR :
    resumen: '1p82q8Y8DpwzFKW9nHXBMMRTOOY8f5Ivuh2eYRi29mb4'
  },
  'Meirieu2001':{
    nombre: "La opción de educar: ética y pedagogía",
    autores: [{A:"Meirieu", N:"Philippe"}],
    año: 2001,
    editorial: "Ediciones Octaedro S.L.",
    isbn: "978-84-9921-356-9"
  },
  'WorkedExamples':{
    nombre: "Learning programming via worked-examples: Relation of learning styles to cognitive load",
    año: 2014,
    autores: [{A:["Abdul","Rahman"],N:["Siti","Soraya"]},{A:"du Boulay",N:"Benedict"}],
    en: {C:"CompHumanBehave_30", p:"286-298"},
    web: 'https://www.sciencedirect.com/science/article/pii/S074756321300335X',
    issn: '0747-5632',
    doi: '10.1016/j.chb.2013.09.007',
    drive: '1-KAnRvdvumTzimoZ_dO211Po07dKXFz6',
    resumen: '1kKwAd7pyH_QEjuB4OhdfEWyC4WrsXXQAj6_nkaHzUGQ',
    citas: [
        {id:'Ehrlich & Soloway, 1984', desc:'Definición de plan (esquema)'},
        {id:'Rist, 1989', desc:'Definición de plan (esquema)'},
        {id:'Sweller (2010)', desc:'Definición de carga cognitiva "germane"'},
        {id:'Graf, Lin, and Kinshuk (2008)', desc:'Estudiantes con mayor capacidad de memoria de trabajo prefieren el aprendizaje reflexivo y estudiantes con menor prefieren activo'},
        {id:'Graf, Liu, Kinshuk, Chen, and Liang (2009)', desc:'Estudiantes que prefieren activo o reflexivo tienen menor capacidad de memoria de trabajo que estudiantes balanceades'},
        {id:'Felder, Soloman, 2011', desc:'Test para clasificar perfil de estudiante (activo, reflexivo o balanceado)'}
    ]
  },
  'MisconceptionsAED':{
    nombre: "Detecting and Understanding Students' Misconceptions Related to Algorithms and Data Structures",
    año: 2012,
    autores: [{A:"Danielsiek", N:"Holger"},{A:"Wolfgang", N:"Paul"},{A:"Vahrenhold", N:"Jan"}],
    // REVISAR :
    drive: '1mze5RfiJUlE0S2XFyIRM7xtYYyaOdet6',
    // REVISAR :
    resumen: '10Jmf1nQHa2ZczsfkMUMAp1a_-uiIJf446UALE61a81w',
    tags: ["Misconceptions"],
    citas: [
      {id:'ConceptInventories', n:1, desc:'Propuesta de proceso para desarrollar un concept inventory'}
    ]
  },
  'Stone_Wiske_1999':{
    nombre: "La enseñanza para la comprensión",
    año: 1999,
    autores: [{A:["Stone","Wiske"],N:"Martha"}],
    editorial: "La Plata, Argentina: Paidós"
  },
  'Anijovich2017':{dup:'AnijovichyCappelletti2018'},
  'Anijovich_Cappelletti_2017':{dup:'AnijovichyCappelletti2018'},
  'AnijovichyCappelletti2018':{
    nombre: "La evaluación como oportunidad",
    año: 2018,
    autores: [{A:"Anijovich",N:"Rebeca"},{A:"Cappelletti",N:"Graciela"}],
    editorial: "La Plata, Argentina: Paidós",
    tags: ["Evaluación"]
  },
  'Bejar2002':{
    nombre: "Generative testing: From conception to implementation.",
    año: 2002,
    autores: [{A:"Bejar",N:["Isaac","I"]}],
    en: {T:"Item generation for test development", p:"199-217", autores:[{A:"Irvine",N:["S","H"]},{A:"Kyllonen",N:["P","C"]}], editorial:"Lawrence Erlbaum Associates Publishers"}
  },
  'Chughtai2022':{
    nombre: "A Lecture Centric Automated Distractor Generation for Post-Graduate Software Engineering Courses",
    año: 2022,
    autores: [{A:"Chughtai",N:"Rudeema"},{A:"Azam",N:"Farooque"},{A:"Anwar",N:["Muhammad","Waseem"]},{A:"Haider But",N:"Wasi"},{A:"Farooq",N:["Muhammad","Umar"]}],
    en: {T:"2022 International Conference on Frontiers of Information Technology (FIT)", p:"100-105"},
    doi: "10.1109/FIT57066.2022.00028"
  },
  'Circi2023':{
    nombre: "Automatic item generation: foundations and machine learning-based approaches for assessments",
    año: 2023,
    autores: [{A:"Circi",N:"Ruhan"},{A:"Hicks",N:"Juanita"},{A:"Sikali",N:"Emmanuel"}],
    en: {T:"Frontiers in Education", v:8},
    issn: "2504-284X",
    doi: "10.3389/feduc.2023.858273",
    web: "https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2023.858273"
  },
  'Das2022':{
    nombre: "Automatic question generation and answer assessment for subjective examination",
    año: 2022,
    autores: [{A:"Das",N:"Bidyut"},{A:"Majumder",N:"Mukta"},{A:"Sekh",N:["Arif","Ahmed"]},{A:"Phadikar",N:"Santanu"}],
    en: {T:"Cognitive Systems Research", v:72, p:"14-22"},
    issn: "1389-0417",
    doi: "10.1016/j.cogsys.2021.11.002",
    web: "https://www.sciencedirect.com/science/article/pii/S1389041721000826"
  },
  'Diyab2025':{
    nombre: "Engineered Prompts in ChatGPT for Educational Assessment in Software Engineering and Computer Science",
    año: 2025,
    autores: [{A:"Diyab",N:"Ayman"},{A:"Frost",N:["Russell","Morris"]},{A:"Fedoruk",N:["Benjamin","David"]},{A:"Diyab",N:"Ahmad"}],
    en: {T:"Education Sciences", v:15, n:2},
    issn: "2227-7102",
    doi: "10.3390/educsci15020156",
    web: "https://www.mdpi.com/2227-7102/15/2/156"
  },
  'FinnieAnsley2022':{
    nombre: "The Robots Are Coming: Exploring the Implications of OpenAI Codex on Introductory Programming",
    año: 2022,
    autores: [{A:"Finnie-Ansley",N:"James"},{A:"Denny",N:"Paul"},{A:"Becker",N:["Brett","A"]},{A:"Luxton-Reilly",N:"Andrew"},{A:"Prather",N:"James"}],
    en: {T:"Proceedings of the 24th Australasian Computing Education Conference", p:"10-19", editorial:"Association for Computing Machinery"},
    isbn: "9781450396431",
    doi: "10.1145/3511861.3511863",
    web: "doi"
  },
  'ihantola2010reviewrecent':{
    nombre: "Review of recent systems for automatic assessment of programming assignments",
    año: 2010,
    autores: [{A:"Ihantola",N:"Petri"},{A:"Ahoniemi",N:"Tuukka"},{A:"Karavirta",N:"Ville"},{A:"Seppälä",N:"Otto"}],
    en: {T:"Proceedings of the 10th Koli Calling International Conference on Computing Education Research", p:"86-93", editorial:"ACM"},
    doi: "10.1145/1930464.1930480",
    web: "dx.doi"
  },
  'keuning2016towardssystematic':{
    nombre: "Towards a Systematic Review of Automated Feedback Generation for Programming Exercises",
    año: 2016,
    autores: [{A:"Keuning",N:"Hieke"},{A:"Jeuring",N:"Johan"},{A:"Heeren",N:"Bastiaan"}],
    en: {T:"Proceedings of the 2016 ACM Conference on Innovation and Technology in Computer Science Education", p:"41-46", editorial:"ACM"},
    doi: "10.1145/2899415.2899422",
    web: "dx.doi"
  },
  'wasik2018surveyonline':{
    nombre: "A Survey on Online Judge Systems and Their Applications",
    año: 2018,
    autores: [{A:"Wasik",N:"Szymon"},{A:"Antczak",N:"Maciej"},{A:"Badura",N:"Jan"},{A:"Laskowski",N:"Artur"},{A:"Sternal",N:"Tomasz"}],
    en: {T:"ACM Computing Surveys", v:51, n:1, p:"1-34", editorial:"Association for Computing Machinery (ACM)"},
    issn: "1557-7341",
    doi: "10.1145/3143560",
    web: "dx.doi"
  },
  'paiva2022automatedassessment':{
    nombre: "Automated Assessment in Computer Science Education: A State-of-the-Art Review",
    año: 2022,
    autores: [{A:"Paiva",N:["José","Carlos"]},{A:"Leal",N:["José","Paulo"]},{A:"Figueira",N:"Álvaro"}],
    en: {T:"ACM Transactions on Computing Education", v:22, n:3, p:"1-40", editorial:"Association for Computing Machinery (ACM)"},
    issn: "1946-6226",
    doi: "10.1145/3513140",
    web: "dx.doi"
  },
  'wood1976roletutoring':{
    nombre: "THE ROLE OF TUTORING IN PROBLEM SOLVING *",
    año: 1976,
    autores: [{A:"Wood",N:"David"},{A:"Bruner",N:["Jerome","S"]},{A:"Ross",N:"Gail"}],
    en: {T:"Journal of Child Psychology and Psychiatry", v:17, n:2, p:"89-100", editorial:"Wiley"},
    issn: "1469-7610",
    doi: "10.1111/j.1469-7610.1976.tb00381.x",
    web: "dx.doi"
  },
  'vygotsky1978mindsociety':{
    nombre: "Mind in Society: Development of Higher Psychological Processes",
    año: 1980,
    autores: [{A:"VYGOTSKY",N:["L.","S"]}],
    en: {autores:[{A:"Cole",N:"Michael"},{A:"Jolm-Steiner",N:"Vera"},{A:"Scribner",N:"Sylvia"},{A:"Souberman",N:"Ellen"}], editorial:"Harvard University Press"},
    isbn: "9780674576285",
    doi: "10.2307/j.ctvjf9vz4",
    web: "dx.doi"
  },
  'Miljanovic2018':{
    nombre: "A Review of Serious Games for Programming",
    año: 2018,
    autores: [{A:"Miljanovic",N:["Michael","A"]},{A:"Bradbury",N:["Jeremy","S"]}],
    en: {T:"Serious Games: 4th Joint International Conference, JCSG 2018, Proceedings", v:11243, p:"204-216", autores:[{A:"Göbel",N:"Stefan"},{A:"Garcia-Agundez",N:"Augusto"},{A:"Tregel",N:"Thomas"},{A:"Ma",N:"Minhua"},{A:["Baalsrud","Hauge"],N:"Jannicke"},{A:"Oliveira",N:"Manuel"},{A:"Marsh",N:"Tim"},{A:"Caserman",N:"Polona"}], editorial:"Springer"},
    doi: "10.1007/978-3-030-02762-9_21",
    web: "doi"
  },
  'Videnovik2023':{
    nombre: "Game-Based Learning in Computer Science Education: A Scoping Literature Review",
    año: 2023,
    autores: [{A:"Videnovik",N:"Maja"},{A:"Vold",N:"Tone"},{A:"Kiönig",N:"Linda"},{A:["Madevska","Bogdanova"],N:"Ana"},{A:"Trajkovik",N:"Vladimir"}],
    en: {T:"International Journal of STEM Education", v:10, n:1, p:"54"},
    doi: "10.1186/s40594-023-00447-2",
    web: "doi"
  },
  'Qian2016':{
    nombre: "Game-Based Learning and 21st Century Skills: A Review of Recent Research",
    año: 2016,
    autores: [{A:"Qian",N:"Meihua"},{A:"Clark",N:["Karen","R"]}],
    en: {T:"Computers in Human Behavior", v:63, p:"50-58"},
    doi: "10.1016/j.chb.2016.05.023",
    web: "doi"
  },
  'Talan2020':{
    nombre: "Efficiency of Digital and Non-Digital Educational Games: A Comparative Meta-Analysis and a Meta-Thematic Analysis",
    año: 2020,
    autores: [{A:"Talan",N:"Tarık"},{A:"Doğan",N:"Yunus"},{A:"Batdı",N:"Veli"}],
    en: {T:"Journal of Research on Technology in Education", v:52, n:4, p:"474-514"},
    doi: "10.1080/15391523.2020.1743798",
    web: "doi"
  },
  'anderson1983architecturecognition':{
    nombre: "The Architecture of Cognition",
    año: 2013,
    autores: [{A:"Anderson",N:["John","R"]}],
    editorial: "Psychology Press",
    isbn: "9781317759539",
    doi: "10.4324/9781315799438",
    web: "dx.doi"
  },
  'basawapatna2013zonesproximal':{
    nombre: "The zones of proximal flow: guiding students through a space of computational thinking skills and challenges",
    año: 2013,
    autores: [{A:"Basawapatna",N:["Ashok","R"]},{A:"Repenning",N:"Alexander"},{A:"Koh",N:["Kyu","Han"]},{A:"Nickerson",N:"Hilarie"}],
    en: {T:"Proceedings of the ninth annual international ACM conference on International computing education research", p:"67-74", editorial:"ACM"},
    doi: "10.1145/2493394.2493404",
    web: "dx.doi"
  },
  'Giovannetti2026':{
    nombre: "Exploring Cognitive Diversity in a Sample of Children from {Unsatisfied Basic Needs} Homes",
    año: 2026,
    autores: [{A:"Giovannetti",N:"Federico"},{A:"Pietto",N:["Marcos","Luis"]},{A:"Lipina",N:["Sebasti{'a}n","Javier"]},{A:"Kamienkowski",N:["Juan","Esteban"]},{A:"Segretin",N:["Mar{'i}a","Soledad"]}],
    en: {T:"Child Neuropsychology", p:"1-23"},
    doi: "10.1080/09297049.2026.2685678"
  },
  'Margolis2017':{
    nombre: "Stuck in the Shallow End: Education, Race, and Computing",
    año: 2017,
    autores: [{A:"Margolis",N:"Jane"},{A:"Estrella",N:"Rachel"},{A:"Goode",N:"Joanna"},{A:"Holme",N:["Jennifer","Jellison"]},{A:"Nao",N:"Kimberly"}],
    editorial: "MIT Press",
    isbn: "9780262533461",
    web: "https://mitpress.mit.edu/9780262340182/stuck-in-the-shallow-end/%7D"
  },
  'wiggins2021exploringnovice':{
    nombre: "Exploring Novice Programmers’ Hint Requests in an Intelligent Block-Based Coding Environment",
    año: 2021,
    autores: [{A:"Wiggins",N:["Joseph","B"]},{A:"Fahid",N:["Fahmid","M"]},{A:"Emerson",N:"Andrew"},{A:"Hinckle",N:"Madeline"},{A:"Smith",N:"Andy"},{A:"Boyer",N:["Kristy","Elizabeth"]},{A:"Mott",N:"Bradford"},{A:"Wiebe",N:"Eric"},{A:"Lester",N:"James"}],
    en: {T:"Proceedings of the 52nd ACM Technical Symposium on Computer Science Education", p:"52-58", editorial:"ACM"},
    doi: "10.1145/3408877.3432538",
    web: "dx.doi"
  },
  'prather2023robotsare':{
    nombre: "The Robots Are Here: Navigating the Generative AI Revolution in Computing Education",
    año: 2023,
    autores: [{A:"Prather",N:"James"},{A:"Denny",N:"Paul"},{A:"Leinonen",N:"Juho"},{A:"Becker",N:["Brett","A"]},{A:"Albluwi",N:"Ibrahim"},{A:"Craig",N:"Michelle"},{A:"Keuning",N:"Hieke"},{A:"Kiesler",N:"Natalie"},{A:"Kohn",N:"Tobias"},{A:"Luxton-Reilly",N:"Andrew"},{A:"MacNeil",N:"Stephen"},{A:"Petersen",N:"Andrew"},{A:"Pettit",N:"Raymond"},{A:"Reeves",N:["Brent","N"]},{A:"Savelka",N:"Jaromir"}],
    en: {T:"Proceedings of the 2023 Working Group Reports on Innovation and Technology in Computer Science Education", p:"108-159", editorial:"ACM"},
    doi: "10.1145/3623762.3633499",
    web: "dx.doi"
  },
  'alhossami2024canlanguage':{
    nombre: "Can Language Models Employ the Socratic Method? Experiments with Code Debugging",
    año: 2024,
    autores: [{A:"Al-Hossami",N:"Erfan"},{A:"Bunescu",N:"Razvan"},{A:"Smith",N:"Justin"},{A:"Teehan",N:"Ryan"}],
    en: {T:"Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 1", p:"53-59", editorial:"ACM"},
    doi: "10.1145/3626252.3630799",
    web: "dx.doi"
  },
  'bort2013csimpact':{
    nombre: "CS4Impact: measuring computational thinking concepts present in CS4HS participant lesson plans",
    año: 2013,
    autores: [{A:"Bort",N:"Heather"},{A:"Brylow",N:"Dennis"}],
    en: {T:"Proceeding of the 44th ACM technical symposium on Computer science education", p:"427-432", editorial:"ACM"},
    doi: "10.1145/2445196.2445323",
    web: "dx.doi"
  },
  'hou2025personalizedparsons':{
    nombre: "Personalized Parsons Puzzles as Scaffolding Enhance Practice Engagement Over Just Showing LLM-Powered Solutions",
    año: 2025,
    autores: [{A:"Hou",N:"Xinying"},{A:"Wu",N:"Zihan"},{A:"Wang",N:"Xu"},{A:"Ericson",N:["Barbara","J"]}],
    en: {T:"Proceedings of the 56th ACM Technical Symposium on Computer Science Education V. 2", p:"1483-1484", editorial:"ACM"},
    doi: "10.1145/3641555.3705227",
    web: "dx.doi"
  },
  'matjie2026aidigital':{
    nombre: "AI and the digital divide in education",
    año: 2026,
    autores: [{A:"Matjie",N:["Mokgata","Alleen"]},{A:"Nethavhani",N:"Andani"},{A:"Matlakala",N:"Mary"}],
    en: {T:"Frontiers in Computer Science", v:8, editorial:"Frontiers Media SA"},
    issn: "2624-9898",
    doi: "10.3389/fcomp.2026.1759027",
    web: "dx.doi"
  },
  'becker2023programmingis':{
    nombre: "Programming Is Hard - Or at Least It Used to Be: Educational Opportunities and Challenges of AI Code Generation",
    año: 2023,
    autores: [{A:"Becker",N:["Brett","A"]},{A:"Denny",N:"Paul"},{A:"Finnie-Ansley",N:"James"},{A:"Luxton-Reilly",N:"Andrew"},{A:"Prather",N:"James"},{A:"Santos",N:["Eddie","Antonio"]}],
    en: {T:"Proceedings of the 54th ACM Technical Symposium on Computer Science Education V. 1", p:"500-506", editorial:"ACM"},
    doi: "10.1145/3545945.3569759",
    web: "dx.doi"
  },
  'lau2023fromban':{
    nombre: "From “Ban It Till We Understand It” to “Resistance is Futile”: How University Programming Instructors Plan to Adapt as More Students Use AI Code Generation and Explanation Tools such as ChatGPT and GitHub Copilot",
    año: 2023,
    autores: [{A:"Lau",N:"Sam"},{A:"Guo",N:"Philip"}],
    en: {T:"Proceedings of the 2023 ACM Conference on International Computing Education Research V.1", p:"106-121", editorial:"ACM"},
    doi: "10.1145/3568813.3600138",
    web: "dx.doi"
  },
  'liffiton2023codehelpusing':{
    nombre: "CodeHelp: Using Large Language Models with Guardrails for Scalable Support in Programming Classes",
    año: 2023,
    autores: [{A:"Liffiton",N:"Mark"},{A:"Sheese",N:["Brad","E"]},{A:"Savelka",N:"Jaromir"},{A:"Denny",N:"Paul"}],
    en: {T:"Proceedings of the 23rd Koli Calling International Conference on Computing Education Research", p:"1-11", editorial:"ACM"},
    doi: "10.1145/3631802.3631830",
    web: "dx.doi"
  },
  'kazemitabaar2024codeaidevaluating':{
    nombre: "CodeAid: Evaluating a Classroom Deployment of an LLM-based Programming Assistant that Balances Student and Educator Needs",
    año: 2024,
    autores: [{A:"Kazemitabaar",N:"Majeed"},{A:"Ye",N:"Runlong"},{A:"Wang",N:"Xiaoning"},{A:"Henley",N:["Austin","Zachary"]},{A:"Denny",N:"Paul"},{A:"Craig",N:"Michelle"},{A:"Grossman",N:"Tovi"}],
    en: {T:"Proceedings of the CHI Conference on Human Factors in Computing Systems", p:"1-20", editorial:"ACM"},
    doi: "10.1145/3613904.3642773",
    web: "dx.doi"
  },
  'liu2024teachingcs':{
    nombre: "Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education",
    año: 2024,
    autores: [{A:"Liu",N:"Rongxin"},{A:"Zenke",N:"Carter"},{A:"Liu",N:"Charlie"},{A:"Holmes",N:"Andrew"},{A:"Thornton",N:"Patrick"},{A:"Malan",N:["David","J"]}],
    en: {T:"Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 1", p:"750-756", editorial:"ACM"},
    doi: "10.1145/3626252.3630938",
    web: "dx.doi"
  },
  'liu2025improvingai':{
    nombre: "Improving AI in CS50: Leveraging Human Feedback for Better Learning",
    año: 2025,
    autores: [{A:"Liu",N:"Rongxin"},{A:"Zhao",N:"Julianna"},{A:"Xu",N:"Benjamin"},{A:"Perez",N:"Christopher"},{A:"Zhukovets",N:"Yuliia"},{A:"Malan",N:["David","J"]}],
    en: {T:"Proceedings of the 56th ACM Technical Symposium on Computer Science Education V. 1", p:"715-721", editorial:"ACM"},
    doi: "10.1145/3641554.3701945",
    web: "dx.doi"
  },
  'marquezcarpintero2025simulatingstudents':{
    nombre: "Simulating students with large language models: A review of architecture, mechanisms, and role modeling in education with generative AI",
    año: 2026,
    autores: [{A:"Marquez-Carpintero",N:"Luis"},{A:"Lopez-Sellers",N:"Alberto"},{A:"Cazorla",N:"Miguel"}],
    en: {T:"Computer Science Review", v:62, p:"101008", editorial:"Elsevier BV"},
    issn: "1574-0137",
    doi: "10.1016/j.cosrev.2026.101008",
    web: "dx.doi"
  },
  'sonkar2024llmbased':{
    nombre: "LLM-based Cognitive Models of Students with Misconceptions",
    año: 2024,
    autores: [{A:"Sonkar",N:"Shashank"},{A:"Chen",N:"Xinghe"},{A:"Liu",N:"Naiming"},{A:"Baraniuk",N:["Richard","G"]},{A:"Sachan",N:"Mrinmaya"}],
    editorial: "arXiv",
    doi: "10.48550/ARXIV.2410.12294",
    web: "https://arxiv.org/abs/2410.12294"
  },
  'wu2025embracingimperfection':{
    nombre: "Embracing Imperfection: Simulating Students with Diverse Cognitive Levels Using LLM-based Agents",
    año: 2025,
    autores: [{A:"Wu",N:"Tao"},{A:"Chen",N:"Jingyuan"},{A:"Lin",N:"Wang"},{A:"Li",N:"Mengze"},{A:"Zhu",N:"Yumeng"},{A:"Li",N:"Ang"},{A:"Kuang",N:"Kun"},{A:"Wu",N:"Fei"}],
    editorial: "arXiv",
    doi: "10.48550/ARXIV.2505.19997",
    web: "https://arxiv.org/abs/2505.19997"
  },
  'wong2026diverseclairesimulating':{
    nombre: "DiverseClaire: Simulating Students to Improve Introductory Programming Course Materials for All CS1 Learners",
    año: 2026,
    autores: [{A:"Wong",N:"Wendy"},{A:"Jiang",N:"Yuchao"},{A:"Li",N:"Yuekang"}],
    en: {T:"Proceedings of the 57th ACM Technical Symposium on Computer Science Education V.2", p:"1585-1586", editorial:"ACM"},
    doi: "10.1145/3770761.3777340",
    web: "dx.doi"
  },
  'koutcheme2026aligningsmall':{
    nombre: "Aligning Small Language Models for Programming Feedback: Towards Scalable Coding Support in a Massive Global Course",
    año: 2026,
    autores: [{A:"Koutcheme",N:"Charles"},{A:"Woodrow",N:"Juliette"},{A:"Piech",N:"Chris"}],
    en: {T:"Proceedings of the 57th ACM Technical Symposium on Computer Science Education V.1", p:"610-616", editorial:"ACM"},
    doi: "10.1145/3770762.3772539",
    web: "dx.doi"
  },
  'tripathi2025teachinglearning':{
    nombre: "Teaching and learning with AI: a qualitative study on K-12 teachers’ use and engagement with artificial intelligence",
    año: 2025,
    autores: [{A:"Tripathi",N:"Tarang"},{A:"Sharma",N:["Smriti","R"]},{A:"Singh",N:"Vatsala"},{A:"Bhargava",N:"Palaash"},{A:"Raj",N:"Chandraditya"}],
    en: {T:"Frontiers in Education", v:10, editorial:"Frontiers Media SA"},
    issn: "2504-284X",
    doi: "10.3389/feduc.2025.1651217",
    web: "dx.doi"
  },
  'Kowal2025':{
    nombre: "Harnessing Generative AI for Assessment Item Development: Comparing AI-Generated and Human-Authored Items",
    año: 2025,
    autores: [{A:"Kowal",N:["Jaclyn","Martin"]},{A:"Bryant",N:["Kenzie","Hurley"]},{A:"Segall",N:"Dan"},{A:"Kantrowitz",N:"Tracy"}],
    en: {T:"International Journal of Selection and Assessment", v:33, n:3},
    doi: "10.1111/ijsa.70021"
  },
  'Lehtinen2021':{
    nombre: "Let’s Ask Students About Their Programs, Automatically",
    año: 2021,
    autores: [{A:"Lehtinen",N:"Teemu"},{A:"Santos",N:["André","L"]},{A:"Sorva",N:"Juha"}],
    en: {T:"2021 IEEE/ACM 29th International Conference on Program Comprehension (ICPC)", p:"467-475"},
    doi: "10.1109/ICPC52881.2021.00054"
  },
  'Millman1978':{
    nombre: "Testing by Computer",
    año: 1978,
    autores: [{A:"Millman",N:"Jason"},{A:"Outlaw",N:["W","Scott"]}],
    en: {T:"AEDS Journal", v:11, n:3, p:"57-72", editorial:"Taylor & Francis"},
    doi: "10.1080/00011037.1978.11008226",
    web: "doi"
  },
  'nrc2010computational':{dup:'NRC2010'},
  'NRC2010':{
    nombre: "Report of a Workshop on the Scope and Nature of Computational Thinking",
    año: 2010,
    autores: "{National Research Council}",
    editorial: "The National Academies Press",
    isbn: "978-0-309-14957-0",
    doi: "10.17226/12840",
    web: "https://nap.nationalacademies.org/catalog/12840/report-of-a-workshop-on-the-scope-and-nature-of-computational-thinking"
  },
  'Osburn1968':{
    nombre: "Item Sampling for Achievement Testing",
    año: 1968,
    autores: [{A:"Osburn",N:["H","Gurnee"]}],
    en: {T:"Educational and Psychological Measurement", v:28, n:1, p:"95-104"},
    doi: "10.1177/001316446802800109",
    web: "doi"
  },
  'Papasalouros2008':{
    nombre: "Automatic Generation Of Multiple Choice Questions From Domain Ontologies.",
    año: 2008,
    autores: [{A:"Papasalouros",N:"Andreas"},{A:"Kanaris",N:"Konstantinos"},{A:"Kotis",N:"Konstantinos"}],
    en: {T:"MCCSIS'08 - IADIS Multi Conference on Computer Science and Information Systems; Proceedings of e-Learning 2008", v:1, p:"427-434"}
  },
  'Qi2020':{
    nombre: "Unlimited Trace Tutor: Learning Code Tracing With Automatically Generated Programs",
    año: 2020,
    autores: [{A:"Qi",N:"Ruixiang"},{A:"Fossati",N:"Davide"}],
    en: {T:"Proceedings of the 51st ACM Technical Symposium on Computer Science Education", p:"427-433", editorial:"Association for Computing Machinery"},
    isbn: "9781450367936",
    doi: "10.1145/3328778.3366939",
    web: "doi"
  },
  'RoidHaladyna1978':{
    nombre: "A Comparison of Objective-Based and Modified-Bormuth Item Writing Techniques",
    año: 1978,
    autores: [{A:"Roid",N:["Gale","H"]},{A:"Haladyna",N:["Thomas","M"]}],
    en: {T:"Educational and Psychological Measurement", v:38, n:1, p:"19-28"},
    doi: "10.1177/001316447803800104",
    web: "https://api.semanticscholar.org/CorpusID:144212616"
  },
  'Selby2015':{
    nombre: "Relationships: computational thinking, pedagogy of programming, and Bloom's Taxonomy",
    año: 2015,
    autores: [{A:"Selby",N:["Cynthia","C"]}],
    en: {T:"Proceedings of the Workshop in Primary and Secondary Computing Education", p:"80-87", editorial:"Association for Computing Machinery"},
    isbn: "9781450337533",
    doi: "10.1145/2818314.2818315",
    web: "doi"
  },
  'Traynor2005':{
    nombre: "Synthesis and analysis of automatic assessment methods in CS1: generating intelligent MCQs",
    año: 2005,
    autores: [{A:"Traynor",N:"Des"},{A:"Gibson",N:["J.","Paul"]}],
    en: {T:"SIGCSE Bull.", v:37, n:1, p:"495-499", editorial:"Association for Computing Machinery"},
    issn: "0097-8418",
    doi: "10.1145/1047124.1047502",
    web: "doi"
  },
  'Wiggins2005':{
    nombre: "Understanding by Design",
    año: 2005,
    autores: [{A:"Wiggins",N:["G","P"]},{A:"McTighe",N:"J"}],
    editorial: "Association for Supervision and Curriculum Development",
    isbn: "9781416600350",
    web: "https://books.google.com.ar/books?id=N2EfKlyUN4QC"
  },
  'Zavala2018':{
    nombre: "On the Use of Semantic-Based AIG to Automatically Generate Programming Exercises",
    año: 2018,
    autores: [{A:"Zavala",N:"Laura"},{A:"Mendoza",N:"Benito"}],
    en: {T:"Proceedings of the 49th ACM Technical Symposium on Computer Science Education", p:"14-19", editorial:"Association for Computing Machinery"},
    isbn: "9781450351034",
    doi: "10.1145/3159450.3159608",
    web: "doi"
  },
  'Millman1989':{
    nombre: "Computer-Assisted Writing of Achievement Test Items: Toward a Future Technology",
    año: 1989,
    autores: [{A:"Millman",N:"Jason"},{A:"Westman",N:["Ronald","S"]}],
    en: {T:"Journal of Educational Measurement", v:26, n:2, p:"177-190", editorial:"{National Council on Measurement in Education, Wiley}"},
    doi: "10.1111/j.1745-3984.1989.tb00327.x",
    issn: "00220655, 17453984",
    web: "http://www.jstor.org/stable/1434864"
  },
  'GomezYepes2004':{
    nombre: "Calidad Educativa: Más que resultados en pruebas estandarizadas",
    año: 2010,
    autores: [{A:["Gómez","Yepes"],N:["Ricardo","León"]}],
    //en: {v:16},
    tags: ["Evaluación"]
  },
  'Schwab_1960':{
    nombre: "What Do Scientists Do?",
    año: 1960,
    autores: [{A:"Schwab",N:["Joseph","J"]}],
    en: {T:"Behavioral Science", v:5, n:1, p:"1-27"},
    tags: ["Ciencia"]
  },
  'Schwab_1962':{
    nombre: "The teaching of science as enquiry",
    año: 1962,
    autores: [{A:"Schwab",N:["Joseph","J"]}],
    en: {T:"The teaching of science", editorial:"Cambridge, Harvard University Press", autores:[{A:"Schwab",N:["Joseph","J"]},{A:"Brandwein ",N:["P","F"]}], p:"1-103"},
    tags: ["Ciencia","Indagación"]
  },
  'Pozo_Postigo_1994':{
    nombre: "La solución de problemas como contenido procedimental en la educación obligatoria",
    año: 1994,
    autores: [{A:"Pozo",N:["Juan","Ignacio"]},{A:"Postigo",N:"Yolanda"}],
    en: {B:"Pozo1994"},
    tags: ["Problemas"]
  },
  'ConceptInventories':{
    nombre: "Concept inventories in computer science for the topic discrete mathematics",
    año: 2006,
    autores: [{A:"Almstrum",N:["V","L"]}, {A:"Henderson",N:["P","B"]}, {A:"Harvey",N:["V","J"]}, {A:"Heeren",N:"C"}, {A:"Marion",N:["W","A"]}, {A:"Riedesel",N:"C"}, {A:"Soh",N:["L","K"]}, {A:"Tew",N:["A","E"]}],
    en: {C:"SIGCSEBull_38_4", p:"132-145"}
  },
  'Grover2017':{
    nombre: "Assessing Algorithmic and Computational Thinking in K-12: Lessons from a Middle School Classroom",
    año: 2017,
    autores: [{A:"Grover",N:"Shuchi"}],
    en: {T:"Emerging Research, Practice, and Policy on Computational Thinking", p:"269-288", autores:[{A:"Rich",N:["Peter","J"]},{A:"Hodges",N:["Charles","B"]}], editorial:"Springer International Publishing"},
    isbn: "978-3-319-52691-1",
    doi: "10.1007/978-3-319-52691-1_17",
    web: "doi",
    drive: "1J3scvm6kSBqZvI96UeuiKpHWDdm-jCKG",
    tags: ["PC"]
  },
  'ModelsNTheories':{
    nombre: "Models and theories of programming strategy",
    año: 1993,
    autores: [{A:"Davies",N:["S","P"]}],
    en: {T:"International Journal of Man-Machine Studies", v:39, n:2, p:"237-267"}
  },
  'ThresholdConceptsNSkills':{
    nombre: "Threshold concepts and threshold skills in computing",
    año: 2012,
    autores: [{A:"Sanders",N:"K"},{A:"Boustedt",N:"J"},{A:"Eckerdal",N:"A"},{A:"McCartney",N:"R"},{A:"Moström",N:["J","E"]},{A:"Thomas",N:"L"},{A:"Zander",N:"C"}],
    en: {C:"ICER_CONF_2013", p:"22-30"},
    url: "https://dl.acm.org/doi/pdf/10.1145/2361276.2361283",
    doi: "10.1145/2361276.2361283"
  },
  'ProgrammingPedagogy':{
    nombre: "Programming Pedagogy - A Psychological Overview",
    año: 1996,
    autores: [{A:"Winslow",N:["Leon","E"]}],
    en: {C:"SIGCSEBull_28_3", p:"17-22"},
    url: "https://dl.acm.org/doi/pdf/10.1145/234867.234872",
    doi: "10.1145/234867.234872"
  },
  'roboPrimaria':{
    nombre: "Aportes para una apropiación crítica de conocimientos y usos de hardware y software de programación y robótica en la educación para la primera infancia de Argentina",
    año: 2021,
    autores: [{A:"Torres",N:["Martín","Ignacio"]}],
    tags: ["Robótca","Primaria"],
    // REVISAR :
    drive: '1oE-7sruCCH1e2QKqsoCIVc3VvysxZ0ZQ',
    // REVISAR :
    resumen: '1i1Opt257g5JZ8uUYdhe2BYPRO_1JSZTPZVm7sRT3Kqc',
    citas: [
      {id: 'EstudiosLogo', desc: "Estudios sobre Logo"},
      {id: 'LogoSkills', desc: "Estudio sobre Logo que rechaza la idea de que desarrolla habilidades cognitivas"},
      {id: 'PapertsDream', desc: "Explicación del abandono de Logo"},
      {id: 'MindstormsEsp', desc: "Teoría de Papert respecto al uso de la computadora en el aprendizaje"},
      {id: 'CompThink', desc: "Descripción del pensamiento computacional"},
      {id: 'CompThinkWnW', desc: "Descripción del pensamiento computacional"},
      {id: 'programAr', desc: "Definición de las CC"},
      {id: 'importanciaTecnologia', desc: "Preocupación por los 'buenos usos' de la tecnología"},
      {id: 'criticaTecnologia', desc: "Tecnología reproduce dominación de pocos sobre muchos"},
      {id: 'transformarTecnologia', desc: ["El concepto de 'código técnico' (reglas de los diseños tecnológicos actuales)","El concepto de 'sesgo formal' (relaciones de dominación implícitas)"]},
      {id: 'constructivismoCritico', desc: "Sobre diseños tecnológicos"},
      {id: 'alternativaTecnologia', desc: "El problema de considerar a los sistemas como cajas negras (opacidad y composicionalidad)"}
    ]
  },
  'RangelTorrijo2019':{
    nombre: "Education in prison: A basic right and an essential tool",
    año: 2019,
    autores: [{A:["Rangel","Torrijo"],N:"Hugo"},{A:["De","Maeyer"],N:"Marc"}],
    en: {T:"International Review of Education", v:65, p:"671-685"},
    doi: "10.1007/s11159-019-09809-x",
    web: "doi"
  },
  'Bretl2018':{
    nombre: "Teaching Undergraduate Courses on Robotics and Control in Prison",
    año: 2018,
    autores: [{A:"Bretl",N:"Timothy"}],
    en: {T:"ASME. Mechanical Engineering", v:140, n:9, p:"S11-S16"},
    doi: "10.1115/1.2018-SEP8",
    web: "doi",
    tags: ["Robótca"]
  },
  'Morrison2016':{
    nombre: "Subgoals help students solve Parsons problems",
    año: 2016,
    autores: [{A:"Morrison",N:["Briana","B"]},{A:"Margulieux",N:["Lauren","E"]},{A:"Ericson",N:"Barbara"},{A:"Guzdial",N:"Mark"}],
    en: {C:"SIGCSE_2016", p:"42-47"},
    url: "https://dl.acm.org/doi/pdf/10.1145/2839509.2844617"
  },
  'alternativaTecnologia':{
    nombre: "Tecnologías entrañables. ¿Es posible un modelo alternativo al desarrollo tecnológico?",
    año: 2017,
    autores: [{A:"Quintanilla",N:["Miguel","Ángel"]},{A:"Parselis",N:"M"},{A:"Sandrone",N:"D"},{A:"Lawler",N:"D"}],
    editorial: "Catarata. Madrid"
  },
  'importanciaTecnologia':{
    nombre: "¿Cómo y por qué es importante la tecnología?",
    año: 2005,
    autores: [{A:"Bijker",N:["W","E"]}],
    en: {T:"Redes", n:11, v:21, p:"19-53"},
    url:'http://ridaa.unq.edu.ar/handle/20.500.11807/578'
  },
  'criticaTecnologia':{
    nombre: "Teoría crítica de la tecnología",
    año: 2005,
    autores: [{A:"Feenberg",N:"A"}],
    en: {T:"Revista CTS", n:5, v:2, p:"109-123"},
    url:'http://www.revistacts.net/contenido/numero-5/teoria-critica-de-la-tecnologia/'
  },
  'transformarTecnologia':{
    nombre: "Transformar la tecnología. Una nueva visita a la teoría crítica",
    año: 2012,
    autores: [{A:"Feenberg",N:"A"}],
    editorial: "Bernal: Universidad Nacional de Quilmes"
  },
  'constructivismoCritico':{
    nombre: "Critical constructivism: An Exposition and Defense",
    año: 2020,
    autores: [{A:"Feenberg",N:"A"}],
    en: "Logos Journal",
    url:'http://logosjournal.com/2020/critical-constructivism-an-exposition-and-defense/'
  },
  'PapertsDream':{
    nombre: "Reviving Papert's Dream",
    año: 2012,
    autores: [{A:"Resnick",N:"Michel"}],
    en: {C:"EducTech_52_4", p:"42-46"},
    url:'https://web.media.mit.edu/~mres/papers/educational-technology-2012.pdf',
    resumen: '1c8k4CkXcfMwIK5jjc4smdBINOFhqTpkmI8etE1Wi9Yw'
  },
  'StructureInsight':{
    nombre: "Structure and Insight",
    año: 1986,
    autores: [{A:["van","Hiele"],N:["P","M"]}],
    editorial: "Orlando: Academic Press"
  },
  'HablamosDeEducacion':{
    nombre: "¿De qué hablamos cuando hablamos de educación?",
    año: 2007,
    autores: [{A:"Gvirtz",N:"Silvina"}],
    en: {T:"La educación ayer, hoy y mañana. El ABC de la Pedagogía", editorial:"Aique: La Plata", cap:1},
    // REVISAR :
    drive:'1sC5hvnFQDgl9V-TRHLb5772E5aOLHq1U',
    // REVISAR :
    resumen:'1QwXDo-YNfTB4uid7FSKPsHtlZZ9RU-79nJ54XqzOiHo'
  },
  'Tedesco':{
    nombre: "La función política de la educación ; El Estado y la educación",
    año: 1986,
    autores: [{A:"Tedesco",N:["Juan","Carlos"]}],
    en: {T:"Educación, sociedad en Argentina: 1880-1945", caps:'3-4'},
    // REVISAR :
    drive:'1hZrHHbyohmXa_xJIKDLXgMOFK6N902vY',
    // REVISAR :
    resumen:'1gmJf0gq1IYOe7todB3ZQfQkVRFQBp7QLLFF2c_NFDEA'
  },
  'Jenkins2002': {dup:'onTheDifficulty'},
  'onTheDifficulty':{
    nombre: "On the difficulty of learning to program",
    año: 2002,
    autores: [{A:"Jenkins",N:"Tony"}],
    en: {T:"3rd Annual LTSN-ICS Conference", editorial:"Loughborough University", p:"53-58"},
    web: "http://www.comp.leeds.ac.uk/tony/",
    url:'https://citeseerx.ist.psu.edu/document?repid=rep1&type=pdf&doi=ed6b9c9da3ddea0f884351f98155b051ec371dc3',
    citas: [
      {id:'StudentAttributes', n: 2, desc: "Ven relación entre habilidades en programación y experiencia en matemáticas"},
      {id:'TeachNLearnProg', n: 3, desc: "No ven relación entre habilidades en programación y las aptitudes medidas"},
      {id:'PredictComputerProficiency', n: 5, desc: "No ven relación entre habilidades en programación y factor demográfico"},
      {id:'programmingExperienceBefore', n: 6, desc: "Tener experiencia previa en programación ayuda en un curso CS0"},
      {id:'Potential2ProgrammingSkill', n: 11, desc: "No ven relación entre habilidades en programación y las aptitudes medidas"},
      {id:'noviceMistakes', n: 15, desc: "Problemas al traducir el or de lenguaje natural a código (un ejemplo de por qué cuesta aprender a programar)"}
    ]
  },
  'Karaliopoulou2018':{
    nombre: "Perceptions of Informatics Teachers Regarding the Use of Block and Text Programming Environments",
    año: 2018,
    autores: [{A:"Karaliopoulou",N:"Margarita"},{A:"Apostol",N:"Ioannis"},{A:"Kanidis",N:"Evangelos"}],
    en: {T:"European Journal of Engineering Research and Science", p:"11"},
    doi: "10.24018/ejers.2018.0.cie.638"
  },
  'Gual2023':{
    nombre: "In-prison university programs in Argentina: Building citizenship",
    año: 2023,
    autores: [{A:"Gual",N:"Ramiro"}],
    en: {T:"European Review of Latin American and Caribbean Studies", f:{a:2023,m:12,d:18}, n:116, p:"145-161"},
    issn: "1879-4750",
    doi: "10.32992/erlacs.10980",
    web: "https://account.erlacs.org/index.php/lasa-j-erlacs/article/view/10980"
  },
  'Brocker2019': {dup:'Flowboard'},
  'Flowboard':{
    nombre: "Flowboard: A Visual Flow-Based Programming Environment for Embedded Coding",
    año: 2019,
    autores: [{A:"Brocker",N:"Anke"},{A:"Voelker",N:"Simon"},{A:"Zhang",N:["Tony","Zelun"]},{A:"Müller",N:"Mathis"},{A:"Borchers",N:"Jan"}],
    en: {T:"Extended Abstracts of the 2019 CHI Conference on Human Factors in Computing Systems", p:"1-4", f:{a:2019,m:5}, l:"New York, NY, USA", c:"ACM"},
    isbn: "9781450359719",
    doi: "10.1145/3290607.3313247",
    web: "https://dl.acm.org/doi/10.1145/3290607.3313247"
  },
  'noviceMistakes':{
    nombre: "Novice mistakes: are the folk wisdoms correct?",
    año: 1989,
    autores: [{A:"Spohrer",N:["James","C"]},{A:"Soloway",N:"Elliot"}],
    en: {T:"Studying the Novice Programmer", editores:[{A:"Spohrer",N:["James","C"]},{A:"Soloway",N:"Elliot"}], editorial:"Lawrence Erlbaum Associates", p:"401-416"},
    citas: [
      {id:'misconceptionsStatements', n: 3, desc:"misconceptions en principiantes"}
    ]
  },
  'BaymanMayer1983': {dup:'misconceptionsStatements'},
  'misconceptionsStatements':{
    nombre: "A diagnosis of beginning programmers' misconceptions of BASIC programming statements",
    año: 1983,
    autores: [{A:"Bayman",N:"Piraye"},{A:"Mayer",N:["Richard","E"]}],
    en: {C:"ACMComm_26_9", v:26, n:9, p:"677-679"},
    doi: "10.1145/358172.358408",
    url: "https://dl.acm.org/doi/epdf/10.1145/358172.358408",
    tags: ["Misconceptions"]
  },
  'Potential2ProgrammingSkill':{
    nombre: "Identifying Potential to Acquire Programming Skill",
    año: 1980,
    autores: [{A:"Mazlack",N:["Lawrence","J"]}],
    en: {C:'ACMComm_23', p:"14-17"}
  },
  'programmingExperienceBefore':{
    nombre: "Does it help to have some programming experience before beginning a computing degree programme?",
    año: 2000,
    autores: [{A:"Hagan",N:"Dianne"},{A:"Markham",N:"Selby"}],
    en: {C:'ITiCSE_CONF_2000', p:"25-28"},
    doi: "10.1145/343048.343063",
    url: "https://dl.acm.org/doi/pdf/10.1145/343048.343063",
    tags: ["Conocimientos Previos"]
  },
  'UNESCO2019':{
    nombre: "Codificación, programación y los cambios en la currícula de Informática en las Escuelas",
    año: 2019,
    autores: "{UNESCO}",
    web: "https://www.ifip-tc3.org/app/download/7193549351/OCCE+2018+TC3+UNESCO+meeting+040219+CS+coding.pdf"
  },
  'PredictComputerProficiency':{
    nombre: "What Best Predicts Computer Proficiency?",
    año: 1989,
    autores: [{A:"Evans",N:["Gerald","E"]},{A:"Simkin",N:["Mark","G"]}],
    en: {C:'ACMComm_32_11', p:"1322-1327"},
    url: "https://dl.acm.org/doi/pdf/10.1145/68814.68817"
  },
  'TeachNLearnProg':{
    nombre: "Research-Led Innovation in Teaching and Learning Programming",
    año: 1999,
    autores: [{A:"Davy",N:"John"},{A:"Jenkins",N:"Tony"}],
    en: {C:'ITiCSE_1999', p:"5-8"}
  },
  'StudentAttributes':{
    nombre: "The Effect of Student Attributes on Success in Programming",
    año: 2001,
    autores: [{A:"Byrne",N:"Pat"},{A:"Lyons",N:"Gerry"}],
    en: {C:'ITiCSE_2001', p:"49-52"}
  },
  'onTheCruelty':{
    nombre: "On the cruelty of really teaching computing science",
    año: 1989,
    autores: [{A:"Dijkstra",N:["Edsger","W"]}],
    en: {C:'ACMComm_32_12', p:"1398-1404"},
    url:'https://www.cs.utexas.edu/~EWD/transcriptions/EWD10xx/EWD1036.html',
    // REVISAR :
    resumen:'1EJmTmPk-D05XiXFOEhd-dG5Xh5d5EttaFNMtE5pkVf4'
  },
  'CuadernosActivos':{
    nombre: "Cuadernos activos para la enseñanza de la programación",
    año: 2021,
    autores: [{A:"Confalonieri",N:["Gisela","Belén"]}],
    url:'http://gestion.dc.uba.ar/media/academic/grade/thesis/Tesis_Gisela_Confalonieri_Cuadernos_Activos_Para_la_Ense%C3%B1anza_de_l_cAcGf2i.pdf',
    // REVISAR :
    resumen:'1tllpb9M0VIwKeg89yBmTFa6D64iqDZuUF9xSovCDIq8',
    citas: [
      {id:'noteBooks', n: 1, desc: "Cuadernos Computacionales"},
      {id:'FlipClass', n: 2, desc: "Aula invertida"},
      {id:'literateComputing', n: 3, desc: "Literate Computing"},
      {id:'JupyterNotebook', n: 8, desc: "Herramienta Jupyter Notebook"},
      {id:'LTI', n: 49, desc: "Especificación de Learning Tools Interoperability"},
      {id:'PilasBloques', n: 72, desc: "Herramienta PilasBloques"},
    ]
  },
  'LTI':{
    nombre: "Integrating rich learning applications in lms",
    año: 2016,
    autores: [{A:"Queirós",N:"Ricardo"},{A:"Leal",N:["José","Paulo"]},{A:"Paiva",N:["José","Carlos"]}],
    en: {T:"State-of-the-art and future directions of smart learning",p:"381-386",c:"Springer"}
  },
  'JupyterNotebook':{
    nombre: "Jupyter Notebooks-a publishing format for reproducible computational workflows",
    año: 2016,
    autores: [{A:"Kluyver",N:"Thomas"},{A:["Ragan","Kelley"],N:"Benjamin"},{A:"Pérez",N:"Fernando"},{A:"Granger",N:["Brian","E"]},{A:"Bussonnier",N:"Matthias"},{A:"Frederic",N:"Jonathan"},{A:"Kelley",N:"Kyle"},{A:"Hamrick",N:["Jessica","B"]},{A:"Grout",N:"Jason"},{A:"Corlay",N:"Sylvain"}],
    editorial: ""
  },
  'literateComputing':{
    nombre: "Mapping the landscape of literate computing",
    año: 2019,
    autores: [{A:"Fog",N:"B"},{A:["Nylandsted","Klokmose"],N:"Clemens"}],
    en: "Proceedings of the 30th Annual Workshop of the Psychology of Programming Interest Group, ser. PPIG"
  },
  'Psychology_of_Programming':{
    nombre: "Psychology of Programming",
    año: 1991,
    autores: [{A:"Hoc",N:"J-M"},{A:"Green",N:["T","R","G"]},{A:"Samurçay",N:"R"},{A:"Gilmore",N:["D","J"]}],
    editorial: "Academic Press Ltd",
    isbn: "978-0-12-350772-3",
    doi: "10.1016/C2009-0-21596-0"
  },
  'McKeown_2004':{
    nombre: "The use of a multimedia lesson to increase novice programmers' understanding of programming array concepts",
    año: 2004,
    autores: [{A:"McKeown",N:"J"}],
    en: {"T":"Journal of Computing Sciences in Colleges", v:19, n:4, p:"39-50"}
  },
  'Adelson_et_al_1985':{
    nombre: "Novice expert differences in Software design",
    año: 1985,
    autores: [{A:"Adelson", N:"B"}, {A:"Littman", N:"D"}, {A:"Ehrleich", N:"K"}, {A:"Black", N:"J"}, {A:"Soloway", N:"E"}],
    en: {"T":"HumanComputer Interaction", editores:[{A:"Shackel",N:"B"}]}
  },
  'Davies_1990':{
    nombre: "The nature and development of programming plans",
    año: 1990,
    autores: [{A:"Davies", N:["S","P"]}],
    en: {"T":"International Journal of Man-Machine Studies", v:32, n:4, p:"461-481"}
  },
  'Koenemann_1991':{
    nombre: "Expert Problem Solving Strategies for Problem Comprehension",
    año: 1991,
    autores: [{A:"Koenemann", N:"J"},{A:"Robertson", N:"S"}],
    en: {"T":"Proceedings of CHI'91", p:"125-130"},
    url: "https://dl.acm.org/doi/pdf/10.1145/108844.108863"
  },
  'Fix_Widenbeck_Scholtz_1993':{
    nombre: "Mental Representations of Programs by Novices and Experts",
    año: 1993,
    autores: [{A:"Fix", N:"V"},{A:"Widenbeck", N:"S"},{A:"Scholtz", N:"J"}],
    en: {"T":"INTERCHI'93 Conference Proceedings", p:"74-79"}
  },
  'FlipClass':{
    nombre: "Flip your classroom: Reach every student in every class every day",
    año: 2012,
    autores: [{A:"Bergmann",N:"Jonathan"},{A:"Sams",N:"Aaron"}],
    editorial: "International society for technology in education"
  },
  'noteBooks':{
    nombre: "Dataflow notebooks: encoding and tracking dependencies of cells",
    año: 2017,
    autores: [{A:"Koop",N:"David"},{A:"Patel",N:"Jay"}],
    en: "9th {USENIX} Workshop on the Theory and Practice of Provenance (TaPP 2017)"
  },
  'scratchPythonOQue':{
    nombre: "¿Scratch, Python, o qué? Criterios para elegir un entorno para enseñar a programar a principiantes",
    año: 2021,
    autores: [{A:"Gómez",N:["Marcos","Javier"]},{A:["Martínez", "López"],N:["Pablo","E"]}],
    en: "JADICC 2021",
    url:'https://jadicc2021.program.ar/wp-content/uploads/2021/10/JADICC2021_paper_1.pdf',
    // REVISAR :
    resumen:'1QhPCUH8nSQ_I96gp1kDjHzCbdHcUdZWcU4sH99aOwuM',
    citas: [
      {id:'nombreVerdadero', desc: ["Paradoja del lenguaje","Herramienta Gobstones"]},
      {id:'tesisMarcos', desc: "Clasificación de entornos"},
      {id:'Logo', desc: "Primer lenguaje de propósito educativo"},
      {id:'Alice', desc: "Herramienta Alice"},
      {id:'Scratch', desc: "Herramienta Scratch"},
      {id:'AppInventor', desc: "Herramienta AppInventor"},
      {id:'basesConceptuales', desc: "Herramienta Gobstones"},
      {id:'teachingMethod', desc: ["Herramienta Gobstones","Herramienta GobstonesJr","Herramienta GobstonesJr que traduce a texto pero no al revés"]},
      {id:'PilasBloques', desc: "Herramienta PilasBloques"},
      {id:'Chatbot2', desc: "Herramienta Chatbot"},
      {id:'goto', desc: "Enfoque programación estructurada"},
      {id:'plDesign', desc: "Enfoque programación estructurada"},
      {id:'functionalMatters', desc: "Programación funcional"},
      {id:'introFunctional', desc: "Programación funcional"},
      {id:'ooFoundations', desc: "Programación oo"},
      {id:'theoryObjects', desc: "Programación oo"},
      {id:'racket', desc: "Herramienta Racket"},
      {id:'LogoBlocks', desc: "Primer lenguaje de bloques"},
      {id:'blockAndTypeface', desc: ["Bloques en universidad","Dos enfoques para la transición bloques->texto"]},
      {id:'toBlockOrNotToBlock', desc: "Ventajas y desventajas de empezar con bloques"},
      {id:'surveyIntroProg', desc: "La evaluación automática puede servir en cursos grandes o con docentes sin formación"},
      {id:'Mumuki', desc: "Herramienta Mumuki"},
      {id:'DrScratch', desc: "Evaluación automática en entorno abierto"},
      {id:'PencilCode2', desc: "Herramienta PencilCode de doble modalidad"},
      {id:'UNCDuino1', desc: "Herramienta UNCDuino que traduce a texto pero no al revés"},
      {id:'teacherProffesionalDev', desc: "cursos de formación docente UNC++"}
    ]
  },
  'DrScratch':{
    nombre: "Dr. scratch: a web tool to automatically evaluate scratch projects",
    año: 2015,
    autores: [{A:["Moreno","León"],N:"Jesús"},{A:"Robles",N:"Gregorio"}],
    en: {C:"WiPSCE_2015", p:"132-133"}
  },
  'racket':{
    nombre: "The Racket manifesto",
    año: 2015,
    autores: [{A:"Felleisen",N:"M"},{A:"Findler",N:["R","B"]},{A:"Flatt",N:"M"},{A:"Krishnamurthi",N:"S"},{A:"Barzilay",N:"E"},{A:"McCarthy",N:"J"},{A:["Tobin","Hochstadt"],N:"S"}],
    en: {T:"1st Summit on Advances in Prog. Langs.", p:"113-128", c:"Schloss Dagstuhl-Leibniz-Zentrum für Informatik"}
  },
  'ooFoundations':{
    nombre: "Foundations of Object-Oriented languages",
    año: 1994,
    autores: [{A:"Black",N:"A"},{A:"Palsberg",N:"J"}],
    en: {T:"ACM SIGPLAN Notices", n:29, v:3, p:"3-11", c:"ACM"}
  },
  'theoryObjects':{
    nombre: "A Theory of Objects",
    año: 2012,
    autores: [{A:"Abadi",N:"M"},{A:"Cardelli",N:"L"}],
    editorial: "Springer Science & Business Media",
    isbn: '978-1-4612-6445-3'
  },
  'functionalMatters':{
    nombre: "Why Functional Programming matters?",
    año: 1989,
    autores: [{A:"Hughes",N:"J"}],
    en: {T:"The Computer Journal", n:32, v:2, p:"90-107", c:"ACM"}
  },
  'introFunctional':{
    nombre: "An introduction to Functional Programming",
    año: 1988,
    autores: [{A:"Bird",N:["R","J"]},{A:"Wadler",N:"W"}],
    editorial: "CAR Hoare Series, Prentice Hall",
    isbn: '0-13-484189-1'
  },
  'plDesign':{
    nombre: "Programming language design concepts",
    año: 2004,
    autores: [{A:"Watt",N:["D","A"]},{A:"Findlay",N:"W"}],
    editorial: "John Wiley & Sons",
    isbn: '978-0-470-85320-7'
  },
  'goto':{
    nombre: "Go To statement considered harmful",
    año: 1968,
    autores: [{A:"Dijkstra",N:"E"}],
    en: {C:"ACMComm_11_3", p:'147-148'}
  },
  'SchemasAlgorithmiques':{
    nombre: "Schémas algorithmiques fondamentaux: séquences et itération",
    año: 1988,
    autores: [{A:"Scholl",N:["P","C"]},{A:"Peyrin",N:["J","P"]}],
    en: "Université Joseph Fourier Institut Grenoblois d'études informatiques."
  },
  'FPwBananas':{
    nombre: "Functional programming with bananas, lenses, envelopes and barbed wire",
    año: 1991,
    autores: [{A:"Meijer",N:"E"},{A:"Fokkinga",N:"M"},{A:"Paterson",N:"R"}],
    en: {T:"Functional Programming Languages and Computer Architecture", p:"124-144", c:"Springer", f:{a:1991}}
  },
  'InvarianteDeCiclo':{
    nombre: "Invariant based programming in education-an analysis of student difficulties",
    año: 2010,
    autores: [{A:"Mannila",N:"L"}],
    en: {C:"InfoEduc_9_1", p:"115-132"}
  },
  'Folds':{
    nombre: "A tutorial on the universality and expressiveness of fold",
    año: 1999,
    autores: [{A:"Hutton",N:"G"}],
    en: {T:"Journal of Functional Programming", v:9, n:4, p:"335-372", f:{a:1999}}
  },
  'Logo':{
    nombre: "A case study of a young child doing turtle graphics in logo",
    año: 1976,
    autores: [{A:"Solomon",N:["Cynthia","J"]},{A:"Papert",N:["Seymour","A"]}],
    en: {T:"Proceedings of the National Computer Conference and Exposition (AFIPS '76)", f:{a:1976, m:6, d:"7-10"}, p:"1049-1056", c:"ACM"},
    tags: ["Logo"],
    url: 'https://dl.acm.org/doi/pdf/10.1145/1499799.1499945',
    // REVISAR :
    resumen: '1kOHhRDnBYRQ9A5rutjcifXLORZcXmioYfQiIGv630Gg'
  },
  'Papert1980': {dup:'Mindstorms'},
  'Mindstorms':{
    nombre: "Mindstorms: Children, Computers, and Powerful Ideas",
    año: 1980,
    autores: [{A:"Papert",N:["Seymour","A"]}],
    editorial: "Basic Books, Inc., New York, NY, USA",
    isbn: "0465046274",
    tags: ["Logo"]
  },
  'MindstormsEsp':{
    nombre: "Desafíos a la mente. Computadoras y educación",
    año: 1981,
    autores: [{A:"Papert",N:["Seymour","A"]}],
    editorial: "Ediciones Galapago",
    tags: ["Logo"],
    url: 'https://es.scribd.com/document/381871179/Livro-seymour-papert-o-Desafio-de-La-Mente'
  },
  'LegoLogo':{
    nombre: "LEGO/logo-learning through and about design",
    año: 1990,
    autores: [{A:"Resnick",N:"Mitchel"},{A:"Ocko",N:"Stephen"}],
    editorial: "Epistemology and Learning Group, MIT Media Laboratory Cambridge, MA",
    tags: ["Lego","Logo"]
  },
  'CSUnplugged':{
    nombre: "Computer science unplugged: School students doing real computing without computers",
    año: 2009,
    autores: [{A:"Bell",N:"Tim"},{A:"Alexander",N:"Jason"},{A:"Freeman",N:"Isaac"},{A:"Grimley",N:"Mick"}],
    en: {T:"The New Zealand Journal of Applied Computing and Information Technology", v:13, n:1, p:"20-29"},
    tags: ["Unplugged"]
  },
  'CSUOffLine':{
    nombre: "Computer Science Unplugged: Off-line activities and games for all ages",
    año: 1998,
    autores: [{A:"Bell",N:["Timothy","C"]},{A:"Witten",N:["Ian","H"]},{A:"Fellows",N:"Mike"}],
    en: {T:"Citeseer"},
    tags: ["Unplugged"]
  },
  'Icaro':{
    nombre: "Proyecto icaro: Robótica pedagógica con software y hardware libre",
    año: 2012,
    autores: [{A:"Basel",N:"Valentin"}],
    tags: ["Robótica"]
  },
  'Davini2008':{
    nombre: "Métodos de enseñanza: didáctica general para maestros y profesores",
    año: 2008,
    autores: [{A:"Davini",N:["María","Cristina"]}],
    editorial: "La Plata: Sanlillana"
  },
  'Feldman2010':{
    nombre: "Didáctica general",
    año: 2010,
    autores: [{A:"Feldman",N:"Daniel"}],
    editorial: "La Plata : Ministerio de Educación de la Nación"
  },
  'massa_2023':{
    nombre: "Hacia un Análisis de Contenidos y Lenguajes de Programación en Materias iniciales de Programación de Carreras de Ciencias de la Computación",
    año: 2023,
    autores: [{A:"Massa",N:["José","María"]},{A:"Leonardi",N:["María","Carmen"]},{A:"Mauco",N:["María","Virginia"]},{A:"Felice",N:"Laura"},{A:"Doorn",N:"Jorge"}],
    en: {T:"Actas Jornadas Argentinas de Didáctica de las Ciencias de la Computación 2023"},
    drive: '12LBvYTAKMMhRSWXETvRZJffa811LqSHr',
    resumen: '1bXFQXLfDXCR40gbGscAE4K67GrL_bjMRs0oyHn9J0eQ',
    citas: [
      {id:'dapozo_2022', desc:"Es difícil elegir el lenguaje a pesar de que el foco es en los conceptos y no en el lenguaje en sí"}
    ]
  },
  'massa_2024':{
    nombre: "Explorando la enseñanza de conceptos de programación utilizando diferentes lenguajes de programación",
    año: 2024,
    autores: [{A:"Massa",N:["José","María"]},{A:"Leonardi",N:["María","Carmen"]},{A:"Mauco",N:["María","Virginia"]}],
    en: {T:"Actas Jornadas Argentinas de Didáctica de las Ciencias de la Computación 2024"}
  },
  'Saha2024':{
    nombre: "Thinking like a machine: Alan Turing, computation and the praxeological foundations of AI",
    año: 2024,
    autores: [{A:"Saha",N:"Dipanjan"},{A:"Brooker",N:"Phillip"},{A:"Mair",N:"Michael"},{A:"Reeves",N:"Stuart"}],
    en: {T:"Science & Technology Studies", v:37, n:2, p:"66-88"},
    doi: "10.23987/sts.122892",
    tags: ["IA"]
  },
  'Camilloni2008':{
    nombre: "La Evaluación de los aprendizajes en el debate didáctico contemporáneo",
    año: 2008,
    autores: [{A:"de Camilloni", N:["Alicia","R","W"]}, {A:"Celman",N:"Susana"}, {A:"Litwin",N:"Edith"},{A:"de Maté",N:["M","del Carmen","Palou"]}],
    editorial: "Paidós",
    tags: ["Evaluación"],
    drive: "1nsFakmo1rq_qyPJu4v-qatFRqq7mgz7Q"
  },
  'Camilloni1998':{
    nombre: "La Evaluación de los aprendizajes en el debate didáctico contemporáneo",
    año: 1998,
    autores: [{A:"de Camilloni", N:["Alicia","R","W"]}, {A:"Celman",N:"Susana"}, {A:"Litwin",N:"Edith"},{A:"de Maté",N:["M","del Carmen","Palou"]}],
    isbn: "9789501221299",
    editorial: "Paidós",
  },
  'Ruf2015':{
    nombre: "Classification of Programming Tasks According to Required Skills and Knowledge Representation",
    año: 2015,
    autores: [{A:"Ruf",N:"Alexander"},{A:"Berges",N:"Marc"},{A:"Hubwieser",N:"Peter"}],
    en: {T:"Informatics in Schools. Curricula, Competences, and Competitions", p:"57-68", autores:[{A:"Brodnik A",N:["Vahrenhold","J"]}], editorial:"Heidelberg: Springer"},
    isbn: "978-3-319-25395-4"
  },
  'SimoesQueiros2020':{
    nombre: "On the Nature of Programming Exercises",
    año: 2020,
    autores: [{A:"Simões",N:"Alberto"},{A:"Queirós",N:"Ricardo"}],
    en: "arXiv preprint",
    doi: "10.48550/arXiv.2006.14476"
  },
  'Herstad2024':{
    nombre: "Mutual Configuration: Exploring the Dynamic Interplay of Human-Computer Interaction as a Socio-Technical System",
    año: 2024,
    autores: [{A:"Herstad",N:"Jo"},{A:"Mørch",N:"Anders"}],
    en: "Proceedings of the 8th International Workshop on Cultures of Participations in the Digital Age (CoPDA 2024): Differentiating and Deepening the Concept of ``End User'' in the Digital Age, June 2024, Arenzano, Italy",
    url: "https://ceur-ws.org/Vol-3685/short9.pdf"
  },
  'VanDijck2014':{
    nombre: "Datafication, dataism and dataveillance: Big Data between scientific paradigm and ideology",
    año: 2014,
    autores: [{A:["Van","Dijck"],N:"J"}],
    en: {T:"Surveillance & society", v:12, n:2, p:"197-208"}
  },
  'Denning2017':{
    nombre: "Remaining Trouble Spots with Computational Thinking. Addressing unresolved questions concerning computational thinking",
    año: 2017,
    autores: [{A:"Denning",N:["Peter","J"]}],
    en: {C:"ACMComm_60_6", p:"33-35"},
    doi: "10.1145/2998438"
  },
  'Knuth1972':{
    nombre: "Ancient Babylonian algorithms",
    año: 1972,
    autores: [{A:"Knuth",N:["Donald","E"]}],
    en: {C:"ACMComm_15_7", p:"671-677"}
  },
  'Knuth1981':{
    nombre: "Algorithms in modern mathematics and computer science",
    año: 1981,
    autores: [{A:"Knuth",N:["Donald","E"]}],
    en: {T:"Algorithms in Modern Mathematics and Computer Science", editores:[{A:"Ershov",N:["A","P"]},{A:"Knuth",N:["Donald","E"]}], editorial:"Springer, Berlin / Heidelberg, Germany", p:"82-99"}
  },
  'Ismanova2023':{
    nombre: "Online Learning Evolution: Adaptive Systems Leading Education's Future",
    año: 2023,
    autores: [{A:"Ismanova",N:"A"},{A:"Gulamov",N:"S"},{A:"Kobulova",N:"M"}],
    en: {T:"Proceedings of the 2nd Pamir Transboundary Conference for Sustainable Societies (PAMIR-2 2023)", p:"760-763"},
    doi: "10.5220/0012916300003882",
    isbn: "978-989-758-723-8"
  },
  'CriolloC2021':{
    nombre: "Mobile Learning Technologies for Education: Benefits and Pending Issues",
    año: 2021,
    autores: [{A:"Criollo-C",N:"Santiago"},{A:"Guerrero-Arias",N:"Andrea"},{A:"Jaramillo-Alcázar",N:"Ángel"},{A:"Luján-Mora",N:"Sergio"}],
    en: {T:"Applied Sciences", v:11, n:9},
    doi: "10.3390/app11094111"
  },
  'Elshiekh2017':{
    nombre: "Using Gamification to Teach Students Programming Concepts",
    año: 2017,
    autores: [{A:"Elshiekh",N:"Rania"},{A:"Butgerit",N:"Laurie"}],
    en: {T:"Open Access Library Journal", v:4, n:8, p:"1-7"},
    doi: "10.4236/oalib.1103803",
    tags: ["Gamificación"]
  },
  'robtosInSchool':{
    nombre: "Exploring the educational potential of robotics in schools: A systematic review",
    año: 2012,
    autores: [{A:"Benitti",N:["F","B","V"]}],
    en: {C:"Comp&Educ_58_3", p:"978-988"},
    tags: ["Robótica","Review"]
  },
  'programTransfer':{
    nombre: "The cognitive benefits of learning computer programming: A meta-analysis of transfer effects",
    año: 2018,
    autores: [{A:"Scherer",N:"R"},{A:"Siddiq",N:"F"},{A:["Sánchez","Viveros"],N:"B"}],
    en: "Journal of Educational Psychology",
    tags: ["Transferencia"]
  },
  'Hilbert1902':{
    nombre: "Mathematical problems",
    año: 1902,
    autores: [{A:"Hilbert",N:"David"}],
    en: {T:"Bull. Amer. Math. Soc.", v:8, p:"437-479"}
  },
  'Curry1930':{
    nombre: "Grundlagen der Kombinatorischen Logik",
    año: 1930,
    autores: [{A:"Curry",N:["Haskell","Brooks"]}],
    en: {T:"American Journal of Mathematics (in German)", v:52, n:3, p:"509-536", c:"The Johns Hopkins University Press"},
    doi: "10.2307/2370619"
  },
  'Curry1958':{
    nombre: "Combinatory Logic. Vol. I",
    año: 1958,
    autores: [{A:"Curry",N:["Haskell","Brooks"]},{A:"Feys",N:"Robert"}],
    editorial: "Amsterdam: North Holland",
    isbn: "0-7204-2208-6"
  },
  'Turing1936':{
    nombre: "On Computable Numbers, with an Application to the Entscheidungsproblem",
    año: 1936,
    autores: [{A:"Turing",N:["Alan","M"]}],
    en: {T:"Proceedings of the London Mathematical Society", v:"2-42", n:1, p:"230-265"},
    doi: "10.1112/plms/s2-42.1.230"
  },
  'Turing1938':{
    nombre: "On Computable Numbers, with an Application to the Entscheidungsproblem: A correction",
    año: 1938,
    autores: [{A:"Turing",N:["Alan","M"]}],
    en: {T:"Proceedings of the London Mathematical Society", v:"2-43", n:6, p:"544-546"},
    doi: "10.1112/plms/s2-43.6.544"
  },
  'Godel1934':{
    nombre: "On Undecidable Propositions of Formal Mathematical Systems",
    año: 1934,
    autores: [{A:"Gödel",N:"Kurt"},{A:"Kleene",N:["Stephen","Cole"]},{A:"Rosser",N:["John","Barkley"]}],
    web: "https://api.semanticscholar.org/CorpusID:117048598"
  },
  'Rosser1939':{
    nombre: "An Informal Exposition of Proofs of Godel's Theorem and Church's Theorem",
    año: 1939,
    autores: [{A:"Rosser",N:["John","Barkley"]}],
    en: {T:"The Journal of Symbolic Logic", v:4, n:2, p:"53-60"},
    doi: "10.2307/2269059"
  },
  'Kleene1952':{
    nombre: "Introduction to metamathematics",
    año: 1952,
    autores: [{A:"Kleene",N:["Stephen","Cole"]}],
    editorial: "D. Van Nostrand Company Inc., New York"
  },
  'Gardner1970':{
    nombre: "Mathematical Games - The fantastic combinations of John Conway's new solitaire game 'life'",
    año: 1970,
    autores: [{A:"Gardner",N:"Martin"}],
    en: {T:"Scientific American", v:223, n:4, p:"120-123"},
    doi: "10.1038/scientificamerican1070-120"
  },
  'Chapman2002':{
    nombre: "Life Universal Computer",
    año: 2002,
    autores: [{A:"Chapman",N:"Paul"}]
  },
  'Savage1998':{
    nombre: "Models of Computation: Exploring the Power of Computing",
    año: 1998,
    autores: [{A:"Savage",N:["John","E"]}],
    editorial: "Brown University"
  },
  'Tedre2006':{
    nombre: "The Development of Computer Science: A Sociocultural Perspective",
    año: 2006,
    autores: [{A:"Tedre",N:"Matti"}],
    editorial: "University of Joensuu"
  },
  'MappingT':{
    nombre: "Professional development and teacher learning: Mapping the terrain",
    año: 2004,
    autores: [{A:"Borko",N:"Hilda"}],
    en: {C:"EducRes_33_8", p:"3-15"}
  },
  'Chatbot1':{
    nombre: "Engaging high school students using chatbots",
    año: 2014,
    autores: [{A:"Benotti",N:"Luciana"},{A:"Martínez",N:["María","Cecilia"]},{A:"Schapachnik",N:"Fernando"}],
    en: {C:"ITiCSE_CONF_2014", p:"63-68"}
  },
  'UNCDuino2':{
    nombre: "UNC++ Duino: A kit for learning to program robots in Python and C++ starting from blocks",
    año: 2017,
    autores: [{A:"Benotti",N:"Luciana"},{A:"Gómez",N:["Marcos","Javier"]},{A:"Martínez",N:"Cecilia"}],
    en: {T:"Robotics in Education", p:"181-192", c:"Springer"},
    tags: ["Robótica","Bloques","Arduino"]
  },
  'Mumuki':{
    nombre: "The effect of a web-based coding tool with automatic feedback on students' performance and perceptions",
    año: 2018,
    autores: [{A:"Benotti",N:"Luciana"},{A:"Aloi",N:"Federico"},{A:"Bulgarelli",N:"Franco"},{A:"Gomez",N:["Marcos","Javier"]}],
    en: {C:"SIGCSE_2018", p:"2-7"},
    tags: ["Feedback Automático"],
    url: 'https://lucianabenotti.weebly.com/uploads/9/7/1/7/9717088/_compartido__the_effect_of_a_web_based_coding_tool_with_automatic_feedback_on_students__performance_and_perceptions__7_.pdf',
    // REVISAR :
    resumen: '1puXRrkFnu0WPIHKymnop10Zy1jG8hIFDZmERJ1rDvnw',
    citas: [
      {id:'Codecademy', n:2, desc:'A les docentes les cuesta adoptar una nueva herramienta hasta que su utilidad sea demostrada'},
      {id:'eDataMiningNLearningAnalitics', n:8, desc:['La importancia de experimentar en varios cursos a la vez al probar una herramienta','Uso de entornos para identificar estudiantes en riesgo de abandono']},
      {id:'AskElle2', n:6, desc:'Herramienta AskElle'},
      {id:'AskElle1', n:7, desc:'Herramienta AskElle'},
      {id:'TAM', n:3, desc:'Modelo TAM para evaluar aceptación de una herramienta'}
    ]
  },
  'eDataMiningNLearningAnalitics':{
    nombre: "Educational Data Mining and Learning Analytics in Programming",
    año: 2015,
    autores: [{A:"Ihantola",N:"Petri"},{A:"Vihavainen",N:"Arto"},{A:"Ahadi",N:"Alireza"},{A:"Butler",N:"Matthew"},{A:"Börstler",N:"Jürgen"},{A:"Edwards",N:["Stephen","H"]},{A:"Isohanni",N:"Essi"}],
    en: {C:"ITiCSE_WGR_2015", p:"41-63"}
  },
  'AskElle1':{
    nombre: "An interactive functional programming tutor",
    año: 2012,
    autores: [{A:"Gerdes",N:"Alex"},{A:"Jeuring",N:"Johan"},{A:"Heeren",N:"Bastiaan"}],
    en: {C:"ITiCSE_CONF_2012", p:"250-255"},
    tags: ["Feedback Automático"]
  },
  'AskElle2':{
    nombre: "AskElle: an adaptable programming tutor for haskell giving automated feedback",
    año: 2016,
    autores: [{A:"Gerdes",N:"Alex"},{A:"Heeren",N:"Bastiaan"},{A:"Jeuring",N:"Johan"},{A:["van","Binsbergen"],N:["L","Thomas"]}],
    en: {T:"International Journal of Artificial Intelligence in Education", p:"1-36"},
    tags: ["Feedback Automático"]
  },
  'TAM':{
    nombre: "Overview of the Technology Acceptance Model: Origins, Developments and Future Directions",
    año: 2009,
    autores: [{A:"Chuttur",N:["M","Y"]}],
    en: {T:"Sprouts: Working Papers on Information Systems", v:9, n:37, c:"ACM"}
  },
  'Codecademy':{
    nombre: "Increasing adoption of smart learning content for computer science education",
    año: 2014,
    autores: [{A:"Brusilovsky",N:"Peter"},{A:"Edwards",N:"Stephen"},{A:"Kumar",N:"Amruth"},{A:"Malmi",N:"Lauri"},{A:"Benotti",N:"Luciana"},{A:"Buck",N:"Duane"},{A:"Ihantola",N:"Petri"},{A:"Prince",N:"Rikki"},{A:"Sirkiä",N:"Teemu"},{A:"Sosnovsky",N:"Sergey"},{A:"Urquiza",N:"Jaime"},{A:"Vihavainen",N:"Arto"},{A:"Wollowski",N:"Michael"}],
    en: {C:"ITiCSE_WGR_2014", p:"31-57"}
  },
  'learning2Teach':{
    nombre: "Teachers' knowledge and learning to teach",
    año: 1990,
    autores: [{A:"Carter",N:"Kathy"}],
    en: {T:"Handbook of research on teacher education", p:"291-310"}
  },
  'CSinElementary':{
    nombre: "Computer science outreach in an elementary school",
    año: 2009,
    autores: [{A:"Lambert",N:"Lynn"},{A:"Guiffre",N:"Heather"}],
    en: {C:"CSinCollege_24_3", v:24, n:3, p:"118-124"},
    tags: ["Primaria"]
  },
  'CSUnpluggedInHighSchool':{
    nombre: "Teaching CS unplugged in the high school (with limited success)",
    año: 2011,
    autores: [{A:"Feaster",N:"Yvon"},{A:"Segars",N:"Luke"},{A:"Wahba",N:["Sally","K"]},{A:"Hallstrom",N:["Jason","O"]}],
    en: {C:"ITiCSE_CONF_2011", p:"248-252"},
    tags: ["Unplugged","Secundaria"]
  },
  'Shin2023':{
    nombre: "The Effects of Worked-Out Example and Metacognitive Scaffolding on Problem-Solving Programming",
    año: 2023,
    autores: [{A:"Shin",N:"Yoonhee"},{A:"Jung",N:"Jaewon"},{A:"Zumbach",N:"Joerg"},{A:"Yi",N:"Eunseon"}],
    en: {C:"EducCompRes_61_6", p:"1312-1331"},
    doi: "10.1177/07356331231174454",
    web: "doi",
    tags: ["Problemas"]
  },
  'Ritchhart2014':{
    nombre: "Hacer visible el pensamiento",
    año: 2014,
    autores: [{A:"Ritchhart",N:"R"},{A:"Church",N:"M"},{A:"Morrison",N:"K"}],
    editorial:"Ciudad Autónoma de La Plata: Paidós"
  },
  'Pozo2014':{
    nombre: "Psicología del Aprendizaje Humano: Adquisición de conocimiento y cambio personal",
    año: 2014,
    autores: [{A:"Pozo",N:"J"}],
    editorial:"Madrid: Morata"
  },
  'BenDavid2013':{
    nombre: "Teachers' voices on integrating metacognition into science education",
    año: 2013,
    autores: [{A:"Ben-David",N:"A"},{A:"Orion",N:"N"}],
    en:{T:"International Journal of Science Education", v:35, n:18, p:"3161-3193"},
    tags: ["Ciencia"]
  },
  'Nelson1990':{
    nombre: "Metamemory: A theoretical framework and new findings",
    año: 1990,
    autores: [{A:"Nelson",N:["T","O"]}],
    en:{T:"Psychology of learning and motivation", p:"125-173", c:"Academic Press"}
  },
  'Rhodes2016':{
    nombre: "Judgments of learning: Methods, data, and theory",
    año: 2016,
    autores: [{A:"Rhodes",N:["M","G"]}],
    en:{T:"The Oxford handbook of metamemory", v:1, p:"65-80"}
  },
  'Torres2024':{
    nombre: "The Development and Validation of the Questionnaire to Characterize Learning Strategies in Computer Programming (CEAPC)",
    año: 2024,
    autores: [{A:["Torres","Jiménez"],N:"S"},{A:"Ramírez-Echeverry",N:["J","J"]},{A:"Restrepo-Calle",N:"F"}],
    en:{C:"EducCompRes_61_8", p:"103-138"}
  },
  'Braun2013':{
    nombre: "Successful qualitative research: A practical guide for beginners",
    año: 2013,
    autores: [{A:"Braun",N:"V"},{A:"Clarke",N:"V"}],
    editorial:"Los Ángeles: Sage"
  },
  'Perez2020':{
    nombre: "Actividades para fomentar la metacognición en las clases de biología",
    año: 2020,
    autores: [{A:"Pérez",N:"Gastón"},{A:["González","Galli"],N:"Leonardo"}],
    en: {T:"Tecné, Episteme y Didaxis", v:47, p:"235-249"},
    doi: "10.17227/ted.num47-7970",
    web: "doi"
  },
  'Perez2024':{
    nombre: "Metacognition and Self-Regulation in Science Learning",
    año: 2024,
    autores: [{A:"Pérez",N:"Gastón"},{A:["González","Galli"],N:"Leonardo"}],
    en: {T:"Rethinking Science Education in Latin-America", p:"291-308", editores:"Marzabal, A. y Merino C.", editorial:"Springer"},
    tags: ["Ciencia"]
  },
  'Rosa2022':{
    nombre: "Cognição, linguagem e docência: aportes teóricos",
    año: 2022,
    autores: [{A:["da","Rosa"],N:["Cleci","T","Werner"]},{A:"Darroz",N:["Luiz","Marcelo"]}],
    editorial:"Brasil: Ilustração"
  },
  'UnpluggedOnCSView':{
    nombre: "The effect of CS unplugged on middle-school students' views of CS",
    año: 2009,
    autores: [{A:"Taub",N:"Rivka"},{A:"Ben-Ari",N:"Mordechai"},{A:"Armoni",N:"Michal"}],
    en: {C:"SIGCSEBull_41_3", p:"99-103"},
    tags: ["Unplugged","Middle School"]
  },
  'teachersPerspective':{
    nombre: "Teachers' perspectives on successful strategies for teaching Computing in school",
    año: 2015,
    autores: [{A:"Sentance",N:"Sue"},{A:"Csizmadia",N:"Andrew"}],
    en: "IFIP TCS 2015."
  },
  'HelloRuby':{
    nombre: "Hello Ruby: adventures in coding",
    año: 2015,
    autores: [{A:"Liukas",N:"Linda"}],
    editorial: "Feiwel & Friends"
  },
  'codingCardGame':{
    nombre: "BRINGING AN UNPLUGGED CODING CARD GAME TO AUGMENTED REALITY",
    año: 2017,
    autores: [{A:"Klopfenstein",N:"Lorenz"},{A:"Fedosyeyev",N:"Andiy"},{A:"Bogliolo",N:"Alessandro"}],
    en: "9800-9805",
    doi: '10.21125/inted.2017.2327',
    tags: ["Unplugged"]
  },
  'codeMaster':{
    nombre: "Code Master Programming Logic Game",
    año: 2015,
    autores: [{A:"Engelberg",N:"Mark"}],
    en: "Thinkfun Inc",
    tags: ["Unplugged"]
  },
  'Alice':{
    nombre: "Alice: a 3-d tool for introductory programming concepts",
    año: 2000,
    autores: [{A:"Cooper",N:"Stephen"},{A:"Dann",N:"Wanda"},{A:"Pausch",N:"Randy"},{A:["Moreno","León"],N:"Jesús"},{A:"Casali",N:"Ana"},{A:"Barone",N:"Dante"}],
    en: {C:"CSinCollege_15_4", p:"107-116"},
    url: 'https://dl.acm.org/doi/pdf/10.5555/364133.364161',
    // REVISAR :
    resumen: '10c8t9_WILFTnDJEYTqg2LQwX7L97dAZpqAD0rl1V7aw',
    citas: [
      {id:'ConstructMechanisms', n:1, desc:'La dificultad de programar es "poner las piezas juntas": entender qué construcciones usar y cómo unirlas'}
    ]
  },
  'ConstructMechanisms':{
    nombre: "Learning to Program = Learning to Construct Mechanisms and Explanations",
    año: 1986,
    autores: [{A:"Soloway",N:["E","M"]}],
    en: {T:"ACMComm 29 ?", p:"850-858"}
  },
  'Robots4Kids':{
    nombre: "Robots for kids: exploring new technologies for learning",
    año: 2000,
    autores: [{A:"Druin",N:"Allison"},{A:"Hendler",N:["James","A"]}],
    editorial: "Morgan Kaufmann",
    tags: ["Robótica"]
  },
  '8yoLearnCode':{
    nombre: "Should your 8-year-old learn coding?",
    año: 2014,
    autores: [{A:"Duncan",N:"Caitlin"},{A:"Bell",N:"Tim"},{A:"Tanimoto",N:"Steve"}],
    en: {C:"WiPSCE_2014", p:"60-69"},
    url: 'https://dl.acm.org/doi/pdf/10.1145/2670757.2670774',
    // REVISAR :
    resumen: '1DYXsboueiQ7M-lVzxt6gDgbH7iZ7BEKLhmt85NjRPCE',
    citas: [
      {id:'NoviceProgEnv', n:9, desc:['Revisión de entornos para principiantes','Es muy difícil evaluar herramientas']},
      {id:'Mindstorms', n:25, desc:'Cualquiera puede programar con tiempo, buenas condiciones y computadoras poderosas'},
      {id:'Smalltalk', n:15, desc:'El hacker phenomenon: para una pequeña proporción de les estudiantes es natural lo que aprenden'},
      {id:'ProgramOrProgrammed', n:29, desc:'Critica que se enseña a usar programas pero no a crearlos'},
      {id:'ReadTraceWrite', n:17, desc:'La habilidad de escribir código se correlaciona con la habilidad de leerlo'},
      {id:'CodeClubUK', n:31, desc:'Experiencia con códigos prearmados: les fue bien siguiendo las guías pero les costaba armar códigos de cero y no desarrollaron habilidad de debuggear'},
      {id:'CSinNZ', n:3, desc:'Es posible desarrollar las habilidades de diseñar (analizar el problema y pensar una solución) y de “codear” (escribir el código) por separado'},
      {id:'habitsInScratch', n:20, desc:'El desarrollo con Scratch es siempre bottom up y muy granular (muchos scripts chiquitos)'},
      {id:'ImproveIntroScratch', n:14, desc:'Quienes aprenden con Scratch siguen usándolo'},
      {id:'CSwithAlice', n:33, desc:'Con Alice mostraron dominar algunos conceptos de programación pero los más abstractos no'},
      {id:'PsycoChild', n:26, desc:'Cuatro etapas del desarrollo'},
      {id:'scratchJr', n:7, desc:'Algunos conceptos de programación se pueden aprender entre los 5 y los 7 años'},
      {id:'RobtosKinder', n:16, desc:'Algunos conceptos de programación se pueden aprender entre los 5 y los 7 años'},
      {id:'CompThinkPrim', n:30, desc:'El modelo "Progression of Early Computational Thinking" (PECT) que asigna edades a distintos patrones de Scratch'},
      {id:'WomenInComp', n:19, desc:'La edad ~12 es crítica para incentivar el interés por las CC'},
      {id:'WhoWantsMath', n:28, desc:['Balance entre generar interés y adquirir habilidades (no sirve priorizar el segundo) para que se anoten en CS','Las aspiraciones profesionales aparecen antes de la secundaria']},
      {id:'SecondLangPeriod', n:13, desc:'Es más difícil aprender nuevos idiomas después de la pubertad'},
      {id:'Scratch', n:27, desc:'Piso bajo, techo alto y paredes anchas'},
      {id:'TeachingWithScratchAndAlice', n:32, desc:'Los entornos de mundo abierto pueden ser efectivos con guía docente'},
      {id:'CurriculumNotEnough', n:8, desc:'No alcanza con tener buenas herramientas. Les docentes tienen que ser capaces'},
      {id:'learningWithScratch', n:21, desc:'Scratch es adecuado pero sólo con la guía correcta'},
      {id:'CompThinkElemNSec', n:34, desc:'Cursos con docentes con y sin capacitación. El segundo grupo malinterpretó qué y cómo enseñar'},
      {id:'HighSchoolCSTeacher', n:24, desc:'La importancia de que les docentes estén capacitades'},
      {id:'changeVariables', n:18, desc:'Dos grupos de 12 a 15 años con Scratch. Uno expositivo y el otro práctico. El segundo grupo mostró más aptitudes positivas'},
      {id:'CSSecondary', n:12, desc:'Modelo Darmstadt: consideraciones para enseñar programación a niñes'}
    ]
  },
  'CSSecondary':{
    nombre: "Computer science/informatics in secondary education",
    año: 2011,
    autores: [{A:"Hubwieser", N:"P"},{A:"Armoni", N:"M"},{A:"Brinda", N:"T"},{A:"Dagiene", N:"V"},{A:"Diethelm", N:"I"},{A:"Giannakos", N:["M","N"]},{A:"Knobelsdorf", N:"M"},{A:"Magenheim", N:"J"},{A:"Mittermeir", N:"R"},{A:"Schubert", N:"S"}],
    en: {T:"Proc. 16th annual conference reports on Innovation and technology in computer science education-working group reports", p:"19-38", c:"ACM"},
    tags: ["Secundaria"]
  },
  'changeVariables':{
    nombre: "Could you help me to change the variables? Comparing instruction to encouragement for teaching programming",
    año: 2013,
    autores: [{A:"Makris", N:"D"},{A:"Euaggelopoulos", N:"K"},{A:"Chorianopoulos", N:"K"},{A:"Giannakos", N:["M","N"]}],
    en: {C:"WiPSCE_2013", p:"79-82"}
  },
  'HighSchoolCSTeacher':{
    nombre: "Who AM I? Understanding High School Computer Science Teachers' Professional Identity",
    año: 2012,
    autores: [{A:"Ni", N:"L"},{A:"Guzdial", N:"M"}],
    en: {C:"SIGCSE_2012", p:"499-504"}
  },
  'CompThinkElemNSec':{
    nombre: "Computational Thinking in Elementary and Secondary Teacher Educ.",
    año: 2014,
    autores: [{A:"Yadav", N:"A"},{A:"Mayfield", N:"C"},{A:"Zhou", N:"N"},{A:"Hambrusch", N:"S"},{A:"Korb", N:["J","T"]}],
    en: {T:"ACM Trans. Computing Educ", n:14, v:1, p:"1-16"},
    tags: ["PC","Primaria","Secundaria"]
  },
  'CurriculumNotEnough':{
    nombre: "Curriculum is Not Enough: The Educational Theory and Research Foundation of the Exploring Computer Science Professional Development Model",
    año: 2014,
    autores: [{A:"Goode", N:"J"},{A:"Margolis", N:"J"},{A:"Chapman", N:"G"}],
    en: {C:"SIGCSE_2014", p:"493-498"}
  },
  'TeachingWithScratchAndAlice':{
    nombre: "Teaching Computer Science Concepts in Scratch and Alice",
    año: 2010,
    autores: [{A:"Ward", N:"B"},{A:"Bell", N:"T"},{A:"Marghitu", N:"D"},{A:"Lambert", N:"L"}],
    en: {C:"CSinCollege_26_2", p:"173-180"}
  },
  'SecondLangPeriod':{
    nombre: "Critical period effects in second language learning: The influence of maturational state on the acquisition of English as a second language",
    año: 1989,
    autores: [{A:"Johnson", N:["J","S"]},{A:"Newport", N:["E","L"]}],
    en: {T:"Cognitive Psychology", n:21, v:1, p:"60-99"}
  },
  'WhoWantsMath':{
    nombre: "Who wants to have a career in science or math? exploring adolescents' future aspirations by gender and race/ethnicity",
    año: 2011,
    autores: [{A:["Riegle","Crumb"],N:"C"},{A:"Moore",N:"C"},{A:["Ramos","Wada"],N:"A"}],
    en: {T:"Science Educ.", n:95, v:3, p:"458-476"},
    tags: ["Ciencia"]
  },
  'Margolis2002':{dup: 'WomenInComp', año:2002},
  'WomenInComp':{
    nombre: "Unlocking the clubhouse: Women in computing",
    año: 2003,
    autores: [{A:"Margolis",N:"Jane"},{A:"Fisher",N:"Allan"}],
    editorial: "MIT press, Cambridge, MA."
  },
  'RobtosKinder':{
    nombre: "Programming in a robotics context in the kindergarten classroom: The impact on sequencing skills",
    año: 2012,
    autores: [{A:"Kazakoff",N:"E"},{A:"Bers",N:"M"}],
    en: {T:"Journal of Educational Multimedia and Hypermedia", n:21, v:4, p:"371-391"},
    tags: ["Robótica","Kinder"]
  },
  'PsycoChild':{
    nombre: "The psychology of the child",
    año: 1969,
    autores: [{A:"Piaget",N:"J"},{A:"Inhelder",N:"B"}],
    editorial: "Basic Books"
  },
  'CSwithAlice':{
    nombre: "Children Learning Computer Science Concepts via Alice Game-programming",
    año: 2012,
    autores: [{A:"Werner",N:"L"},{A:"Campe",N:"S"},{A:"Denner",N:"J"}],
    en:{C:"SIGCSE_2012", l:"New York, NY, USA", p:"427-432"},
    url: 'https://dl.acm.org/doi/pdf/10.1145/2157136.2157263',
    // REVISAR :
    resumen: '1rsrETUcV5wn65k9CS6l7AbLPVQtliN354MHtPmHVN9M'
  },
  'ImproveIntroScratch':{
    nombre: "Improving introductory programming with Scratch?",
    año: 2011,
    autores: [{A:"Kaucic",N:"B"},{A:"Asic",N:"T"}],
    en:{T:"Proc. 34th Int'l. Convention MIPRO", p:"1095-1100"}
  },
  'CSinNZ':{
    nombre: "A case study of the Introduction of Computer Science in NZ schools",
    año: 2014,
    autores: [{A:"Bell",N:"T"},{A:"Andreae",N:"P"},{A:"Robins",N:"A"}],
    en:"ACM Trans. Computing Educ. (TOCE)"
  },
  'CodeClubUK':{
    nombre: "Code club: Bringing programming to uk primary schools through scratch",
    año: 2014,
    autores: [{A:"Smith",N:"N"},{A:"Sutcliffe",N:"C"},{A:"Sandvik",N:"L"}],
    en:{C:"SIGCSE_2014", p:"517-522"}
  },
  'ReadTraceWrite':{
    nombre: "Relationships between reading, tracing and writing skills in introductory programming",
    año: 2008,
    autores: [{A:"Lopez",N:"M"},{A:"Whalley",N:"J"},{A:"Robbins",N:"P"},{A:"Lister",N:"R"}],
    en:{C:"ICER_WkSp_2008", p:"101-112"}
  },
  'ProgramOrProgrammed':{
    nombre: "Program or be programmed: Ten commands for a digital age",
    año: 2010,
    autores: [{A:"Rushkoff",N:"D"}],
    editorial: "Or Books"
  },
  'Smalltalk':{
    nombre: "The Early History of Smalltalk",
    año: 2005,
    autores: [{A:"Kay",N:["Alan","C"]}],
    en: {T:"The Second ACM SIGPLAN Conf. History of Programming Languages, HOPL-II", p:"69-95", l:"New York, NY, USA", f:{a:1993}, c:"ACM"},
    tags: ["Historia"],
    // REVISAR :
    drive: '19_6r9_Njx0Ys0kOTn5CmRPw0fLY-86g9',
    // REVISAR :
    resumen: '1Kfx3eWW2glPTEdmPe7TiB_wKF5yjMTmAC1AEyAf0B4c'
  },
  'scratchJr':{
    nombre: "Designing ScratchJr: support for early childhood learning through computer programming",
    año: 2013,
    autores: [{A:"Flannery",N:["Louise","P"]},{A:"Silverman",N:"Brian"},{A:"Kazakoff",N:["Elizabeth","R"]},{A:["Umaschi","Bers"],N:"Marina"},{A:"Bontá",N:"Paula"},{A:"Resnick",N:"Mitchel"}],
    en: {C:"IDC_2013", p:"1-10"},
    url: "https://typeset.io/pdf/designing-scratchjr-support-for-early-childhood-learning-2z8tixmbys.pdf"
  },
  'Blockly':{
    nombre: "Blockly: A visual programming editor",
    año: 2013,
    autores: "N Fraser et al.",
    tags: ["Bloques"]
  },
  'BlocklyG':{
    nombre: "Blockly",
    año: 2013,
    autores: [{A:"Fraser",N:"N"}],
    en: "Google",
    tags: ["Bloques"]
  },
  'gameJams':{
    nombre: "Understanding the benefits of game jams: Exploring the potential for engaging young learners in stem",
    año: 2016,
    autores: [{A:"Fowler",N:"Allan"},{A:"Pirker",N:"Johanna"},{A:"Pollock",N:"Ian"},{A:"Campagnola de Paula",N:"Bruno"},{A:"Echeveste",N:["Maria","Emilia"]},{A:"Gómez",N:["Marcos","Javier"]}],
    en: {C:"ITiCSE_WGR_2016", p:"119-135"}
  },
  'tmu2018':{
    nombre: "Tmu system for slam2018",
    año: 2018,
    autores: [{A:"Kaneko",N:"Masahiro"},{A:"Kajiwara",N:"Tomoyuki"},{A:"Komachi",N:"Mamoru"}],
    en: {T:"Proceedings of the Thirteenth Workshop on Innovative Use of NLP for Building Educational Applications", p:"365-369"}
  },
  'UNCDuino1':{
    nombre: "A Comparison of Preschool and Elementary School Children Learning Computer Science Concepts Through a Multilanguage Robot Programming Platform",
    año: 2015,
    autores: [{A:"Martinez",N:"Cecilia"},{A:"Gomez",N:"Marcos"},{A:"Benotti",N:"Luciana"}],
    en: {C:"ITiCSE_CONF_2015", p:"159-164"},
    isbn: '9781450328333',
    tags: ["Robótica","Preschool","Primaria"]
  },
  'teacherProffesionalDev':{
    nombre: "Lessons learned on computer science teachers professional development",
    año: 2016,
    autores: [{A:"Martinez",N:["María","Cecilia"]},{A:"Gomez",N:["Marcos","Javier"]},{A:"Moresi",N:"Marco"},{A:"Benotti",N:"Luciana"}],
    en: {C:"ITiCSE_CONF_2016", p:"77-82"}
  },
  'Martinez2015': {dup: 'Representaciones'},
  'Representaciones':{
    nombre: "Representaciones de estudiantes de primaria y secundaria sobre las ciencias de la computación y su oficio",
    año: 2015,
    autores: [{A:"Martinez",N:["María","Cecilia"]},{A:"Echeveste",N:["María","Emilia"]}],
    en: {C:"EducADist_46"},
    tags: ["Primaria","Secundaria"],
    url: 'https://revistas.um.es/red/article/view/240241/182961',
    // REVISAR :
    resumen: '1KMFYKN-tZqek7qHeZz7nrlAH0ckHBafh2Ss29RXAJh8',
    citas: [
      {id:'BrechaDigital', desc:'Necesidad social de cerrar la brecha digital'},
      {id:'NativosDigitalesOrfandad', desc:['Acceso a tecnología según clase social','3 niveles de la brecha digital']},
      {id:'FalaciaNativoDigital', desc:'La categoría de Nativo Digital'},
        {id:'(Benitez Larghi, 2013)', desc:'3 niveles de la brecha digital'},
      {id:'AlfabetizacionDigital', desc:'Justificación de por qué enseñar a programar'},
      {id:'DroppingCS', desc:'Factores claves en la selección de carreras relacionadas con la computación'},
      {id:'SystemsCareerChoices', desc:'Factores claves en la selección de carreras relacionadas con la computación'},
      {id:'CompCurr2005', desc:'Definición de Ciencias de la Computación'},
      {id:'EnseniarAprenderInformatica', desc:'Historia de la enseñanza de las CC en Argentina (paradigma técnico-operativo y paradigma utilitario)'},
      {id:'Chatbot1', desc:'Curso de programación aumentó el interés por la disciplina'},
      {id:'UNCDuino1', desc:'Curso de programación permitió que se apropien de conceptos centrales'},
      {id:'rolComunidades', desc:'Percepción de que la programación es reservada para gente particular'}
    ]
  },
  'rolComunidades':{
    nombre: "El rol de las comunidades de aprendizaje en la construcción de una visión común para la enseñanza de computación en las escuelas",
    año: 2014,
    autores: [{A:"Martínez",N:["María","Cecilia"]},{A:"Echeveste",N:["María","Emilia"]}],
    en: {T:"Revista Iberoamericana de Investigación Educativa", n:65}
  },
  'EnseniarAprenderInformatica':{
    nombre: "Enseñar y aprender con informática/ enseñar y aprender informática. Medios informáticos en la escuela argentina",
    año: 2007,
    autores: [{A:"Levis",N:"D"}],
    editorial: "La Plata: Prometeo"
  },
  'SystemsCareerChoices':{
    nombre: "More than a bumper sticker: The factors influencing information systems career choices",
    año: 2009,
    autores: [{A:"Scott",N:"Christopher"},{A:"Fuller",N:["Mark","A"]},{A:"MacIndoe",N:["Kimberly","M"]},{A:"Joshi",N:["K","D"]}],
    en: {T:"Communications of theAssociation for Information Systems", n:24, v:1, p:2}
  },
  'DroppingCS':{
    nombre: "Dropping CS enrollments: or the emperor's new clothes?",
    año: 2007,
    autores: [{A:"Manaris",N:"B"}],
    en: {T:"SIGCSEBull_39_4", p:"6-10"}
  },
  'AlfabetizacionDigital':{
    nombre: "Alfabetización digital: las fronteras del aprendizaje y el control de la Información",
    año: 2006,
    autores: [{A:"Busaniche",N:"Beatriz"}],
    url: 'http://www.bea.org.ar/wp-content/uploads/2006/10/alfabetizaciondigital.html'
  },
  'FalaciaNativoDigital':{
    nombre: "La Falacia del Nativo Digital",
    año: 2015,
    autores: "{European Computing Driver Licence Foundation}"
  },
  'NativosDigitalesOrfandad':{
    nombre: "La orfandad de los nativos digitales",
    año: 2005,
    autores: [{A:"Morales",N:"Susana"},{A:"Loyola",N:["María","Inés"]}],
    en: "1er Encuentro sobre Juventud. Medios de Comunicación e Industrias Culturales",
    url: 'http://www.perio.unlp.edu.ar/observatoriodejovenes/sites/perio.unlp.edu.ar.observatoriodejovenes/files/morales.pdf'
  },
  'BrechaDigital':{
    nombre: "La brecha digital",
    año: 2005,
    autores: [{A:"Camacho",N:"K"}],
    en: {T:"Palabras en juego: Enfoques Multiculturales sobre las Sociedades de la Información", autores:[{A:"Ambrosi",N:"A"},{A:"Peugeot",N:"V",A:"Pimienta",N:"D"}], editorial:"París: C & F Éditions"}
  },
  'effectivePD':{
    nombre: "What makes PD effective? Results from a national sample of teachers",
    año: 2001,
    autores: [{A:"Garet",N:["Michael","S"]},{A:"Porter",N:["Andrew","C"]},{A:"Desimone",N:"Laura"},{A:"Birman",N:["Beatrice","F"]},{A:["Suk","Yoon"],N:"Kwang"}],
    en: {T:"American educational research journal", n:38, v:4, p:"915-945"}
  },
  'zeroShot':{
    nombre: "Zero shot learning for code education: Rubric sampling with deep learning inference",
    año: 2019,
    autores: [{A:"Wu",N:"Mike"},{A:"Mosse",N:"Milan"},{A:"Goodman",N:"Noah"},{A:"Piech",N:"Chris"}],
    en: {T:"Proceedings of the AAAI Conference on Artificial Intelligence", v:33, p:"782-790"}
  },
  'SecondLanguage':{
    nombre: "Second language acquisition modeling",
    año: 2018,
    autores: [{A:"Settles",N:"Burr"},{A:"Brust",N:"Chris"},{A:"Gustafson",N:"Erin"},{A:"Hagiwara",N:"Masato"},{A:"Madnani",N:"Nitin"}],
    en: {T:"Proceedings of the thirteenth workshop on innovative use of NLP for building educational applications", p:"56-65", l:"New Orleans, Louisiana", f:{m:6, a:2018}, c:" Association for Computational Linguistics"}
  },
  'teachersTech':{
    nombre: "Tracing teachers' use of technology in a laptop computer school: The interplay of teacher beliefs, social dynamics, and institutional culture",
    año: 2002,
    autores: [{A:"Windschitl",N:"Mark"},{A:"Sahl",N:"Kurt"}],
    en: {T:"American educational research journal", v:39, n:1, p:"165-205"}
  },
  'Church1932':{
    nombre: "A Set of Postulates for the Foundation of Logic (Part I)",
    año: 1932,
    autores: [{A:"Church",N:"Alonzo"}],
    en: {T:"Annals of Mathematics", v:33, n:2, p:"346-366"}
  },
  'Church1933':{
    nombre: "A Set of Postulates for the Foundation of Logic (Part II)",
    año: 1933,
    autores: [{A:"Church",N:"Alonzo"}],
    en: {T:"Annals of Mathematics", v:34, n:4, p:"839-864"}
  },
  'PilasBloques':{
    nombre: "Pilas Bloques: A scenario-based children learning platform",
    año: 2017,
    autores: [{A:"Sanzo",N:"Alfredo"},{A:"Schapachnik",N:"Fernando"},{A:"Factorovich",N:"Pablo"},{A:["Sawady","O'Connor"],N:"Federico"}],
    en: {C:"LACLO_2017", p:"1-6"},
    citas: [
      {id:'objetivosEducativos', n:2, desc:'Objetivos pedagógidos de PilasBloques (abstracción, pensamiento crítico, ...)'},
      {id:'basesConceptuales', n:3, desc:'Trabajo en el que se basó la estrategia pedagógica de PialsBloques'},
      {id:'Scratch', n:5, desc:'Herramienta Scratch'},
      {id:'Blockly', n:6, desc:['Programación por bloques','Herramienta Blockly']},
      {id:'ScratchVsAI2', n:7, desc:'Review de otros entornos para enseñar a programar'},
      {id:'AliceGreenfootScratch', n:8, desc:'Review de otros entornos para enseñar a programar'},
      {id:'Alice3', n:9, desc:'Herramienta Alice'},
      {id:'Lightbot', n:10, desc:'Herramienta Lightbot'},
      {id:'CodeOrg1', n:11, desc:'Herramienta Code.org'},
      {id:'StudentEngagement', n:12, desc:'Definición de "engagement"'},
      {id:'LogoVsScratch', n:13, desc:'Experiencia que mide interés de estudiantes por aprender a programar'},
      {id:'feedbackGen', n:15, desc:'Análisis de código para feedback automático'}
    ]
  },
  'Gomez2026': {
    nombre: "Formación docente innovadora en programación desenchufada: impacto y resultados de una intervención en Nivel Inicial",
    año: 2026,
    autores: [{A:"Gómez",N:"Marcos"},{A:"Martinez",N:"Cecilia"},{A:"Roggi",N:"Inés"},{A:"Gonzalez",N:"Rocío"},{A:["López","Alvas"],N:"Diana"}],
    en: {T:"55 Jornadas Argentinas de Informática (JAIIO), 10-13 de agosto de 2026, La Plata, Argentina", v:12, n:8, p:"214-228"},
    web: "https://revistas.unlp.edu.ar/JAIIO/article/view/22361/23984"
  },
  'Anvik2019':{
    nombre: "Program Wars: A Card Game for Learning Programming and Cybersecurity Concepts",
    año: 2019,
    autores: [{A:"Anvik",N:"John"},{A:"Cote",N:"Vincent"},{A:"Riehl",N:"Jace"}],
    en: {T:"Proceedings of the 50th ACM Technical Symposium on Computer Science Education", p:"393-399", editorial:"Association for Computing Machinery"},
    isbn: "9781450358903",
    doi: "10.1145/3287324.3287496",
    web: "doi"
  },
  'Bayeck2020':{
    nombre: "Examining Board Gameplay and Learning: A Multidisciplinary Review of Recent Research",
    año: 2020,
    autores: [{A:"Bayeck",N:["Rebecca","Yvonne"]}],
    en: {T:"Simul. Gaming", v:51, n:4, p:"411-431", editorial:"Sage Publications, Inc."},
    issn: "1046-8781",
    doi: "10.1177/1046878119901286",
    web: "doi"
  },
  'Dicheva2015':{
    nombre: "Gamification in Education: A Systematic Mapping Study",
    año: 2015,
    autores: [{A:"Dicheva",N:"Darina"},{A:"Dichev",N:"Christo"},{A:"Agre",N:"Gennady"},{A:"Angelova",N:"Galia"}],
    en: {T:"Journal of Educational Technology & Society", v:18, n:3, p:"75-88", editorial:"International Forum of Educational Technology & Society"},
    issn: "11763647, 14364522",
    web: "http://www.jstor.org/stable/jeductechsoci.18.3.75"
  },
  'Gomez2025':{
    nombre: "El impacto de un juego de mesa para introducir conceptos fundamentales de programación en nivel inicial",
    año: 2025,
    autores: [{A:"Gomez",N:["Marcos","J"]},{A:"Gonzalez",N:"Rocío"},{A:"López Alvas",N:"Diana"},{A:"Roggi",N:"Inés"},{A:"Martinez",N:"Cecilia"}],
    en: {T:"JAIIO, Jornadas Argentinas de Informática", v:11, n:8, p:"80-93"},
    web: "https://revistas.unlp.edu.ar/JAIIO/article/view/19935"
  },
  'Hamari2014':{
    nombre: "Does Gamification Work? -- A Literature Review of Empirical Studies on Gamification",
    año: 2014,
    autores: [{A:"Hamari",N:"Juho"},{A:"Koivisto",N:"Jonna"},{A:"Sarsa",N:"Harri"}],
    en: {T:"2014 47th Hawaii International Conference on System Sciences", p:"3025-3034"},
    doi: "10.1109/HICSS.2014.377"
  },
  'Huang2020':{
    nombre: "The design and implementation of “unplugged” game-based learning in computing education",
    año: 2020,
    autores: [{A:"Huang",N:"Wendy"},{A:"Batura",N:"Aditya"},{A:"Seah",N:["Tat","Leong"]}],
    editorial: "SocArXiv",
    doi: "10.31235/osf.io/ykq82",
    web: "osf.io/preprints/socarxiv/ykq82_v1"
  },
  'LiKangas2024':{
    nombre: "A systematic literature review of playful learning in primary education: teachers’ pedagogical activities",
    año: 2026,
    autores: [{A:"Li",N:"Xiaoyan"},{A:"Kangas",N:"Marjaana"}],
    en: {T:"Education 3-13", v:54, n:7, p:"1549-1564", editorial:"Routledge"},
    doi: "10.1080/03004279.2024.2416954",
    web: "doi"
  },
  'LopezRosenfeld2021':{
    nombre: "Exactas Programa: llevando la programación a cada rincón de la ciencia",
    año: 2021,
    autores: [{A:"López-Rosenfeld",N:"Matías"},{A:"Mocskos",N:"Esteban"},{A:["Gonzalez","Lebrero"],N:"Mariano"},{A:"Crespo",N:"José"},{A:"Arrar",N:"Mehrnoosh"},{A:"Caridi",N:"Inés"},{A:"Sued",N:"Mariela"}],
    en: {T:"SADIO Electronic Journal of Informatics and Operations Research", v:20, n:1, p:"56-76"},
    web: "https://revistas.unlp.edu.ar/ejs/article/view/17647"
  },
  'Menon2019':{
    nombre: "Computational thinking development and assessment through tabletop escape games",
    año: 2019,
    autores: [{A:"Menon",N:"Divya"},{A:"Viéville",N:"Thierry"},{A:"Romero",N:"Margarida"}],
    en: {T:"Int. J. Serious Games", v:6, p:"3-18"},
    web: "https://api.semanticscholar.org/CorpusID:211137733"
  },
  'Naz2021':{
    nombre: "The Starter Activity of the Lesson; Considerable Categories and Dynamics",
    año: 2021,
    autores: [{A:"Naz",N:"Anjum"},{A:"Nasreen",N:"Abida"},{A:"Rashid",N:"Sumaira"}],
    en: {T:"Sir Syed Journal of Education & Social Research (SJESR)", v:4, n:1, p:"350-357"},
    doi: "10.36902/sjesr-vol4-iss1-2021(350-357)",
    web: "https://www.sjesr.org.pk/ojs/index.php/ojs/article/view/609"
  },
  'ParhamMocello2023':{
    nombre: "Putting Computing on the Table: Using Physical Games to Teach Computer Science",
    año: 2023,
    autores: [{A:"Parham-Mocello",N:"Jennifer"},{A:"Erwig",N:"Martin"},{A:"Niess",N:"Margaret"},{A:"Weber",N:"Jason"},{A:"Smith",N:"Madelyn"},{A:"Berliner",N:"Garrett"}],
    en: {T:"Proceedings of the 54th ACM Technical Symposium on Computer Science Education", v:1, p:"444-450", editorial:"Association for Computing Machinery"},
    isbn: "9781450394314",
    doi: "10.1145/3545945.3569883",
    web: "doi"
  },
  'Plass2015':{
    nombre: "Foundations of Game-Based Learning",
    año: 2015,
    autores: [{A:"Plass",N:["Jan","L"]},{A:"Homer",N:["Bruce","D"]},{A:"Kinzer",N:["Charles","K"]}],
    en: {T:"Educational Psychologist", v:50, n:4, p:"258-283", editorial:"Routledge"},
    doi: "10.1080/00461520.2015.1122533",
    web: "https://www.tandfonline.com/doi/abs/10.1080/00461520.2015.1122533"
  },
  'RiberaPuchades2024':{
    nombre: "Desarrollo de habilidades de pensamiento computacional y visualización a través del juego de mesa Colour Code",
    año: 2024,
    autores: [{A:["Ribera","Puchades"],N:["Juan","Miguel"]},{A:["Rotger","García"],N:"Lucía"},{A:["Petro","Balaguer"],N:["Ana","Belén"]}],
    en: {T:"Quadrante", v:33, n:2, p:"244-266"},
    doi: "10.48489/quadrante.36881",
    web: "https://quadrante.apm.pt/article/view/36881"
  },
  'ScireaValente2020':{
    nombre: "Boardgames and Computational Thinking: how to identify games with potential to support CT in the classroom",
    año: 2020,
    autores: [{A:"Scirea",N:"Marco"},{A:"Valente",N:"Andrea"}],
    en: {T:"Proceedings of the 15th International Conference on the Foundations of Digital Games", editorial:"Association for Computing Machinery"},
    isbn: "9781450388078",
    doi: "10.1145/3402942.3409616",
    web: "doi"
  },
  'Singh2007b':{
    nombre: "Learning Computer Programming Using A Board Game-Case Study on C-Jump",
    año: 2007,
    autores: [{A:"Singh",N:"Jaspaljeet"},{A:"Dorairaj",N:"Siva"},{A:"Woods",N:"Peter"}],
    en: {T:"Proceedings of the 10th MMU International Symposium on Information and Communications Technologies"}
  },
  'Sousa2023':{
    nombre: "Playing at the school table: Systematic literature review of board, tabletop, and other analog game-based learning approaches",
    año: 2023,
    autores: [{A:"Sousa",N:"Carla"},{A:"Rye",N:"Sara"},{A:"Sousa",N:"Micael"},{A:"Torres",N:["Pedro","Juan"]},{A:"Perim",N:"Claudilene"},{A:"Mansuklal",N:["Shivani","Atul"]},{A:"Ennami",N:"Firdaous"}],
    en: {T:"Frontiers in Psychology", v:14},
    issn: "1664-1078",
    doi: "10.3389/fpsyg.2023.1160591",
    web: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1160591"
  },
  'YangKopcha2022':{
    nombre: "Developing a Board Game For Beginning Block-Based Programmers",
    año: 2022,
    autores: [{A:"Yang",N:"Dayae"},{A:"Kopcha",N:["Theodore","J"]}],
    en: {T:"International Journal of Designs for Learning", v:13, n:1, p:"35-45"},
    doi: "10.14434/ijdl.v13i1.32211",
    web: "https://scholarworks.iu.edu/journals/index.php/ijdl/article/view/32211"
  },
  'delOlmoMunoz2020':{
    nombre: "Computational Thinking through Unplugged Activities in Early Years of Primary Education",
    año: 2020,
    autores: [{A:"del Olmo-Mu{~n}oz",N:"Javier"},{A:"C{'o}zar-Guti{'e}rrez",N:"Ram{'o}n"},{A:"Gonz{'a}lez-Calero",N:["Jos{'e}","Antonio"]}],
    en: {T:"Computers & Education", v:150, p:"103832"},
    doi: "10.1016/j.compedu.2020.103832"
  },
  'Simari2013':{
    nombre: "Los fundamentos computacionales como parte de las ciencias básicas en las terminales de la disciplina Informática",
    año: 2013,
    en: "VIII Congreso de Tecnología en Educación y Educación en Tecnología",
    autores: [{A:"Simari",N:["Guillermo","Ricardo"]}],
    web: "https://api.semanticscholar.org/CorpusID:170265972"
  },
  'MUzECS':{
    nombre: "A Browser-based IDE for the MUzECS Platform",
    año: 2016,
    autores: [{A:"Hunpatin",N:"Omokolade"},{A:"O'Hare",N:"Casey"},{A:"Thomas",N:"Ryan"},{A:"Brylow",N:"Dennis"}],
    en: {T:"The 22nd International Conference on Distributed Multimedia Systems", p:"112-118"},
    doi: "10.18293/DMS2016-043"
  },
  'Krathwohl2002a':{
    nombre: "A Revision of Bloom's Taxonomy: An Overview",
    año: 2002,
    autores: [{A:"Krathwohl",N:["David","R"]}],
    en: {T:"Theory Into Practice", v:41, n:4, f:{a:2002,m:11}, p:"212-218"},
    issn: "0040-5841",
    doi: "10.1207/s15430421tip4104_2",
    web: "https://www.tandfonline.com/doi/full/10.1207/s15430421tip4104_2"
  },
  'VarelaNieto1994':{
    nombre: "La resolución de problemas en la enseñanza de las ciencias: aspectos didácticos y cognitivos",
    año: 1994,
    autores: [{A:["Varela","Nieto"],N:"Paloma"}],
    school: "Universidad Complutense de Madrid",
    tags: ["Problemas"]
  },
  'BloomTax0':{
    nombre: "Taxonomy of Educational Objectives (2 volumes: The affective domain; The cognitive domain)",
    año: 1964,
    autores: [{A:"Bloom",N:["B","S"]},{A:"Mesia",N:["B","B"]},{A:"Krathwohl",N:["David","R"]}],
    editorial: "David McKay"
  },
  'objetivosEducativos':{
    nombre: "A taxonomy for learning, teaching, and assessing: A revision of Bloom's taxonomy of educational objectives",
    año: 2001,
    autores: [{A:"Anderson",N:["Lorin","W"]},{A:"Krathwohl",N:["David","R"]},{A:"Airasian",N:["Peter","W"]},{A:"Cruikshank",N:["Kathleen","A"]},{A:"Mayer",N:["Richard","E"]},{A:"Pintrich",N:["Paul","R"]},{A:"Raths",N:"R"},{A:"Wittrock",N:["Merlin","C"]}],
    editorial: "Addison Wesley Longman, New York, NY"
  },
  'Pion1981':{
    nombre: "Public Attitudes Toward Science and Technology: What Have the Surveys Told Us?",
    año: 1981,
    autores: [{A:"Pion",N:["Georgine","M"]},{A:"Lipsey",N:["Mark","W"]}],
    en: {T:"Public Opinion Quarterly", v:45, n:3, p:"303-316"},
    issn: "0033-362X",
    doi: "10.1086/268666",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/13045556_Public_Attitudes_Toward_Science_and_Technology_What_Have_the_Surveys_Told_Us"
  },
  'Cundiff2013':{
    nombre: "Do gender-science stereotypes predict science identification and science career aspirations among undergraduate science majors?",
    año: 2013,
    autores: [{A:"Cundiff",N:["Jessica","L"]},{A:"Vescio",N:["Theresa","K"]},{A:"Loken",N:"Eric"},{A:"Lo",N:"Lawrence"}],
    en: {T:"Social Psychology of Education", v:16, n:4},
    doi: "10.1007/s11218-013-9232-8",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/257665340_Do_gender-science_stereotypes_predict_science_identification_and_science_career_aspirations_among_undergraduate_science_majors"
  },
  'Nosek2009':{
    nombre: "National differences in gender-science stereotypes predict national sex differences in science and math achievement",
    año: 2009,
    autores: [{A:"Nosek",N:["Brian","A"]},{A:"Smyth",N:["Frederick","L"]},{A:"Sriram",N:"N."},{A:"Lindner",N:["Nicole","M"]},{A:"Devos",N:"Thierry"},{A:"Ayala",N:"Alfonso"},{A:"Bar-Anan",N:"Yoav"},{A:"Bergh",N:"Robin"},{A:"Cai",N:"Huajian"},{A:"Gonsalkorale",N:"Karen"},{A:"Kesebir",N:"Selin"},{A:"Maliszewski",N:"Norbert"},{A:"Neto",N:"Félix"},{A:"Olli",N:"Eero"},{A:"Park",N:"Jaihyun"},{A:"Schnabel",N:"Konrad"},{A:"Shiomura",N:"Kimihiro"},{A:"Tudor Tulbure",N:"Bogdan"},{A:"Wiers",N:["Reinout","W"]},{A:"Somogyi",N:"Mónika"},{A:"Akrami",N:"Nazar"},{A:"Ekehammar",N:"Bo"},{A:"Vianello",N:"Michelangelo"},{A:"Banaji",N:["Mahzarin","R"]},{A:"Greenwald",N:["Anthony","G"]}],
    en: {T:"Proceedings of the National Academy of Sciences", v:106, n:26, p:"10593-10597"},
    doi: "10.1073/pnas.0809921106",
    web: "https://www.pnas.org/doi/abs/10.1073/pnas.0809921106",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/26314332_National_differences_in_gender-science_stereotypes_predict_national_sex_differences_in_science_and_math_achievement"
  },
  'Schinske2015':{
    nombre: "Uncovering Scientist Stereotypes and Their Relationships with Student Race and Student Success in a Diverse, Community College Setting",
    año: 2015,
    autores: [{A:"Schinske",N:["Jeffrey","N"]},{A:"Cardenas",N:["Monica","Vaca"]},{A:"Kaliangara",N:"Jahana"}],
    en: {T:"CBE Life Sciences Education", v:14, n:3},
    doi: "10.1187/cbe.14-12-0231",
    web: "doi",
    tags: ["Ciencia"],
    url:"https://www.lifescied.org/doi/pdf/10.1187/cbe.14-12-0231"
  },
  'Weinburgh1995':{
    nombre: "Gender Differences in Student Attitudes Toward Science: A Meta-Analysis of the Literature from 1970 to 1991",
    año: 1995,
    autores: [{A:"Weinburgh",N:"Molly"}],
    en: {T:"Journal of Research in Science Teaching", v:32, n:4, p:"387-398"},
    doi: "10.1002/tea.3660320407",
    tags: ["Ciencia"]
  },
  'Tai2006':{
    nombre: "Factors influencing success in introductory college chemistry",
    año: 2005,
    autores: [{A:"Tai",N:["Robert","H"]},{A:"Sadler",N:["Philip","M"]},{A:"Loehr",N:"John"}],
    en: {T:"Journal of Research in Science Teaching", v:42, n:9, p:"987-1012"},
    doi: "10.1002/tea.20082",
    tags: ["Ciencia"]
  },
  'Trujillo2014':{
    nombre: "Considering the Role of Affect in Learning: Monitoring Students' Self-Efficacy, Sense of Belonging, and Science Identity",
    año: 2014,
    autores: [{A:"Trujillo",N:"Gloriana"},{A:"Tanner",N:"Kimberly"}],
    en: {T:"CBE life sciences education", v:13, n:1, p:"6-15"},
    doi: "10.1187/cbe.13-12-0241",
    tags: ["Ciencia"]
  },
  'Wyer2003':{
    nombre: "Intending to Stay: Images of Scientists, Attitudes Toward Women, and Gender as Influences on Persistence Among Science and Engineering Majors",
    año: 2003,
    autores: [{A:"Wyer",N:"Mary"}],
    en: {T:"Journal of Women and Minorities in Science and Engineering", v:9, n:1, p:"1-16"},
    doi: "10.1615/JWomenMinorScienEng.v9.i1.10",
    tags: ["Ciencia"]
  },
  'Schneider2010':{
    nombre: "Impact of undergraduates' stereotypes of scientists on their intentions to pursue a career in science",
    año: 2010,
    autores: [{A:"Schneider",N:"JS"}],
    school: "North Carolina State University, Raleigh",
    tags: ["Ciencia"]
  },
  'Steele1997':{
    nombre: "A Threat in the Air",
    año: 1997,
    autores: [{A:"Steele",N:["Claude","M"]}],
    en: {T:"American Psychologist", v:52, n:6, p:"613-29"},
    doi: "10.1037/0003-066X.52.6.613"
  },
  'Brickhouse2000':{
    nombre: "What Kind of a Girl Does Science? The Construction of School Science Identities",
    año: 2000,
    autores: [{A:"Brickhouse",N:["Nancy","W"]},{A:"Lowery",N:"Patricia"},{A:"Schultz",N:"Katherine"}],
    en: {T:"Journal of Research in Science Teaching", v:37, n:5, p:"441-458"},
    doi: "10.1002/(SICI)1098-2736(200005)37:5<441::AID-TEA4>3.0.CO;2-3",
    tags: ["Ciencia"]
  },
  'Carlone2004':{
    nombre: "The cultural production of science in reform-based physics: Girls' access, participation, and resistance",
    año: 2004,
    autores: [{A:"Carlone",N:"Heidi"}],
    en: {T:"Journal of Research in Science Teaching", v:41, n:4, p:"392-414"},
    doi: "10.1002/tea.20006",
    tags: ["Ciencia"]
  },
  'Catsambis1995':{
    nombre: "Gender, race, ethnicity, and science education in the middle grades",
    año: 1995,
    autores: [{A:"Catsambis",N:"Sophia"}],
    en: {T:"Journal of Research in Science Teaching", v:32, n:3, p:"243-257"},
    doi: "10.1002/tea.3660320305",
    tags: ["Ciencia"],
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1002/tea.3660320305"
  },
  'RyderBurge2011':{
    nombre: "Understanding how women's and minorities' perceptions of scientists influence students' choice of major",
    año: 2011,
    autores: [{A:"Ryder-Burge",N:"Amy"}],
    school: "North Carolina State University, Raleigh",
    tags: ["Ciencia"]
  },
  'Guy2013':{
    nombre: "Persistence of African American men in science: exploring the influence of scientist identity, mentoring, and campus climate",
    año: 2013,
    autores: [{A:"Guy",N:["Breonte","Stephan"]}],
    school: "North Carolina State University, Raleigh",
    tags: ["Ciencia"]
  },
  'Krajkovich1982':{
    nombre: "The development of the image of science and scientists scale",
    año: 1982,
    autores: [{A:"Krajkovich",N:["Joseph","G"]},{A:"Smith",N:["Jeffrey","K"]}],
    en: {T:"Journal of Research in Science Teaching", v:19, n:1, p:"39-44"},
    doi: "10.1002/tea.3660190106",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1002/tea.3660190106",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1002/tea.3660190106"
  },
  'Sumrall1995':{
    nombre: "Reasons for the Perceived Images of Scientists by Race and Gender of Students in Grades 1-7",
    año: 1995,
    autores: [{A:"Sumrall",N:["William","J"]}],
    en: {T:"School Science and Mathematics", v:95, n:2, p:"83-90"},
    doi: "10.1111/j.1949-8594.1995.tb15733.x",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1949-8594.1995.tb15733.x",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1111/j.1949-8594.1995.tb15733.x"
  },
  'Barman1999':{
    nombre: "Students' Views About Scientists and School Science: Engaging K-8 Teachers in a National Study",
    año: 1999,
    autores: [{A:"Barman",N:["Charles","R"]}],
    en: {T:"Journal of Science Teacher Education", v:10, n:1, p:"43-54", editorial:"Routledge"},
    doi: "10.1023/A:1009424713416",
    web: "doi",
    tags: ["Ciencia"]
  },
  'Finson2002':{
    nombre: "Drawing a Scientist: What We Do and Do Not Know After Fifty Years of Drawings",
    año: 2002,
    autores: [{A:"Finson",N:["Kevin","D"]}],
    en: {T:"School Science and Mathematics", v:102, n:7, p:"335-345"},
    doi: "10.1111/j.1949-8594.2002.tb18217.x",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1949-8594.2002.tb18217.x",
    tags: ["Ciencia"]
  },
  'Rosenthal1993':{
    nombre: "Images of Scientists: A Comparison of Biology and Liberal Studies Majors",
    año: 1993,
    autores: [{A:"Rosenthal",N:["Dorothy","B"]}],
    en: {T:"School Science and Mathematics", v:93, n:4, p:"212-216"},
    doi: "10.1111/j.1949-8594.1993.tb12227.x",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1949-8594.1993.tb12227.x",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1111/j.1949-8594.1993.tb12227.x"
  },
  'AbdElKhalick2000':{
    nombre: "Improving Science Teachers' Conceptions of Nature of Science: A Critical Review of the Literature",
    año: 2000,
    autores: [{A:"Abd-El-Khalick",N:"Fouad"},{A:"Lederman",N:["Norman","G"]}],
    en: {T:"International Journal of Science Education - INT J SCI EDUC", v:22, n:7, p:"665-701"},
    doi: "10.1080/09500690050044044",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/248974984_Improving_Science_Teachers'_Conceptions_of_Nature_of_Science_A_Critical_Review_of_the_Literature"
  },
  'Daskolia2006 ':{
    nombre: "Kindergarten Teachers' Conceptual Framework on the Ozone Layer Depletion. Exploring the Associative Meanings of a Global Environmental Issue",
    año: 2006,
    autores: [{A:"Daskolia",N:"Maria"},{A:"Flogaitis",N:"Evgenia"},{A:"Papageorgiou",N:"Evgenia"}],
    en: {T:"Journal of Science Education and Technology", v:15, n:2, p:"168-178"},
    doi: "10.1007/s10956-006-9004-8"
  },
  'Torkar2006':{
    nombre: "Trainee teachers' ideas about endangered birds",
    año: 2006,
    autores: [{A:"Torkar",N:"Gregor"},{A:"Bajd",N:"Barbara"}],
    en: {T:"Journal of Biological Education", v:41, n:1, p:"5-8", editorial:"Routledge"},
    doi: "10.1080/00219266.2006.9656049",
    web: "doi"
  },
  'Bovina2008':{
    nombre: "College Students' Representations of Science and the Scientist",
    año: 2008,
    autores: [{A:"Bovina",N:["Inna","B"]},{A:"Dragul'skaia",N:["L","Iu"]}],
    en: {T:"Russian Education and Society - RUSS EDUC SOC", v:50, n:1, p:"44-64"},
    doi: "10.2753/RES1060-9393500103",
    tags: ["Ciencia"]
  },
  'Bahar1999':{
    nombre: "Investigation of students' cognitive structure in elementary genetics through word association tests",
    año: 1999,
    autores: [{A:"Bahar",N:"Mehmet"},{A:"Johnstone",N:["Alex","H"]},{A:"Sutcliffe",N:["R","G"]}],
    en: {T:"Journal of Biological Education - J BIOL EDUC", v:33, n:3, p:"134-141"},
    doi: "10.1080/00219266.1999.9655653",
    tags: ["Ciencia"]
  },
  'Palmer1997':{
    nombre: "Investigating Students' Private Perceptions of Scientists and their Work",
    año: 1997,
    autores: [{A:"Palmer",N:["David","H"]}],
    en: {T:"Research in Science & Technological Education", v:15, n:2, p:"173-183", editorial:"Routledge"},
    doi: "10.1080/0263514970150204",
    web: "doi",
    tags: ["Ciencia"]
  },
  'Ryder1999':{
    nombre: "Undergraduate science students' images of science",
    año: 1999,
    autores: [{A:"Ryder",N:"Jim"},{A:"Leach",N:"John"},{A:"Driver",N:"Rosalind"}],
    en: {T:"Journal of Research in Science Teaching", v:36, n:2, p:"201-219"},
    doi: "10.1002/(SICI)1098-2736(199902)36:2<201::AID-TEA6>3.0.CO;2-H",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1002/%28SICI%291098-2736%28199902%2936%3A2%3C201%3A%3AAID-TEA6%3E3.0.CO%3B2-H",
    tags: ["Ciencia"]
  },
  'Song1999':{
    nombre: "How Korean students see scientists: the images of the scientist",
    año: 1999,
    autores: [{A:"Song",N:"Jinwoong"},{A:"Kim",N:"Kwang-Suk"}],
    en: {T:"International Journal of Science Education", v:21, n:9, p:"957-977", editorial:"Routledge"},
    doi: "10.1080/095006999290255",
    web: "doi",
    tags: ["Ciencia"]
  },
  'Newton1998':{
    nombre: "Primary children's conceptions of science and the scientist: is the impact of a National Curriculum breaking down the stereotype?",
    año: 1998,
    autores: [{A:"Newton",N:["Lynn","D"]},{A:"Newton",N:["Douglas","P"]}],
    en: {T:"International Journal of Science Education", v:20, n:9, p:"1137-1149", editorial:"Routledge"},
    doi: "10.1080/0950069980200909",
    web: "doi",
    tags: ["Ciencia","Primaria"]
  },
  'VanEijck2008':{
    nombre: "Representations of scientists in Canadian high school and college textbooks. Journal of Research in Science Teaching, 45(9), 1059-1082",
    año: 2008,
    autores: [{A:["Van Eijck"],N:"Michiel"},{A:"Roth",N:"Wolff-Michael"}],
    en: {T:"Journal of Research in Science Teaching", v:45, n:9, p:"1059-1082"},
    doi: "10.1002/tea.20259",
    tags: ["Ciencia"]
  },
  'Beardslee1961':{
    nombre: "The College-Student Image of the Scientist",
    año: 1961,
    autores: [{A:"Beardslee",N:["David","C"]},{A:"O'Dowd",N:["Donald","D"]}],
    en: {T:"Science", v:133, n:3457, p:"997-1001"},
    doi: "10.1126/science.133.3457.997",
    web: "https://www.science.org/doi/abs/10.1126/science.133.3457.997",
    url:"https://sci-hub.ru/10.1126/science.133.3457.997",
    tags: ["Ciencia"]
  },
  'Dikmenli2010':{
    nombre: "Undersgraduate biology students' representations of science and the scientist",
    año: 2010,
    autores: [{A:"Dikmenli",N:"Musa"}],
    en: {T:"College student journal", v:44, n:2, p:"579-588"},
    url: "https://www.researchgate.net/publication/337275333_Undersgraduate_biology_students'_representations_of_science_and_the_scientist",
    tags: ["Ciencia"]
  },
  'Fung2002':{
    nombre: "A Comparative Study of Primary and Secondary School Students' Images of Scientists",
    año: 2002,
    autores: [{A:"Fung",N:["Yvonne","Y","H"]}],
    en: {T:"Research in Science & Technological Education", v:20, n:2, p:"199-213", editorial:"Routledge"},
    doi: "10.1080/0263514022000030453",
    web: "doi",
    tags: ["Ciencia","Primaria","Secundaria"],
    url: "https://sci-hub.ru/10.1080/0263514022000030453"
  },
  'DeWitt2015':{
    nombre: "Who Aspires to a Science Career? A comparison of survey responses from primary and secondary school students",
    año: 2015,
    autores: [{A:"DeWitt",N:"Jennifer"},{A:"Archer",N:"Louise"}],
    en: {T:"International Journal of Science Education", v:37, n:13, p:"2170-2192", editorial:"Routledge"},
    doi: "10.1080/09500693.2015.1071899",
    web: "doi",
    tags: ["Ciencia","Primaria","Secundaria"],
    url: "https://sci-hub.ru/10.1080/09500693.2015.1071899"
  },
  'Britner2008':{
    nombre: "Motivation in high school science students: A comparison of gender differences in life, physical, and earth science classes",
    año: 2008,
    autores: [{A:"Britner",N:"Shari"}],
    en: {T:"Journal of Research in Science Teaching", v:45, n:8, p:"955-970"},
    doi: "10.1002/tea.20249",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1002/tea.20249"
  },
  'Mead1957':{
    nombre: "Image of the Scientist among High-School Students",
    año: 1957,
    autores: [{A:"Mead",N:"Margaret"},{A:"Métraux",N:"Rhoda"}],
    en: {T:"Science", v:126, n:3270, p:"384-390"},
    doi: "10.1126/science.126.3270.384",
    web: "https://www.science.org/doi/abs/10.1126/science.126.3270.384",
    tags: ["Ciencia"],
    url:"https://sci-hub.ru/10.1126/science.126.3270.384"
  },
  'Chambers1983':{
    nombre: "Stereotypic images of the scientist: The Draw-A-Scientist Test",
    año: 1983,
    autores: [{A:"Chambers",N:["David","Wade"]}],
    en: {T:"Science Education", v:67, n:2, p:"255-265"},
    doi: "10.1002/sce.3730670213",
    tags: ["Ciencia"],
    url: "https://onlinelibrary.wiley.com/doi/epdf/10.1002/sce.3730670213"
  },
  'Finson1995':{
    nombre: "Development and Field Test of a Checklist for the Draw-A-Scientist Test",
    año: 2010,
    autores: [{A:"Finson",N:["Kevin","D"]},{A:"Beaver",N:["John","B"]},{A:"Cramond",N:["Bonnie","L"]}],
    en: {T:"School Science and Mathematics", v:95, n:4, p:"195-205"},
    doi: "10.1111/j.1949-8594.1995.tb15762.x",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1111/j.1949-8594.1995.tb15762.x"
  },
  'Ehrlen2009':{
    nombre: "Drawings as Representations of Children's Conceptions",
    año: 2009,
    autores: [{A:"Ehrlén",N:"Karin"}],
    en: {T:"International Journal of Science Education", v:31, n:1, p:"41-57", editorial:"Routledge"},
    doi: "10.1080/09500690701630455",
    web: "doi",
    url: "https://sci-hub.ru/10.1080/09500690701630455"
  },
  'Reinisch2017':{
    nombre: "Methodical challenges concerning the Draw-A-Scientist Test: a critical view about the assessment and evaluation of learners' conceptions of scientists",
    año: 2017,
    autores: [{A:"Reinisch",N:"Bianca"},{A:"Krell",N:"Moritz"},{A:"Hergert",N:"Susann"},{A:"Gogolin",N:"Sarah"},{A:"Krüger",N:"Dirk"}],
    en: {T:"International Journal of Science Education", v:39, n:14, p:"1952-1975", editorial:"Routledge"},
    doi: "10.1080/09500693.2017.1362712",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/09500693.2017.1362712"
  },
  'Turkmen2008':{
    nombre: "Turkish primary students' perceptions about scientist and what factors affecting the image of the scientists",
    año: 2008,
    autores: [{A:"Türkmen",N:"Hakan"}],
    en: {T:"Eurasia Journal of Mathematics, Science and Technology Education", v:4, n:1, p:"55-61", editorial:"Modestum"},
    tags: ["Ciencia","Primaria"],
    url: "https://www.researchgate.net/publication/26497846_Turkish_Primary_Students'_Perceptions_about_Scientist_and_What_Factors_Affecting_the_Image_of_the_Scientists"
  },
  'Tan2017':{
    nombre: "Spiderman and science: How students' perceptions of scientists are shaped by popular media",
    año: 2015,
    autores: [{A:"Tan",N:"Aik-Ling"},{A:"Jocz",N:"Jennifer"},{A:"Zhai",N:"Junqing"}],
    en: {T:"Public Understanding of Science", v:26, n:5},
    doi: "10.1177/0963662515615086",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/284167107_Spiderman_and_science_How_students'_perceptions_of_scientists_are_shaped_by_popular_media"
  },
  'Walls2012':{
    nombre: "Third grade African American students' views of the nature of science",
    año: 2012,
    autores: [{A:"Walls",N:"Leon"}],
    en: {T:"Journal of Research in Science Teaching", v:49, n:1, p:"1-37"},
    doi: "10.1002/tea.20450",
    tags: ["Ciencia","Primaria"],
    url: "https://sci-hub.ru/10.1002/tea.20450"
  },
  'She1998':{
    nombre: "Gender and Grade Level Differences in Taiwan Students' Stereotypes of Science and Scientists",
    año: 1998,
    autores: [{A:"She",N:"Hsiao-Ching"}],
    en: {T:"Research in Science & Technological Education", v:16, n:2, p:"125-135", editorial:"Routledge"},
    doi: "10.1080/0263514980160203",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/0263514980160203"
  },
  'Farland2006':{
    nombre: "The effect of historical, nonfiction trade books on elementary students' perceptions of scientists",
    año: 2006,
    autores: [{A:"Farland-Smith",N:"Donna"}],
    en: {T:"Journal of Elementary Science Education", v:18, n:2, p:"31-47"},
    doi: "10.1007/BF03174686",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1007/BF03174686"
  },
  'Huber1995':{
    nombre: "What Do Students Think Scientists Look Like?",
    año: 1995,
    autores: [{A:"Huber",N:["Richard","A"]},{A:"Burton",N:["Grace","M"]}],
    en: {T:"School Science and Mathematics", v:95, n:7, p:"371-376"},
    doi: "10.1111/j.1949-8594.1995.tb15804.x",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1949-8594.1995.tb15804.x",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1111/j.1949-8594.1995.tb15804.x"
  },
  'Maoldomhnaigh1988':{
    nombre: "Some Factors Affecting the Image of the Scientist Drawn by Older Primary School Pupils",
    año: 1988,
    autores: [{A:"Maoldomhnaigh",N:["Mícheál","Ó"]},{A:"Hunt",N:"Áine"}],
    en: {T:"Research in Science & Technological Education", v:6, n:2, p:"159-166", editorial:"Routledge"},
    doi: "10.1080/0263514880060206",
    web: "doi",
    tags: ["Ciencia"]
  },
  'Maoldomhnaigh1990':{
    nombre: "The Perceived Expectation of the Administrator as a Factor Affecting the Sex of Scientists Drawn by Early Adolescent Girls",
    año: 1990,
    autores: [{A:"Maoldomhnaigh",N:["Mícheál","Ó"]},{A:"Mhaoláin",N:["Vera","Ní"]}],
    en: {T:"Research in Science & Technological Education", v:8, n:1, p:"69-74", editorial:"Routledge"},
    doi: "10.1080/0263514900080106",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/0263514900080106"
  },
  'Losh2010':{
    nombre: "Stereotypes about scientists over time among US adults: 1983 and 2001",
    año: 2010,
    autores: [{A:"Losh",N:"Susan"}],
    en: {T:"Public Understanding of Science - PUBLIC UNDERST SCI", v:19, n:3, p:"372-382"},
    doi: "10.1177/0963662508098576",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1177/0963662508098576"
  },
  'Pantic2018':{
    nombre: "Drawing a computer scientist: stereotypical representations or lack of awareness?",
    año: 2018,
    autores: [{A:"Pantic",N:"Katarina"},{A:"Clarke-Midura",N:"Jody"},{A:"Poole",N:"Frederick"},{A:"Roller",N:"Jared"},{A:"Allan",N:"Vicki"}],
    en: {T:"Computer Science Education", v:28, n:3, p:"232-254", editorial:"Routledge"},
    doi: "10.1080/08993408.2018.1533780",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/08993408.2018.1533780"
  },
  'DACST8':{
    nombre: "Drawing a Computer Scientst: Assessing the Images of the Computer Scientist Among K-8 Teachers",
    año: 2023,
    autores: [{A:"Shin",N:"Minsun"},{A:"Hagiwara",N:"Sumi"},{A:"Herbert",N:"Katherine"},{A:"Anu",N:"Vaibhav"},{A:"Goldstein",N:"Rebecca"},{A:"Sultana",N:["Kazi","Zakia"]}],
    en: {T:"IEEE Frontiers in Education Conference (FIE)", p:"1-6"},
    doi: "10.1109/FIE58773.2023.10343383",
    tags: ["Ciencia","K8"]
  },
  'Boylan1992':{
    nombre: "Beyond Stereotypes",
    año: 1992,
    autores: [{A:"Boylan",N:["Colin","R"]},{A:"Hill",N:["Douglas","M"]},{A:"Wallace",N:["Andrew","R"]},{A:"Wheeler",N:["Alan","E"]}],
    en: {T:"Science Education", v:76, n:5, p:"465-476"},
    doi: "10.1002/sce.3730760502",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1002/sce.3730760502",
    url: "https://sci-hub.ru/10.1002/sce.3730760502"
  },
  'Scantlebury2007':{
    nombre: "\"That don't look like me.\" Stereotypic images of science: Where do they come from and what can we do with them?",
    año: 2006,
    autores: [{A:"Scantlebury",N:"Kathryn"},{A:"Tal",N:"Tali"},{A:"Rahm",N:"Jrene"}],
    en: {T:"Cultural Studies of Science Education", v:1, n:3, p:"545-558"},
    doi: "10.1007/s11422-006-9023-z",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1007/s11422-006-9023-z"
  },
  'Ferguson2020':{
    nombre: "Exploring the state of science stereotypes: Systematic review and meta-analysis of the Draw-A-Scientist Checklist",
    año: 2020,
    autores: [{A:"Ferguson",N:["Sarah","L"]},{A:"Lezotte",N:["Stephanie","M"]}],
    en: {T:"School Science and Mathematics", v:120, n:1, p:"55-65"},
    doi: "10.1111/ssm.12382",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/ssm.12382",
    tags: ["Ciencia"]
  },
  'Rahm1997':{
    nombre: "Probing stereotypes through students' drawings of scientists",
    año: 1997,
    autores: [{A:"Rahm",N:"Jrène"},{A:"Charbonneau",N:"Paul"}],
    en: {T:"American Journal of Physics", v:65, n:8, p:"774-778"},
    issn: "0002-9505",
    doi: "10.1119/1.18647",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1119/1.18647"
  },
  'Rahm2007':{
    nombre: "Youths' and scientists' authoring and positioning within science and scientists' work",
    año: 2007,
    autores: [{A:"Rahm",N:"Jrene"}],
    en: {T:"Cultural Studies of Science Education", v:1, n:3, p:"517-544"},
    doi: "10.1007/s11422-006-9020-2",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1007/s11422-006-9020-2"
  },
  'Laubach2012':{
    nombre: "Exploring Native American Students' Perceptions of Scientists",
    año: 2012,
    autores: [{A:"Laubach",N:"Timothy"},{A:"Crofford",N:"Geary"},{A:"Marek",N:"Edmund"}],
    en: {T:"International Journal of Science Education - INT J SCI EDUC", v:34, n:11, p:"1-26"},
    doi: "10.1080/09500693.2012.689434",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/254316358_Exploring_Native_American_Students%27_Perceptions_of_Scientists"
  },
  'Rubin2003':{
    nombre: "The images of scientists and science among Hebrew- and Arabic-speaking pre-service teachers in Israel",
    año: 2003,
    autores: [{A:"Rubin",N:"Edna"},{A:"Bar",N:"Varda"},{A:"Cohen",N:"Ariel"}],
    en: {T:"International Journal of Science Education", v:25, n:7, p:"821-846", editorial:"Routledge"},
    doi: "10.1080/09500690305028",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/09500690305028"
  },
  'Symington1990':{
    nombre: "The 'Draw a Scientist Test': interpreting the data",
    año: 1990,
    autores: [{A:"Symington",N:"David"},{A:"Spurling",N:"Heather"}],
    en: {T:"Research in Science & Technological Education", v:8, n:1, p:"75-77", editorial:"Routledge"},
    doi: "10.1080/0263514900080107",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/0263514900080107"
  },
  'Hansen2017':{
    nombre: "Assessing Children's Understanding of the Work of Computer Scientists: The Draw-a-Computer-Scientist Test",
    año: 2017,
    autores: [{A:"Hansen",N:["Alexandria","K"]},{A:"Dwyer",N:["Hilary","A"]},{A:"Iveland",N:"Ashley"},{A:"Talesfore",N:"Mia"},{A:"Wright",N:"Lacy"},{A:"Harlow",N:["Danielle","B"]},{A:"Franklin",N:"Diana"}],
    en: {C:"SIGCSE_2017", p:"279-284"},
    isbn: "9781450346986",
    doi: "10.1145/3017680.3017769",
    web: "doi",
    url: "https://www.researchgate.net/publication/314296347_Assessing_Children's_Understanding_of_the_Work_of_Computer_Scientists_The_Draw-a-Computer-Scientist_Test"
  },
  'Oktay2012':{
    nombre: "How High School Students Represent the Image of Scientists in their Minds",
    año: 2012,
    autores: [{A:"Oktay",N:"Ozlem"},{A:"Eryurt",N:"Kubra"}],
    en: {T:"Procedia - Social and Behavioral Sciences", v:46, p:"2482-2486"},
    issn: "1877-0428",
    doi: "10.1016/j.sbspro.2012.05.507",
    web: "https://www.sciencedirect.com/science/article/pii/S1877042812016369",
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/271609682_How_High_School_Students_Represent_the_Image_of_Scientists_in_their_Minds"
  },
  'Bayri2016':{
    nombre: "Investigating Gifted Middle School Students' Images about Scientists: A Cultural Similarity Perspective",
    año: 2016,
    autores: [{A:"Bayri",N:"Nezihe Gökçen"},{A:"Koksal",N:"M"},{A:"Ertekin",N:"Pelin"}],
    en: {T:"Science education international", v:27, p:"136-150"},
    web: "https://api.semanticscholar.org/CorpusID:56238848",
    tags: ["Ciencia","Middle School"],
    url: "https://files.eric.ed.gov/fulltext/EJ1100166.pdf"
  },
  'Hillman2014':{
    nombre: "K-12 Students' Perceptions of Scientists: Finding a valid measurement and exploring whether exposure to scientists makes an impact",
    año: 2014,
    autores: [{A:"Hillman",N:["Susan","J"]},{A:"Bloodsworth",N:["Kylie","H"]},{A:"Tilburg",N:["Charles","E"]},{A:"Zeeman",N:["Stephan","I"]},{A:"List",N:["Henrietta","E"]}],
    en: {T:"International Journal of Science Education", v:36, n:15, p:"2580-2595", editorial:"Routledge"},
    doi: "10.1080/09500693.2014.908264",
    web: "doi",
    tags: ["Ciencia","K12"],
    url: "https://www.researchgate.net/publication/262415653_K-12_Students'_Perceptions_of_Scientists_Finding_a_valid_measurement_and_exploring_whether_exposure_to_scientists_makes_an_impact"
  },
  'Losh2008':{
    nombre: "Some Methodological Issues with \"Draw a Scientist Tests\" among Young Children",
    año: 2008,
    autores: [{A:"Losh",N:"Susan"},{A:"Wilke",N:"Ryan"},{A:"Pop",N:"Margareta"}],
    en: {T:"International Journal of Science Education", v:30, n:6, p:"773-792"},
    doi: "10.1080/09500690701250452",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/09500690701250452"
  },
  'Hsieh2017':{
    nombre: "Exploring students' conceptions of science learning via drawing: A cross-sectional analysis",
    año: 2017,
    autores: [{A:"Hsieh",N:"Wen-Min"},{A:"Tsai",N:"Chin-Chung"}],
    en: {T:"International Journal of Science Education", v:39, n:3, p:"274-298", editorial:"Taylor & Francis"},
    doi: "10.1080/09500693.2017.1280640",
    web: "doi",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/09500693.2017.1280640"
  },
  'Brown2013':{
    nombre: "Illustrating assessment: how Hong Kong university students conceive of the purposes of assessment",
    año: 2013,
    autores: [{A:"Gavin T.L. Brown",N:"Gavin T.L. Brown"},{A:"Wang",N:"Zhenlin"}],
    en: {T:"Studies in Higher Education", v:38, n:7, p:"1037-1057", editorial:"SRHE Website"},
    doi: "10.1080/03075079.2011.616955",
    web: "doi",
    tags: ["Evaluación"],
    url: "https://www.researchgate.net/publication/233202136_Illustrating_assessment_How_Hong_Kong_university_students_conceive_of_the_purposes_of_assessment"
  },
  'McCarthy2015':{
    nombre: "Teacher candidates' perceptions of scientists: images and attributes",
    año: 2015,
    autores: [{A:"McCarthy",N:"Deborah"}],
    en: {T:"Educational Review", v:67, n:4},
    doi: "10.1080/00131911.2014.974510",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/00131911.2014.974510"
  },
  'Meyer2019':{
    nombre: "The Draw-a-Scientist Test in an African context: comparing students' (stereotypical) images of scientists across university faculties",
    año: 2018,
    autores: [{A:"Meyer",N:"Corlia"},{A:"Guenther",N:"Lars"},{A:"Joubert",N:"Marina"}],
    en: {T:"Research in Science & Technological Education", v:37, n:1, p:"1-14"},
    doi: "10.1080/02635143.2018.1447455",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1080/02635143.2018.1447455"
  },
  'Miele2014':{
    nombre: "Using the Draw-a-Scientist Test for Inquiry and Evaluation",
    año: 2014,
    autores: [{A:"Miele",N:"Eleanor"}],
    en: {T:"Journal of College Science Teaching", v:43, n:4, p:"36-40", editorial:"National Science Teachers Association"},
    issn: "0047231X, 19434898",
    web: "http://www.jstor.org/stable/43632010",
    tags: ["Ciencia"]
  },
  'Finson2003':{
    nombre: "Applicability of the DAST-C to the images of scientists drawn by students of different racial groups",
    año: 2003,
    autores: [{A:"Finson",N:"Kevin"}],
    en: {T:"Journal of Elementary Science Education", v:15, n:1, p:"15-26"},
    doi: "10.1007/BF03174741",
    tags: ["Ciencia"],
    url: "https://sci-hub.ru/10.1007/BF03174741"
  },
  'Monhardt2003':{
    nombre: "The Image of the Scientist Through the Eyes of Navajo Children",
    año: 2003,
    autores: [{A:"Monhardt",N:["Rebecca","M"]}],
    en: {T:"Journal of American Indian Education", v:42, n:3, p:"25-39", editorial:"University of Minnesota Press"},
    issn: "00218731, 23793651",
    web: "http://www.jstor.org/stable/24398436",
    tags: ["Ciencia"]
  },
  'AcostaPaz2022':{
    nombre: 'VISIONES DEFORMADAS SOBRE LA CIENCIA Y LOS CIENTÍFICOS "FUERA DEL LABORATORIO": UNA PROPUESTA PARA LLEVAR LA NATURALEZA DE LA CIENCIA AL NIVEL PRIMARIO',
    año: 2022,
    autores: [{A:["Acosta","Paz"],N:["Jhon","Deivi"]},{A:"Pujalte",N:["Alejandro","P"]},{A:"Adúriz-Bravo",N:"Agustín"}],
    en: {T:"Pesquisa e experiências em Ensino de Ciências e Educação Ambiental", cap:10, editorial: "Edições Hipótese", isbn: "978-65-87891-24-8", editores: [{A:"Rink",N:"Juliana"},{A:"Viveiro",N:["Alessandra","A"]},{A:["Shigunov","Neto"],N:"Alexandre"},{A:"de Andrade",N:["Marcelo","Esteves"]}]},
    tags: ["Ciencia"]
  },
  'Cheryan2013':{
    nombre: "The Stereotypical Computer Scientist: Gendered Media Representations as a Barrier to Inclusion for Women",
    año: 2013,
    autores: [{A:"Cheryan",N:"Sapna"},{A:"Plaut",N:["Victoria","C"]},{A:"Handron",N:"Caitlin"},{A:"Hudson",N:"Lauren"}],
    en: {T:"Sex Roles", v:69, p:"58-71"},
    doi: "10.1007/s11199-013-0296-x",
    url: "https://sci-hub.ru/10.1007/s11199-013-0296-x"
  },
  'Martin2004':{
    nombre: "Draw a computer scientist",
    año: 2004,
    autores: [{A:"Martin",N:["C","Dianne"]}],
    en: {C:"SIGCSEBull_36_4", p:"11-12"},
    issn: "0097-8418",
    doi: "10.1145/1041624.1041628",
    web: "doi",
    url: "https://sci-hub.ru/10.1145/1041624.1041628"
  },
  'Hewner2008':{
    nombre: "Attitudes about computing in postsecondary graduates",
    año: 2008,
    autores: [{A:"Hewner",N:"Michael"},{A:"Guzdial",N:"Mark"}],
    en: {C:"ICER_08"},
    doi: "10.1145/1404520.1404528",
    url: "https://www.researchgate.net/publication/228969093_Attitudes_about_computing_in_postsecondary_graduates"
  },
  'Grover2014':{
    nombre: "Remedying misperceptions of computer science among middle school students",
    año: 2014,
    autores: [{A:"Grover",N:"Shuchi"},{A:"Pea",N:"Roy"},{A:"Cooper",N:"Stephen"}],
    en: {C:"SIGCSE_2014", p:"343-348"},
    doi: "10.1145/2538862.2538934",
    tags: ["Misconceptions","Middle School"]
  },
  'Thomas2006':{
    nombre: "The Draw a Scientist Test: A Different Population and a Somewhat Different Story",
    año: 2006,
    autores: [{A:"Thomas",N:["Mark","D"]},{A:"Henley",N:"Tracy"},{A:"Snell",N:["Catherine","M"]}],
    en: {T:"College Student Journal", v:40},
    tags: ["Ciencia"],
    url: "https://www.researchgate.net/publication/234626169_The_Draw_a_Scientist_Test_A_Different_Population_and_a_Somewhat_Different_Story"
  },
  'Allport1954':{
    nombre: "The Nature of Prejudice",
    año: 1954,
    autores: [{A:"Allport",N:["Gordon","Willard"]}],
    editorial: "Addison-Wesley Publishing Company",
    isbn: "9780201001754",
    web: "https://books.google.com.ar/books?id=u94XUyRuDl4C"
  },
  'Katz1933':{
    nombre: "Racial stereotypes of one hundred college students",
    año: 1933,
    autores: [{A:"Katz",N:"Daniel"},{A:"Braly",N:["K.","W"]}],
    en: {T:"The Journal of Abnormal and Social Psychology", v:28, p:"280-290"},
    doi: "10.1037/H0074049",
    web: "https://api.semanticscholar.org/CorpusID:143671900"
  },
  'Oakes1994':{
    nombre: "Stereotyping and Social Reality",
    año: 1994,
    autores: [{A:"Oakes",N:["Penelope","J"]},{A:"Haslam",N:["S","Alexander"]},{A:"Turner",N:["John","C"]}],
    web: "https://api.semanticscholar.org/CorpusID:143364215"
  },
  'Kendall1999':{
    nombre: "Nerd nation: Images of nerds in US popular culture",
    año: 1999,
    autores: [{A:"Kendall",N:"Lori"}],
    en: {T:"International Journal of Cultural Studies", v:2, n:2, p:"260-283"},
    doi: "10.1177/136787799900200206",
    web: "doi"
  },
  'Cheryan2009':{
    nombre: "Ambient belonging: how stereotypical cues impact gender participation in computer science",
    año: 2009,
    autores: [{A:"Cheryan",N:"Sapna"},{A:"Plaut",N:["Victoria","C"]},{A:"Davies",N:["Paul","G"]},{A:"Steele",N:["Claude","M"]}],
    en: {T:"Journal of personality and social psychology", v:97, n:6, p:"1045-60"},
    web: "https://api.semanticscholar.org/CorpusID:6561647"
  },
  'Diekman2011':{
    nombre: "Malleability in Communal Goals and Beliefs Influences Attraction to STEM Careers: Evidence for a Goal Congruity Perspective",
    año: 2011,
    autores: [{A:"Diekman",N:"Amanda"},{A:"Clark",N:"Emily"},{A:"Brown",N:"Elizabeth"},{A:"Steinberg",N:"Mia"}],
    en: {T:"Journal of personality and social psychology", v:101, n:5, p:"902-18"},
    doi: "10.1037/a0025199"
  },
  'Ceci2009':{
    nombre: "Women's Underrepresentation in Science: Sociocultural and Biological Considerations",
    año: 2009,
    autores: [{A:"Ceci",N:"Stephen"},{A:"Williams",N:"Wendy"},{A:"Barnett",N:"Susan"}],
    en: {T:"Psychological bulletin", v:135, n:2, p:"218-61"},
    doi: "10.1037/a0014412",
    tags: ["Ciencia"]
  },
  'deCohen2009':{
    nombre: "Widening the Net: National Estimates of Gender Disparities in Engineering",
    año: 2009,
    autores: [{A:"de Cohen",N:"Clemencia"},{A:"Deterding",N:"Nicole"}],
    en: {T:"Journal of Engineering Education -Washington-", v:98, n:3, p:"211-226"},
    doi: "10.1002/j.2168-9830.2009.tb01020.x"
  },
  'Diekman2010':{
    nombre: "Seeking Congruity Between Goals and Roles: A New Look at Why Women Opt Out of Science, Technology, Engineering, and Mathematics Careers",
    año: 2010,
    autores: [{A:"Diekman",N:["Amanda","B"]},{A:"Brown",N:["Elizabeth","R"]},{A:"Johnston",N:["Amanda","M"]},{A:"Clark",N:["Emily","K"]}],
    en: {T:"Psychological Science", v:21, n:8, p:"1051-1057"},
    doi: "10.1177/0956797610377342",
    web: "doi"
  },
  'Schott2000':{
    nombre: "Examining the \"Male, Antisocial\" Stereotype of High Computer Users",
    año: 2000,
    autores: [{A:"Schott",N:"Gareth"},{A:"Selwyn",N:"Neil"}],
    en: {T:"Journal of Educational Computing Research", v:23, n:3, p:"291-303"},
    doi: "10.2190/V98R-5ETX-W9LY-WD3J"
  },
  'Beyer2003':{
    nombre: "Gender differences in computer science students",
    año: 2003,
    autores: [{A:"Beyer",N:"Sylvia"},{A:"Rynes",N:"Kristina"},{A:"Perrault",N:"Julie"},{A:"Hay",N:"Kelly"},{A:"Haller",N:"Susan"}],
    en: {T:"ACM Sigcse Bulletin", v:35, n:1, p:"49-53"},
    doi: "10.1145/792548.611930"
  },
  'Mercier2006':{
    nombre: "Images of self and others as computer users: The role of gender and experience",
    año: 2006,
    autores: [{A:"Mercier",N:"Emma"},{A:"Barron",N:"Brigid"},{A:"O'Connor",N:"K"},{A:"O'Connor",N:"Kathleen"}],
    en: {T:"Journal of Computer Assisted Learning", v:22, n:5, p:"335-348"},
    doi: "10.1111/j.1365-2729.2006.00182.x",
    url: "https://sci-hub.ru/10.1111/j.1365-2729.2006.00182.x"
  },
  'Beyer1999':{
    nombre: "Gender Differences in the Accuracy of Grade Expectancies and Evaluations",
    año: 1999,
    autores: [{A:"Beyer",N:"Sylvia"}],
    en: {T:"Sex Roles", v:41, p:"3-4"},
    doi: "10.1023/A:1018810430105"
  },
  'Cheryan2010':{
    nombre: "Explaining Underrepresentation: A Theory of Precluded Interest",
    año: 2010,
    autores: [{A:"Cheryan",N:"Sapna"},{A:"Plaut",N:"Victoria"}],
    en: {T:"Sex roles", v:63, n:"7-8", p:"475-488"},
    doi: "10.1007/s11199-010-9835-x"
  },
  'Cheryan2011b':{
    nombre: "Do Female and Male Role Models Who Embody STEM Stereotypes Hinder Women's Anticipated Success in STEM?",
    año: 2011,
    autores: [{A:"Cheryan",N:"Sapna"},{A:"Siy",N:"John"},{A:"Vichayapai",N:"Marissa"},{A:"Drury",N:"Benjamin"},{A:"Kim",N:"Saenam"}],
    en: {T:"Social Psychological and Personality Science", v:2, n:6, p:"656-664"},
    doi: "10.1177/1948550611405218"
  },
  'Singh2007':{
    nombre: "Women in Computer-Related Majors: A Critical Synthesis of Research and Theory From 1994 to 2005",
    año: 2007,
    autores: [{A:"Singh",N:"Kusum"},{A:"Allen",N:"Katherine"},{A:"Scheckler",N:"Rebecca"},{A:"Darlington",N:"Lisa"}],
    en: {T:"Review of Educational Research - REV EDUC RES", v:77, n:4, p:"500-533"},
    doi: "10.3102/0034654307309919"
  },
  'Lippa1998':{
    nombre: "Gender-Related Individual Differences and the Structure of Vocational Interests: The Importance of the People-Things Dimension",
    año: 1998,
    autores: [{A:"Lippa",N:"Richard"}],
    en: {T:"Journal of personality and social psychology", v:74, n:4, p:"996-1009"},
    doi: "10.1037/0022-3514.74.4.996"
  },
  'Clarke1996':{
    nombre: "Characterizations of computing careers: Students and professionals disagree",
    año: 1996,
    autores: [{A:"Clarke",N:["Valerie","A"]},{A:"Teague",N:["G","Joy"]}],
    en: {T:"Computers & Education", v:26, n:4, p:"241-246"},
    issn: "0360-1315",
    doi: "10.1016/0360-1315(96)00004-8",
    web: "https://www.sciencedirect.com/science/article/pii/0360131596000048"
  },
  'Morgan2001':{
    nombre: "",
    año: 2001,
    authores: [{A:"Morgan", N:"Carolyn"}, {A:"Isaac", N:["James","D"]}, {A:"Sansone", N:"Carol"}],
    en: {T:"Sex roles", v:44, n:5, p:"295-320"},
    doi: "10.1023/A:1010929600004",
    web: "doi"
  },
  'Eagly1984':{
    nombre: "Gender Stereotypes Stem from the Distribution of Women and Men in Social Roles",
    año: 1984,
    autores: [{A:"Eagly",N:"Alice"},{A:"Steffen",N:"Valerie"}],
    en: {T:"Journal of Personality and Social Psychology", v:46, n:4, p:"735-754"},
    doi: "10.1037/0022-3514.46.4.735"
  },
  'Cejka1999':{
    nombre: "Gender-Stereotypic Images of Occupations Correspond to the Sex Segregation of Employment",
    año: 1999,
    autores: [{A:"Cejka",N:["Mary","Ann"]},{A:"Eagly",N:["Alice","H"]}],
    en: {T:"Personality and Social Psychology Bulletin", v:25, n:4, p:"413-423"},
    doi: "10.1177/0146167299025004002",
    web: "doi"
  },
  'Flick1990':{
    nombre: "Scientist in Residence Program Improving Children's Image of Science and Scientists",
    año: 1990,
    autores: [{A:"Flick",N:"Larry"}],
    en: {T:"School Science and Mathematics", v:90, n:3, p:"204-214"},
    doi: "10.1111/j.1949-8594.1990.tb15536.x",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1949-8594.1990.tb15536.x",
    tags: ["Ciencia"]
  },
  'Knight2004':{
    nombre: "Draw An Engineer: Development Of A Tool To Investigate Students' Ideas About Engineers And Engineering",
    año: 2004,
    autores: [{A:"Knight",N:"Meredith"},{A:"Cunningham",N:["Christine","M"]}],
    en: {T:"2004 Annual Conference", editorial:"ASEE Conferences"},
    doi: "10.18260/1-2--12831",
    web: "https://api.semanticscholar.org/CorpusID:36639072"
  },
  'Cherney2006':{
    nombre: "Gender-Linked Differences in the Toys, Television Shows, Computer Games, and Outdoor Activities of 5- to 13-year-old Children",
    año: 2006,
    autores: [{A:"Cherney",N:"Isabelle"},{A:"London",N:"Kamala"}],
    en: {T:"Sex Roles", v:54, n:9, p:"717-726"},
    doi: "10.1007/s11199-006-9037-8"
  },
  'Caspersen2007':{
    nombre: "Mental models and programming aptitude",
    año: 2007,
    autores: [{A:"Caspersen",N:"Michael"},{A:"Larsen",N:"Kasper"},{A:"Bennedsen",N:"Jens"}],
    en: {C:"SIGCSEBull_39_3", p:"206-210"},
    doi: "10.1145/1269900.1268845"
  },
  'Biggers2008':{
    nombre: "Student perceptions of computer science: a retention study comparing graduating seniors with cs leavers",
    año: 2008,
    autores: [{A:"Biggers",N:"Maureen"},{A:"Martinelli",N:"Anne"},{A:"Yilmaz",N:"Tuba"}],
    en: {C:"SIGCSE_2008", p:"402-406"},
    doi: "10.1145/1352135.1352274"
  },
  'Bennedsen2005':{
    nombre: "An investigation of potential success factors for an introductory model-driven programming course",
    año: 2005,
    autores: [{A:"Bennedsen",N:"Jens"},{A:"Caspersen",N:"Michael"}],
    en: {C:"ICER_WkSp_2005", p:"155-163"},
    isbn: "1-59593-043-4",
    doi: "10.1145/1089786.1089801"
  },
  'Schulte2007':{
    nombre: "Attitudes towards computer science-computing experiences as a starting point and barrier to computer science",
    año: 2007,
    autores: [{A:"Schulte",N:"Carsten"},{A:"Knobelsdorf",N:"Maria"}],
    en: {C:"ICER_WkSp_2007", p:"27-38"},
    web: "https://api.semanticscholar.org/CorpusID:16911684"
  },
  'Strauss1990':{
    nombre: "Basics of qualitative research: grounded theory procedures and techniques",
    año: 1990,
    autores: [{A:"Strauss",N:"Anselm"},{A:"Corbin",N:"Juliet"}],
    editorial:"Sage Publications, Newbury Park, CA"
  },
  'ProgParaTodos':{
    nombre: "¿Programación para Todos? Herramientas y Accesibilidad: Un Estudio de Caso",
    año: 2014,
    autores: [{A:"Monjelat",N:["Natalia","G"]},{A:"Cenacchi",N:["Marisa","A"]},{A:"San Martín",N:["Patricia","S"]}],
    en: {C:"LatAmEduInc_12_1"},
    doi: '10.4067/S0718-73782018000100213',
    url: 'https://scielo.conicyt.cl/scielo.php?pid=S0718-73782018000100213&script=sci_arttext&tlng=n',
    tags: ["Programación","Educación Ciudadana","Educación Inclusiva"]
  },
  'ScratchVsAI2':{
    nombre: "Novice programming environments. scratch & app inventor: A first comparison",
    año: 2014,
    autores: [{A:"Papadakis",N:"S"},{A:"Kalogiannakis",N:"M"},{A:"Orfanakis",N:"V"},{A:"Zaranis",N:"N"}],
    en: {C:"IDEE_2014", p:"1:1-1:7"},
    url: 'http://doi.acm.org/10.1145/2643604.2643613'
  },
  'AliceGreenfootScratch':{
    nombre: "Alice, Greenfoot, and Scratch - a discussion",
    año: 2010,
    autores: [{A:"Utting",N:"Ian"},{A:"Cooper",N:"Stephen"},{A:"Kölling",N:"Michael"},{A:"Maloney",N:"John"},{A:"Resnick",N:"Mitchel"}],
    en: {C:"TOCE_10_4", a:17, ps:11},
    doi: '10.1145/1868358.1868364',
    url: 'https://dl.acm.org/doi/pdf/10.1145/1868358.1868364',
    // REVISAR :
    resumen: '10nYCXvnAgj9WParIggheNrl8XDkeDhAuqygBYraGdwk',
    tags: ['Alice','Greenfoot','Scratch','Visual Programming Language','Programming Language','Programming Environment'],
    citas: [
      {id:'CompareAliceGreenfootScratch', desc:'Comparación entre Alice, Greenfoot y Scratch'},
      {id:'SnapScratch', desc:'Scratch es una práctica prometedora para aumentar la diversidad de género en IT'},
      {id:'ScratchForCS', desc:'Usar Scratch en un curso introductorio de Harvard redujo considerablemente el abandono y la reprobación y aumentó la retención femenina'},
      {id:'newInstructionalApproach', desc:'Alice mejora las notas (10% mayores) de les estudiantes en riesgo en CS1 y aumenta la retención en CS2 (47% a 88%)'},
      {id:'AliceOnWomen', desc:'Estudio de Alice en College con resultados positivos en estudiantes femeninas'},
      {id:'AliceApprroach', desc:'Estudio de Alice en College con resultados positivos en estudiantes femeninas'},
      {id:'CSinContext', desc:'La importancia del contexto: hay que permitir que se conecten con sus intereses'}
    ]
  },
  'CSinContext':{
    nombre: "Teaching computer science in context",
    año: 2010,
    autores: [{A:"Cooper",N:"Stephen"},{A:"Cunningham",N:"S"}],
    en: {T:"Inroads", v:1, n:1, p:"5-8"}
  },
  'AliceOnWomen':{
    nombre: "The Alice curriculum and its impact on women in programming courses",
    año: 2006,
    autores: [{A:"Hutchinson",N:"A"},{A:"Moskal",N:"B"},{A:"Dann",N:"Wanda"},{A:"Cooper",N:"Stephen"}],
    en: {T:"Proceedings of the Annual Meeting of the American Society for Engineering Education (ASEE'06)"}
  },
  'AliceApprroach':{
    nombre: "The Alice curricular approach: A community college intervention in introductory programming courses",
    año: 2008,
    autores: [{A:"Hutchinson",N:"A"},{A:"Moskal",N:"B"},{A:"Dann",N:"Wanda"},{A:"Cooper",N:"Stephen"},{A:"Navidi",N:"W"}],
    en: {T:"Innovations 2008", c:"International Network for Engineering Education Research", p:"157-176"}
  },
  'SnapScratch':{
    nombre: "Snap, create, and share with scratch (case study 5)",
    año: 2008,
    autores: "{National Center for Women and Information Technology}",
    url: 'https://ncwit.org/images/practicefiles/SnapCreateSharewithScratch_EngagingWayIntroduceComputing.pdf'
  },
  'CompareAliceGreenfootScratch':{
    nombre: "Comparing alice, greenfoot & scratch",
    año: 2010,
    autores: [{A:"Fincher",N:"S"},{A:"Cooper",N:"Stephen"},{A:"Kölling",N:"Michael"},{A:"Maloney",N:"John"}],
    en: {C:"SIGCSE_2010", p:"192-193"}
  },
  'Alice3':{
    nombre: "Alice 3.1",
    año: 2013,
    autores: [{A:"Dann",N:"Wanda"},{A:"Cooper",N:"Stephen"},{A:"Slater",N:"D"}],
    en: {C:"SIGCSE_2013", p:"757-757"}
  },
  'BloomTax':{
    nombre: "Learning and Teaching; Bloom's Taxonomy",
    año: 2011,
    autores: [{A:"Atherton",N:["J","S"]}]
  },
  'BloomTax4CS':{
    nombre: "Bloom's taxonomy for CS assessment",
    año: 2008,
    autores: [{A:"Thompson",N:"E"},{A:["Luxton","Reilly"],N:"A"},{A:"Whalley",N:["J","L"]},{A:"Hu",N:"M"},{A:"Robbins",N:"P"}],
    en: {T:"Proceedings of the Tenth Conference Australasian Computing Education", l:"Wollongong, NSW, Australia", f:{a:2008, m:1, d:"20-23"}, p:"155-161"}
  },
  'BloomTax4CS2':{
    nombre: "Is Bloom's taxonomy appropriate for computer Science?",
    año: 2006,
    autores: [{A:"Johnson",N:["C","J"]},{A:"Fuller",N:"U"}],
    en: {T:"Proceedings of the 6th Baltic Sea Conference on Computing Education Research: Koli Calling 2006", l:"Uppsala, Sweden", f:{a:2006, m:11, d:"9-12"}, p:"120-123"}
  },
  'CSTax':{
    nombre: "Developing a computer science-specific learning taxonomy",
    año: 2007,
    autores: [{A:"Fuller",N:"U"},{A:"Johnson",N:["C","G"]},{A:"Ahoniemi",N:"T"},{A:"Cukierman",N:"D"},{A:["Hernán","Losada"],N:"I"},{A:"Jackova",N:"J"},{A:"Lahtinen",N:"E"},{A:"Lewis",N:["T","L"]},{A:"Thompson",N:["D","M"]},{A:"Riedesel",N:"C"},{A:"Thompson",N:"E"}],
    en: {C:"SIGCSEBull_39_4", p:"152-170"}
  },
  'StudentEngagement':{
    nombre: "Student Engagement and Achievement in American Secondary Schools",
    año: 1992,
    autores: [{A:"Newmann",N:"F"}],
    editorial: "1234 Amsterdam Avenue, New York: Teachers College Press",
    tags: ["Secundaria"]
  },
  'feedbackGen':{
    nombre: "Feedback generation for performance problems in introductory programming assignments",
    año: 2014,
    autores: [{A:"Gulwani",N:"S"},{A:"Radiček",N:"I"},{A:"Zuleger,",N:"F"}],
    en: {T:"Proceedings of the 22Nd ACM SIGSOFT International Symposium on Foundations of Software Engineering, ser. FSE 2014. New York, NY, USA", p:"41-51", c:"ACM"},
    url: 'http://doi.acm.org/10.1145/2635868.2635912',
    tags: ["Feedback Automático"]
  },
  'formFeed':{
    nombre: "Focus on formative feedback",
    año: 2008,
    autores: [{A:"Shute",N:"Valerie"}],
    en: {C:"revEducRes_78", p:"153-189"},
    tags: ["Feedback Automático"]
  },
  'FillingTheGap':{
    nombre: "Filling the gap in programming instruction: A text-enhanced graphical programming environment for junior high students",
    año: 2009,
    autores: [{A:"Cheung",N:"J"},{A:"Ngai",N:"G"},{A:"Chan",N:"S"},{A:"Lau",N:"W"}],
    en: {C:"SIGCSE_2009", p:"276-280"},
    drive: '1O8Z9Wy8YlHbEE8xT-2IMUmGbPSVm1AhA'
  },
  'AIReportSummerCamp':{
    nombre: "App inventor for Android: report from a summer camp",
    año: 2012,
    autores: [{A:"Roy",N:"K"}],
    en: {C:"SIGCSE_2012", p:"283-288"},
    url: 'https://dl.acm.org/doi/pdf/10.1145/2157136.2157222'
  },
  'Finn1975':{
    nombre: "A question writing algorithm",
    año: 1975,
    autores: [{A:"Finn", N:["Patrick","J"]}],
    en: {T:"Journal of Reading Behavior", v: 7, n:4, p:"341-367"},
  },
  'OsburnShoemaker1968': {
    nombre: "Pilot project on computer generated test items",
    año: 1968,
    autores: [{A:"Osburn", N:["H","Gurnee"]}, {A:"Shoemaker", N:["David","M"]}],
    school: "U.S. Department of Health, Education, and Welfare, Office of Education, Bureau of Research"
  },
  'AppInventor':{
    nombre: "App inventor and real-world motivation",
    año: 2011,
    autores: [{A:"Wolber",N:"David"}],
    en: {C:"SIGCSE_2011", p:"601-606"},
    doi: '10.1145/1953163.1953329',
    // REVISAR :
    drive: '1Z_b6V9fED-lifAq6WZ-kGidzI1QgaDrs',
    // REVISAR :
    resumen: '1rhhIoE9pft_wp9QKI6h5yiFdbQyAunmWIWu67j8VUf8',
    tags: ['Visual Programming','Bloques','Motivación'],
    citas: [
      {id:'FailureK12', n:16, desc:'Se necesitan más cursos para "engage" estudiantes en CC, tanto K-12 como en universidad'},
      {id:'AppInventorPilot', n:1, desc:'Objetivos del piloto de AppInventor: creadores y no sólo consumidores'},
      {id:'NonMajorsCC', n:8, desc:'Herramienta Media Computing'},
      {id:'ObjectsFirst', n:5, desc:'Herramienta Alice'},
      {id:'ScratchForCS', n:11, desc:['Herramienta Scratch','Los bloques han demostrado ser efectivos no sólo con niñes sino también a nivel universitario']},
      {id:'Scratch', n:13, desc:'Herramienta Scratch'},
      {id:'OpenBlocks', n:14, desc:'Biblioteca de bloques que usan Scratch y AppInventor'}
    ]
  },
  'AppInventorPilot':{
    nombre: "App Inventor Pilot Announcement",
    año: 2009,
    autores: [{A:"Abelson",N:"Hal"}]
  },
  'FailureK12':{
    nombre: "Running on Empty: The Failure to Teach K-12 Computer Science in the Digital",
    año: 2010,
    autores: [{A:"Wilson",N:"Cameron"},{A:"Sudol",N:["Leigh","Ann"]},{A:"Stehlik",N:"Mark"}],
    isbn: "9781450388672",
    doi: "10.1145/3414583",
    tags: ["K12"]
  },
  'AppInventor2':{
    nombre: "App Inventor: Create Your Own Android Apps",
    año: 2011,
    autores: [{A:"Wolber",N:"David"},{A:"Abelson",N:"Hal"},{A:"Spertus",N:"Ellen"},{A:"Looney",N:"Liz"}],
    editorial: "O'Reilly Media, Inc."
  },
  'tesisMarcos':{
    nombre: "Aspectos de adquisición de lenguaje en la enseñanza de programación",
    año: 2020,
    autores: [{A:"Gómez",N:["Marcos","Javier"]}],
    school: "FAMAF, UNC, Córdoba, Argentina",
    url:'https://rdu.unc.edu.ar/bitstream/handle/11086/16051/G%C3%B3mez%2C%20Marcos.%20Aspectos%20de%20adquisici%C3%B3n%20de%20lenguaje%20en%20la%20ense%C3%B1anza%20de%20programaci%C3%B3n%20.pdf?sequence=1&isAllowed=y',
    // REVISAR :
    resumen: '1z4Z1U35eKLVqlnJMTq2Py2t9bw7HamXvgjHBwD6mdPU',
    citas: [
      {id:'diezPreguntas', n: 18, desc: "Por qué enseñar computación en la escuela"},
      {id:'tmu2018', n: 60, desc: ["Evaluación automática de fluidez en lenguaje natural","Usa RNN bidireccional (LSTM) para predecir errores"]},
      {id:'SecondLanguage', n: 109, desc: ["Evaluación automática de fluidez en lenguaje natural","PLN para asistir aprendizaje de segundo idioma"]},
      {id:'zeroShot', n: 132, desc: ["Evaluación automática de fluidez en lenguaje formal","Resolver cold-start con Zero Shot Learning"]},
      {id:'teacherProffesionalDev', n: 74, desc: "Experimento formación docente"},
      {id:'MappingT', n: 19, desc: "Fallas en programas de capacitación docente"},
      {id:'effectivePD', n: 43, desc: "Aciertos en programas de capacitación docente"},
      {id:'Alice', n: 30, desc: "Herramienta Alice"},
      {id:'Chatbot1', n: 14, desc: "Herramienta Chatbot"},
      {id:'UNCDuino1', n: 72, desc: ["Herramienta UNCDuino","Herramienta Icony"]},
      {id:'UNCDuino2', n: 13, desc: "Herramienta UNCDuino"},
      {id:'learning2Teach', n: 23, desc: "Docentes repiten la forma en que se les enseña"},
      {id:'teachersTech', n: 129, desc: "Experiencia de aprendizaje de programación significativa"},
      {id:'Representaciones', n: 73, desc: "Espacios curriculares no incluyen programación"},
      {id:'Codecademy', n: 22, desc: ["Clasificación de lenguajes y entornos existentes","Codecademy (entorno cerrado con evaluación automática)","Desconfianza de docentes para adoptar nuevos entornos"]},
      {id:'Logo', n: 114, desc: "Lenguaje Logo"},
      {id:'Mindstorms', n: 90, desc: "El 'piso bajo' y el 'techo alto' de Logo"},
      {id:'LegoLogo', n: 104, desc: "Lenguaje Logo"},
      {id:'fromScratchToReal', n: 3, desc: ["Programación visual vs Actividades kinestéticas vs Robótica educativa","Errores comunes"]},
      {id:'Scratch', n: 103, desc: "Herramienta Scratch"},
      {id:'Scratch2', n: 70, desc: "Herramienta Scratch"},
      {id:'MicroMundos', n: 37, desc: "Herramienta MicroMundos"},
      {id:'CSUOffLine', n: 11, desc: "Ejemplo de actividad kinestética"},
      {id:'CSUnplugged', n: 8, desc: "Ejemplo de actividad kinestética"},
      {id:'CompThinkUnplugged', n: 20, desc: "Ejemplo de actividad kinestética"},
      {id:'Robots4Kids', n: 33, desc: "Programación con kits de robótica"},
      {id:'Mindstorms1', n: 121, desc: "Lego Mindstorms"},
      {id:'Mindstorms2', n: 106, desc: "Lego Mindstorms"},
      {id:'BlocklyDuino', n: 66, desc: "Herramienta BlocklyDuino"},
      {id:'Kibo', n: 116, desc: "Herramienta Kibo"},
      {id:'Thymio1', n: 82, desc: "Herramienta Thymio"},
      {id:'Thymio2', n: 133, desc: "Herramienta Thymio"},
      {id:'LogoBlocks', n: 7, desc: "LogoBlocks (primer lenguaje de bloques)"},
      {id:'Greenfoot1', n: 54, desc: "Greenfoot (entorno educativo textual abierto)"},
      {id:'Greenfoot2', n: 63, desc: "Greenfoot (entorno educativo textual abierto)"},
      {id:'Chatbot2', n: 15, desc: "Chatbot (entorno educativo textual)"},
      {id:'teachingMethod', n: 68, desc: "Gobstones (entorno educativo textual)"},
      {id:'commutativeBlocksText', n: 126, desc: ["Empezar con bloques o con texto","Errores comunes en ciclos"]},
      {id:'blockHybrid', n: 127, desc: ["Bloques en nivel universitario", "Transición bloques->texto"]},
      {id:'8yoLearnCode', n: 34, desc: "Revisión de lenguajes educativos usados en secundaria"},
      {id:'AppInventor', n: 130, desc: "Herramienta AppInventor"},
      {id:'AppInventor2', n: 131, desc: "Herramienta AppInventor"},
      {id:'scratchJr', n: 40, desc: ["Los bloques permiten enfocarse en los conceptos evitando errores de sintaxis","Dificultades por habilidades motoras inmaduras y sintaxis (primaria)"]},
      {id:'Icaro', n: 5, desc: "Icaro (herramienta de doble modalidad)"},
      {id:'PencilCode2', n: 6, desc: "PencilCode (herramienta de doble modalidad)"},
      {id:'TildGrace', n: 55, desc: "TildGrace (herramienta de doble modalidad)"},
      {id:'AppInventorJB', n: 123, desc: "Herramienta AppInventor Java Bridge"},
      {id:'Blockly', n: 42, desc: "Herramienta Blockly"},
      {id:'gameJams', n: 41, desc: "Revisión de entornos abiertos para videojuegos"},
      {id:'Mumuki', n: 12, desc: "Mumuki (entorno cerrado con evaluación automática)"},
      {id:'CodeOrg1', n: 59, desc: "Code.org (entorno cerrado con evaluación automática)"},
      {id:'PilasBloques', n: 108, desc: "PilasBloques (entorno cerrado con evaluación automática)"},
      {id:'formFeed', n: 112, desc: "Tipos de feedback formativo"},
      {id:'FS2P', n: 2, desc: "Coartada (versión cerrada de Chatbot)"},
      {id:'LearningStyles', n: 95, desc: "Herramientas de evaluación automática"},
      {id:'CodeOrg2', n: 128, desc: "Code.org - la hora del código"},
      {id:'CodecademyWithPython', n: 111, desc: "Limitación de Codecademy: no detecta desmotivación"},
      {id:'DrScratch', n: 83, desc: "Dr.Scratch (herramienta para evaluación automática)"},
      {id:'DrScratch2', n: 118, desc: "Dimensiones y niveles de competencia"},
      {id:'DeepKnowledge', n: 124, desc: ["Sobre la evaluación automática y el proceso de construcción","Con la evaluación automática se pierde la capacidad de docentes de observar","RNN-LSTM sobre los programas para predecir si lo va a completar"]},
      {id:'Arduino', n: 35, desc: "Arduino"},
      {id:'AppInventor3', n: 98, desc: "Herramienta AppInventor (usa bloques)"},
      {id:'AppInventor4', n: 50, desc: "Herramienta AppInventor (usa bloques)"},
      {id:'TransformingUS', n: 93, desc: "Code.org (usa bloques)"},
      {id:'ProgramarInfantil', n: 75, desc: "Publicación del experimento"},
      {id:'textBasedElementary', n: 46, desc: "Publicación del experimento"},
      {id:'K12CSFramework', n: 29, desc: "Estudios en nivel primario"},
      {id:'ComputersEarly', n: 28, desc: ["Herramienta para crear y debuggear","Usar programas permite analizar y reflexionar","Programación vincula intuición con ideas formales"]},
      {id:'IntensiveRobotics', n: 61, desc: ["Herramienta para crear y debuggear","Motivación por tangible"]},
      {id:'RobotHokeyPokey', n: 39, desc: ["Motivación por tangible","Programación desarrolla habilidades de orden superior"]},
      {id:'CookBook', n: 84, desc: ["Dificultades por habilidades motoras inmaduras y sintaxis (primaria)","Planificaciones en inicial y primario"]},
      {id:'ToonTalk', n: 58, desc: "Herramienta Toon Talk"},
      {id:'TeachingCoreWRobot', n: 69, desc: "Robótica en primaria"},
      {id:'StudentsPerformance', n: 32, desc: "Otros temas de computación (no programación) en primaria"},
      {id:'lookingGlass', n: 99, desc: "Los bloques sólo patean el problema sintáctico para después"},
      {id:'fromImperativeToVisual', n: 92, desc: "Los bloques sólo patean el problema sintáctico para después"},
      {id:'misconceptions', n: 122, desc: "Errores comunes"},
      {id:'habitsInScratch', n: 77, desc: "Bloques generan malas prácticas"},
      {id:'eDataMiningNLearningAnalitics', n: 57, desc: ["Necesidad de replicar estudios en diferentes contextos","Experimento en entorno con feedback formativo automático","Uso de entornos para detectar riesgo de abandono","minería de datos educativos y analítica de aprendizaje"]},
      {id:'FailureRates', n: 125, desc: "Trabajo previo sobre abandono"},
      {id:'CodingBat', n: 91, desc: "Entorno online con feedback formativo automático"},
      {id:'CodeRunner', n: 67, desc: "Entorno online con feedback formativo automático"},
      {id:'CodeLab', n: 4, desc: ["Entorno online con feedback formativo automático","Único que implementó bien el entorno online"]},
      {id:'CloudCoder', n: 115, desc: ["Entorno online con feedback formativo automático","Métricas de aprobación y deserción"]},
      {id:'AskElle1', n: 45, desc: "Herramienta AskElle"},
      {id:'AskElle2', n: 44, desc: ["Herramienta AskElle","Estrategia de programación (pasos sugeridos para llegar a la solución)"]},
      {id:'QuickCheck', n: 26, desc: "Generación aleatoria de casos de test"},
      {id:'SWTutorsOnFemale', n: 64, desc: "Los entornos online pueden aumentar la confianza"},
      {id:'TAM', n: 25, desc: "Modelo de Aceptación de Tecnología (TAM)"},
      {id:'ProgramEmbeddings4Feedback', n: 97, desc: "RNN para crear 'program embeddings'"},
      {id:'zeroShotSemantic', n: 89, desc: "Zero shot learning"},
      {id:'zeroShotTransfer', n: 113, desc: "Zero shot learning"},
      {id:'SecondLanguage', n: 110, desc: "Word embeddings"},
      {id:'Learning2LocateBuggy', n: 56, desc: ["PLN para mejorar eficiencia de IDEs usados por profesionales","PLN para soporte a Ingeniería de Software"]},
      {id:'CrossValidation', n: 62, desc: "Validación cruzada 5 veces"},
      {id:'ScikitLearn', n: 96, desc: "Regresión logística de scikit-learn"},
      {id:'EpistemologicalPluralism2', n: 119, desc: "Clasificación de estudiantes tinkerer y planner"},
      {id:'ProgrammingPluralism', n: 16, desc: "Trabajo relacionado con la clasificación tinkerer - planner"},
      {id:'LevenshteinDistance', n: 81, desc: "Distancia de Levenshtein"},
      {id:'WordVectorWithSubWord', n: 17, desc: "FastText"},
        {id:'', n: 79, desc: "Skip-gram"},
        {id:'', n: 24, desc: "Keras"},
        {id:'', n: 48, desc: "Regresión logística como una RNN poco profunda"},
        {id:'', n: 94, desc: "Diferentes procesos y estilos de aprendizaje de les estudiantes"},
      {id:'RepOfWords', n: 80, desc: "Word embeddings para representaciones semánticas léxicas"},
        {id:'', n: 107, desc: "Word embeddings en programas"},
        {id:'', n: 120, desc: "Hipótesis de distribución en PLN"}
    ]
  },
  'WordVectorWithSubWord':{
    nombre: "Enriching word vectors with subword information",
    autores: [{A:"Bojanowski",N:"Piotr"},{A:"Grave",N:"Edouard"},{A:"Joulin",N:"Armand"},{A:"Mikolov",N:"Tomas"}],
    año: 2017,
    en: {T:"Transactions of the Association for Computational Linguistics", v:5, p:"135-146"}
  },
  'ProgrammingPluralism':{
    nombre: "Programming pluralism: Using learning analytics to detect patterns in the learning of computer programming",
    autores: [{A:"Blikstein",N:"Paulo"},{A:"Worsley",N:"Marcelo"},{A:"Piech",N:"Chris"},{A:"Sahami",N:"Mehran"},{A:"Cooper",N:"Steven"},{A:"Koller",N:"Daphne"}],
    año: 2014,
    en: {C:"LearnSc_23", p:"561-599"}
  },
  'RepOfWords':{
    nombre: "Distributed representations of words and phrases and their compositionality",
    autores: [{A:"Mikolov",N:"Tomas"},{A:"Sutskever",N:"Ilya"},{A:"Chen",N:"Kai"},{A:"Corrado",N:"Greg"},{A:"Dean",N:"Jeffrey"}],
    año: 2013,
    en: {T:"Proceedings of the 26th International Conference on Neural Information Processing Systems - Volume 2, NIPS'13", p:"3111-3119", l:"USA", c:"Curran Associates Inc"}
  },
  'LevenshteinDistance':{
    nombre: "Levenshtein distance",
    autores: [{A:"Miller",N:["Frederic","P"]},{A:"Vandome",N:["Agnes","F"]},{A:"McBrewster",N:"John"}],
    año: 2009
  },
  'ScikitLearn':{
    nombre: "Scikit-learn: Machine learning in Python",
    autores: [{A:"Pedregosa",N:"F"},{A:"Varoquaux",N:"G"},{A:"Gramfort",N:"A"},{A:"Michel",N:"V"},{A:"Thirion",N:"B"},{A:"Grisel",N:"O"},{A:"Blondel",N:"M"},{A:"Prettenhofer",N:"P"},{A:"Weiss",N:"R"},{A:"Dubourg",N:"V"},{A:"Vanderplas",N:"J"},{A:"Passos",N:"A"},{A:"Cournapeau",N:"D"},{A:"Brucher",N:"M"},{A:"Perrot",N:"M"},{A:"Duchesnay",N:"E"}],
    año: 2011,
    en: {T:"Journal of Machine Learning Research", v:12, p:"2825-2830"}
  },
  'CrossValidation':{
    nombre: "A study of cross-validation and bootstrap for accuracy estimation and model selection",
    autores: [{A:"Kohavi",N:"Ron"}],
    año: 1995,
    en: {T:"Ijcai", v:14, p:"1137-1145", l:"Montreal, Canada"}
  },
  'Learning2LocateBuggy':{
    nombre: "Learning unified features from natural and programming languages for locating buggy source code",
    autores: [{A:"Socher",N:"Richard"},{A:"Ganjoo",N:"Milind"},{A:"Manning",N:["Christopher","D"]},{A:"Ng",N:"Andrew"}],
    año: 2013,
    en: {T:"Proceedings of the Twenty-Fifth International Joint Conference on Artificial Intelligence (IJCAI-16)", p:"1606-1612", l:"New York", f:{a:2016}, c:"IJCAI/AAAI Press"}
  },
  'zeroShotTransfer':{
    nombre: "Zero-shot learning through cross-modal transfer",
    autores: [{A:"Socher",N:"Richard"},{A:"Ganjoo",N:"Milind"},{A:"Manning",N:["Christopher","D"]},{A:"Ng",N:"Andrew"}],
    año: 2013,
    en: {T:"Advances in neural information processing systems", p:"935-943"}
  },
  'zeroShotSemantic':{
    nombre: "Zero-shot learning with semantic output codes",
    autores: [{A:"Palatucci",N:"Mark"},{A:"Pomerleau",N:"Dean"},{A:"Hinton",N:["Geoffrey","E"]},{A:"Mitchell",N:["Tom","M"]}],
    año: 2009,
    en: {T:"Advances in neural information processing systems", p:"1410-1418"}
  },
  'ProgramEmbeddings4Feedback':{
    nombre: "Learning program embeddings to propagate feedback on student code",
    autores: [{A:"Piech",N:"Chris"},{A:"Huang",N:"Jonathan"},{A:"Nguyen",N:"Andy"},{A:"Phulsuksombati",N:"Mike"},{A:"Sahami",N:"Mehran"},{A:"Guibas",N:"Leonidas"}],
    año: 2015,
    en: "arXiv preprint arXiv:1505.05969"
  },
  'SWTutorsOnFemale':{
    nombre: "The effect of using problem-solving software tutors on the selfconfidence of female students",
    autores: [{A:"Kumar",N:["Amruth","N"]}],
    año: 2008,
    en: {T:"Special Interest Group in Computer Science Education (SIGCSE) Bulletin", v:40, n:1, p:"523-527"}
  },
  'Forest4Trees':{
    nombre: "Not seeing the forest for the trees: Novice programmers and the SOLO taxonomy",
    autores: [{A:"Lister",N:"R"},{A:"Simon",N:"B"},{A:"Thompson",N:"E"},{A:"Whalley",N:["J","L"]},{A:"Prasad",N:"C"}],
    año: 2006,
    en: {C:"SIGCSEBull_38_3", p:"118-122"},
    tags: ["Abstracción"]
  },
  'BloomNSolo':{
    nombre: "An Australasian study of reading and comprehension skills in novice programmers, using the Bloom and SOLO taxonomies",
    autores: [{A:"Whalley",N:"J"},{A:"Lister",N:"R"},{A:"Thompson",N:"E"},{A:"Clear",N:"T"},{A:"Robbins",N:"P"},{A:"Prasad",N:"C"}],
    año: 2006,
    en: {T:"Proceedings of the Eighth Australasian Conference Computing Education", l:"Hobart, Australia", f:{a:2006, m:1, d:"16-19"}, p:"243-252"}
  },
  'Morgado2010': {dup:'CookBook'},
  'CookBook':{
    nombre: "Preschool cookbook of computer programming topics",
    autores: [{A:"Morgado",N:"Leonel"},{A:"Cruz",N:["Maria","GB"]},{A:"Kahn",N:"Ken"}],
    año: 2010,
    en: {T:"Australasian Journal of Educational Technology", v:26, n:3, f:{a:2010,m:5}, p:"309-326"},
    issn: "1449-5554",
    doi: "10.14742/ajet.1077",
    web: "http://ajet.org.au/index.php/AJET/article/view/1077",
    url: "https://ajet.org.au/index.php/AJET/article/view/1077/334"
  },
  'Kolling2015':{
    nombre: "Frame-Based Editing",
    autores: [{A:"Kölling",N:"Michael"},{A:"Brown",N:["Neil","C"]},{A:"Altadmri",N:"Amjad"}],
    año: 2015,
    en: {C:"WiPSCE_2015", p:"29-38"},
    isbn: "9781450337533",
    doi: "10.1145/2818314.2818331",
    web: "https://dl.acm.org/doi/10.1145/2818314.2818331"
  },
  'Morrison2020':{
    nombre: "Torino: A Tangible Programming Language Inclusive of Children with Visual Disabilities",
    autores: [{A:"Morrison",N:"Cecily"},{A:"Villar",N:"Nicolas"},{A:"Thieme",N:"Anja"},{A:"Ashktorab",N:"Zahra"},{A:"Taysom",N:"Eloise"},{A:"Salandin",N:"Oscar"},{A:"Cletheroe",N:"Daniel"},{A:"Saul",N:"Greg"},{A:"Blackwell",N:["Alan","F"]},{A:"Edge",N:"Darren"},{A:"Grayson",N:"Martin"},{A:"Zhang",N:"Haiyan"}],
    año: 2020,
    en: {T:"Human-Computer Interaction", v:35, n:3, f:{a:2020,m:5}, p:"191-239"},
    issn: "0737-0024",
    doi: "10.1080/07370024.2018.1512413",
    web: "https://www.tandfonline.com/doi/full/10.1080/07370024.2018.1512413"
  },
  'IntensiveRobotics':{
    nombre: "The effect of a classroombased intensive robotics and programming workshop on sequencing ability in early childhood",
    autores: [{A:"Kazakoff",N:["Elizabeth","R"]},{A:"Sullivan",N:"Amanda"},{A:["Umaschi","Bers"],N:"Marina"}],
    año: 2013,
    en: {T:"Early Childhood Education Journal", v:41, n:4, p:"245-255"},
    tags: ["Robótica"]
  },
  'RobotHokeyPokey':{
    nombre: "Let's dance the 'robot hokey-pokey': children's programming approaches and achievement throughout early cognitive development",
    autores: [{A:"Flannery",N:["Louise","P"]},{A:["Umaschi","Bers"],N:"Marina"}],
    año: 2013,
    en: {C:"ResTechEduc_46_1", p:"81-101"},
    tags: ["Robótica"]
  },
  'ImprovingSecondaryCS':{
    nombre: "Improving secondary CS education: progress and problems",
    autores: [{A:"Ericson",N:"Barbara"},{A:"Guzdial",N:"Mark"},{A:"Biggers",N:"Maureen"}],
    año: 2007,
    en: {T:"SIGCSE Bulletin", v:39, p:"298-301"},
    tags: ["Secundaria"]
  },
  'ComputersEarly':{
    nombre: "Teaching with computers in early childhood education: Strategies and professional development",
    autores: [{A:"Clements",N:["Douglas","H"]},{A:"Sarama",N:"Julie"}],
    año: 2002,
    en: {T:"Journal of Early Childhood Teacher Education", v:23, n:3, p:"215-226"}
  },
  'K12CSFramework':{
    nombre: "K-12 computer science framework",
    autores: "{K-12 Computer Science Framework Steering Committee}",
    año: 2016,
    tags: ["K12"]
  },
  'ProgramarInfantil':{
    nombre: "Programar computadoras en educación infantil",
    autores: [{A:"Martinez",N:["María","Cecilia"]},{A:"Gomez",N:["Marcos","Javier"]}],
    año: 2018,
    en: {T:"Edutec. Revista Electrónica de Tecnología Educativa", n:65, p:"40-53"}
  },
  'StudentsPerformance':{
    nombre: "Students' performance on programming-related tasks in an informatics contest in finland, sweden and lithuania",
    año: 2014,
    autores: [{A:"Dagiene",N:"Valentina"},{A:"Mannila",N:"Linda"},{A:"Poranen",N:"Timo"},{A:"Rolandsson",N:"Lennart"},{A:"Söderhjelm",N:"Par"}],
    en: {C:"ITiCSE_CONF_2014", p:"153-158"}
  },
  'TeachingCoreWRobot':{
    nombre: "Teaching a core cs concept through robotics",
    año: 2014,
    autores: [{A:"Magnenat",N:"Stéphane"},{A:"Shin",N:"Jiwon"},{A:"Riedo",N:"Fanny"},{A:"Siegwart",N:"Roland"},{A:"Ben-Ari",N:"Mordechai"}],
    en: {C:"ITiCSE_CONF_2014", p:"315-320"},
    tags: ["Robótica"]
  },
  'FailureRates':{
    nombre: "Failure rates in introductory programming revisited",
    año: 2014,
    autores: [{A:"Watson",N:"Christopher"},{A:"Li",N:["Frederick","W","B"]}],
    en: {C:"ITiCSE_CONF_2014", p:"39-44"}
  },
  'CodingBat':{
    nombre: "Coderunner: A tool for assessing computer programming skills",
    año: 2017,
    autores: [{A:"Parlante",N:"Nick"}],
    url: "https://codingbat.com/",
    tags: ["Feedback Automático"]
  },
  'CodeRunner':{
    nombre: "Coderunner: A tool for assessing computer programming skills",
    año: 2016,
    autores: [{A:"Lobb",N:"Richard"},{A:"Harlow",N:"Jenny"}],
    en: {T:"ACM Inroads", n:7, v:1, p:"47-51", c:"ACM"},
    tags: ["Feedback Automático"]
  },
  'CodeLab':{
    nombre: "Using turing's craft codelab to support cs1 students as they learn to program",
    año: 2016,
    autores: [{A:"Barr",N:"Valerie"},{A:"Trytten",N:"Deborah"}],
    en: {T:"Association for Computing Machinery Inroads", n:7, v:2, p:"67-75", c:"ACM"}
  },
  'DeepKnowledge':{
    nombre: "Deep knowledge tracing on programming exercises",
    año: 2017,
    autores: [{A:"Wang",N:"Lisa"},{A:"Sy",N:"Angela"},{A:"Liu",N:"Larry"},{A:"Piech",N:"Chris"}],
    en: {T:"Proceedings of the Fourth (2017) ACM Conference on Learning @ Scale, L@S '17", l:"New York, NY, USA", p:"201-204", c:"ACM"}
  },
  'DrScratch2':{
    nombre: "Is my game ok dr. scratch?: Exploring programming and computational thinking development via metrics in student-designed serious games for stem",
    año: 2019,
    autores: [{A:"Troiano",N:["Giovanni","Maria"]},{A:"Snodgrass",N:"Sam"},{A:"Argimak",N:"Erinç"},{A:"Robles",N:"Gregorio"},{A:"Smith",N:"Gillian"},{A:"Cassidy",N:"Michael"},{A:["Tucker","Raymond"],N:"Eli"},{A:"Puttick",N:"Gillian"},{A:"Harteveld",N:"Casper"}],
    en: {C:"IDC_2019", p:"208-219"}
  },
  'Arduino':{
    nombre: "Arduino: A low-cost multipurpose lab equipment",
    año: 2012,
    autores: [{A:"D'Ausilio",N:"Alessandro"}],
    en: {T:"Behavior research methods", n:44, v:2, p:"305-313"},
    tags: ["Arduino"]
  },
  'CloudCoder':{
    nombre: "Analyzing student work patterns using programming exercise data",
    año: 2015,
    autores: [{A:"Spacco",N:"Jaime"},{A:"Denny",N:"Paul"},{A:"Richards",N:"Brad"},{A:"Babcock",N:"David"},{A:"Hovemeyer",N:"David"},{A:"Moscola",N:"James"},{A:"Duvall",N:"Robert"}],
    en: {C:"SIGCSE_2015", p:"18-23"},
    tags: ["Feedback Automático"]
  },
  'ToonTalk':{
    nombre: "Toontalk tm - an animated programming environment for children",
    año: 1996,
    autores: [{A:"Kahn",N:"Ken"}],
    en: {T:"Journal of Visual Languages & Computing", n:7, v:2, p:"197-217"}
  },
  'AppInventor4':{
    nombre: "Teaching cs principles with app inventor",
    año: 2012,
    autores: [{A:"Gray",N:"Jeff"},{A:"Abelson",N:"Hal"},{A:"Wolber",N:"David"},{A:"Friend",N:"Michelle"}],
    en: {T:"Proceedings of the 50th Annual Southeast Regional Conference", p:"405-406", c:"ACM"}
  },
  'AppInventor3':{
    nombre: "Mit app inventor: Enabling personal mobile computing",
    año: 2013,
    autores: [{A:["Crawford","Pokress"],N:"Shaileen"},{A:["Dominguez","Veiga"],N:["José","Juan"]}],
    en: "arXiv preprint arXiv:1310.2830"
  },
  'QuickCheck':{
    nombre: "Quickcheck: A lightweight tool for random testing of haskell programs",
    año: 2000,
    autores: [{A:"Claessen",N:"Koen"},{A:"Hughes",N:"John"}],
    en: {T:"Proceedings of the International Conference on Functional Programming, ICFP", p:"268-279"},
    tags: ["Feedback Automático"]
  },
  'CodecademyWithPython':{
    nombre: "Using codecademy interactive lessons as an instructional supplement in a python programming course",
    año: 2018,
    autores: [{A:"Sharp",N:["Jason","H"]}],
    en: {T:"Proceedings of the Fourth EDSIG Conference on Information Systems and Computing Education", l:"Norfolk, VA"}
  },
  'LearningStyles':{
    nombre: "Learning styles: Concepts and evidence",
    año: 2008,
    autores: [{A:"Pashler",N:"Harold"},{A:"McDaniel",N:"Mark"},{A:"Rohrer",N:"Doug"},{A:"Bjork",N:"Robert"}],
    en: {T:"Psychological science in the public interest", n:9, v:3, p:"105-119"}
  },
  'CodeOrg2':{
    nombre: "Hour of code: We can solve the diversity problem in computer science",
    año: 2014,
    autores: [{A:"Wilson",N:"Cameron"}],
    en: {T:"ACM Inroads", n:5, v:4, p:22}
  },
  'Mindstorms1':{
    nombre: "Lego mindstorms Ev3 Discovery Book: A beginner's guide to building and programming robots",
    año: 2014,
    autores: [{A:"Valk",N:"Laurens"}],
    editorial: "No Starch Press",
    tags: ["Lego","Robótica"]
  },
  'Mindstorms2':{
    nombre: "Beginning Lego Mindstorms Ev3",
    año: 2014,
    autores: [{A:"Rollins",N:"Mark"}],
    editorial: "Apress",
    tags: ["Lego"]
  },
  'Kibo':{
    nombre: "Kibo robot demo: engaging young children in programming and engineering",
    año: 2015,
    autores: [{A:"Sullivan",N:"Amanda"},{A:"Elkin",N:"Mollie"},{A:["Umaschi","Bers"],N:"Marina"}],
    en: {C:"IDC_2015", p:"418-421"},
    tags: ["Robótica"]
  },
  'Thymio1':{
    nombre: "The thymio open-source hardware robot",
    año: 2017,
    autores: [{A:"Mondada",N:"Francesco"},{A:"Bonani",N:"Michael"},{A:"Riedo",N:"Fanny"},{A:"Briod",N:"Manon"},{A:"Pereyre",N:"Léa"},{A:"Rétornaz",N:"Philippe"},{A:"Magnenat",N:"Stéphane"}],
    en: {T:"IEEE Robotics & Automation Magazine", n:1070, v:"9932/17", p:2},
    tags: ["Robótica"]
  },
  'Thymio2':{
    nombre: "Teaching robotics concepts to elementary school children",
    año: 2017,
    autores: [{A:"Yesharim",N:["Mor","Friebroon"]},{A:"Ben-Ari",N:"Mordechai"}],
    en: {T:"International Conference on Robotics and Education RiE 2017", p:"77-87", c:"Springer"},
    tags: ["Robótica","Primaria"]
  },
  'blockAndTypeface':{dup:'blockHybrid'},
  'blockHybrid':{
    nombre: "Between a block and a typeface: Designing and evaluating hybrid programming environments",
    año: 2017,
    autores: [{A:"Weintrop",N:"David"},{A:"Wilensky",N:"Uri"}],
    en: {C:"IDC_2017", p:"183-192"},
    tags: ["Bloques"]
  },
  'commutativeBlocksText':{
    nombre: "Using commutative assessments to compare conceptual understanding in blocks-based and text-based programs",
    año: 2015,
    autores: [{A:"Weintrop",N:"David"},{A:"Wilensky",N:"Uri"}],
    en: {C:"ICER_CONF_2015", p:"101-110"},
    tags: ["Bloques"]
  },
  'BlocklyDuino':{
    nombre: "Blocklyduino, a web-based editor for arduino",
    año: 2015,
    autores: [{A:"Lin",N:"Fred"}],
    en: {T:"Arduino LLC"},
    tags: ["Bloques","Arduino"]
  },
  'Greenfoot1':{
    nombre: "The greenfoot programming environment",
    año: 2010,
    autores: [{A:"Kölling",N:"Michael"}],
    en: {C:"TOCE_10_4", a:14, ps:21},
    drive: '1taIwxbjDQumFyWTdf5rUCqfYx4xQ5t1I',
    // REVISAR :
    resumen: '1650h-L_eQpDkJJsz8YDGKi6GcnnX3jioJzpeugR3Xoo',
    doi: '10.1145/1868358.1868361',
    tags: ['Greenfoot','Programming Environment','Programming Education','Java'],
    citas: [
      {id:'BlueJSystem', desc:'Filosofía formulada en el diseño de BlueJ: nunca empezar con una pantalla blanca sino proveer un template de base para modificar'},
      {id:'Magical7', desc:'La teoría cognitiva dice que la capacidad de procesamiento mental es limitada y la cantidad de desafíos cognitivos simultáneos influencia gravemente la capacidad de aprender'},
      {id:'LogoUndergraduate', desc:'Herramienta Turtle Graphics (un micro-mundo)'},
      {id:'HereThereEverywhere', desc:'Herramienta Turtle Graphics (un micro-mundo)'},
      {id:'Karel', desc:'Herramienta Karel the Robot (un micro-mundo)'},
      {id:'programByChoice', desc:'Herramienta Scratch'},
      {id:'LearningAlice2', desc:'Herramienta Alice'},
      {id:'Greenfoot', desc:'Textbook Greenfoot'},
      {id:'EnvTaxonomy', desc:'Taxonomía de herramientas'}
    ]
  },
  'HereThereEverywhere':{
    nombre: "Here, there and everywhere - On the recurring use of turtle graphics in CS1",
    año: 2000,
    autores: [{A:"Caspersen",N:["M","E"]},{A:"Christensen",N:["H","B"]}],
    en: {T:"Proceedings of the 4th Australasian Conference on Computing Education (ACE'00)"},
    tags: ["Logo"]
  },
  'LogoUndergraduate':{
    nombre: "Uses of the LOGO programming language in undergraduate instruction",
    año: 1972,
    autores: [{A:"Lukas",N:"G"}],
    en: {T:"Proceedings of the ACM Annual Conference (ACM'72)"},
    tags: ["Logo"]
  },
  'Magical7':{
    nombre: "The magical number seven, plus or minus two: Some limits on our capacity for processing information",
    año: 1956,
    autores: [{A:"Miller",N:["G","A"]}],
    en: {T:"Psychol. Rev", v:63, n:2, p:"81-97"}
  },
  'BlueJSystem':{
    nombre: "The BlueJ system and its pedagogy",
    año: 2003,
    autores: [{A:"Kölling",N:"Michael"},{A:"Quig",N:"B"},{A:"Patterson",N:"A"},{A:"Rosenberg",N:"J"}],
    en: {T:"J. Comput. Sci. Educ", v:13, n:4}
  },
  'Greenfoot2':{
    nombre: "Greenfoot: combining object visualisation with interaction",
    año: 2004,
    autores: [{A:"Henriksen",N:"Poul"},{A:"Kölling",N:"Michael"}],
    en: {T:"Companion to the 19th annual ACM SIGPLAN conference on Object-oriented programming systems, languages, and applications (OOPSLA)", p:"73-82", c:"ACM"}
  },
  'AppInventorJB':{
    nombre: "Using app inventor in a K-12 summer camp",
    año: 2013,
    autores: [{A:"Wagner",N:"Amber"},{A:"Gray",N:"Jeff"},{A:"Corley",N:"Jonathan"},{A:"Wolber",N:"David"}],
    en: {C:"SIGCSE_2013", p:"621-626"},
    doi: '10.1145/2445196.2445377',
    url: 'https://dl.acm.org/doi/pdf/10.1145/2445196.2445377',
    // REVISAR :
    resumen: '1c7NTvZOY5PfkvcptHjrc-g1pcTNLOPKM4MrvsyScEs0',
    tags: ['AppInventor','JavaBridge','SummerCamp','K12'],
    citas: [
      {id:'engageInLearning', n:14, desc:'Les estudiantes aprenden mejor cuando los objetivos de aprendizaje están contextualizados en tópicos relacionados a sus actividades diarias'},
      {id:'MobileRamblings', n:1, desc:'Les docentes pueden aprovecharse de que la mayoría tenga smartphones para enseñar CC'},
      {id:'MultimediaApproach', n:9, desc:'Herramienta Media Computation'},
      {id:'LOCAL', n:4, desc:'LOCAL (Location and Context Aware Learning): un nuevo modelo de aprendizaje que combina dispositivos móviles y redes inalámbricas'},
      {id:'AppInventor', n:19, desc:'Usar App Inventor fue "la experiencia de enseñanza más satisfactoria en 17 años"'},
      {id:'AIReportSummerCamp', n:15, desc:'App Inventor es una herramienta efectiva para principiantes debido al entorno visual, similar a Scratch'},
      {id:'FillingTheGap', n:5, desc:'Un enfoque para facilitar la transición de lenguajes gráficos a textuales'},
      {id:'AppInventor2', n:18, desc:'Textbook App Inventor'}
    ]
  },
  'LOCAL':{
    nombre: "LOCAL: A model geared towards ubiquitous learning",
    año: 2008,
    autores: [{A:"Barbosa",N:"J"},{A:"Hahn",N:"R"},{A:"Rabello",N:"S"},{A:"Barbosa",N:"D"}],
    en: {C:"SIGCSE_2008", p:"432-436"}
  },
  'MultimediaApproach':{
    nombre: "Introduction to Computing and Programming in Python, A Multimedia Approach",
    año: 2009,
    autores: [{A:"Guzdial",N:"M"},{A:"Ericson",N:"B"}],
    editorial: "Pearson Education"
  },
  'MobileRamblings':{
    nombre: "Mobile Ramblings",
    año: 2011,
    autores: [{A:"Abelson",N:"H"}],
    en: {T:"EDUCAUSE Quarterly", v:34, n:1}
  },
  'engageInLearning':{
    nombre: "Teaching for understanding: How to engage students in learning",
    año: 1994,
    autores: [{A:"Perrone",N:"V"}],
    en: {T:"Educational Leadership", v:51, n:5, f:{a:1994, m:2}}
  },
  'misconceptions':{
    nombre: "Identifying novice student programming misconceptions and errors from summative assessments",
    año: 2016,
    autores: [{A:"Veerasamy",N:["Ashok","Kumar"]},{A:"D'Souza",N:"Daryl"},{A:"Laakso",N:"Mikko-Jussi"}],
    en: {T:"EducTechSys_45_1", p:"50-73"},
    tags: ["Misconceptions"]
  },
  'Creswell2012':{
    nombre: "Educational research. Planning, conducting, and evaluating quantitative and qualitative research",
    año: 2012,
    autores: [{A:"Creswell",N:"J"}],
    editorial: "Boston: Pearson"
  },
  'EWD924':{
    nombre: "On a cultural gap",
    año: 1986,
    autores: [{A:"Dijkstra",N:["Edsger","W"]}],
    en: {T:"The Mathematical Intelligencer", v:8, n:1, p:"48-52", editorial:"Springer-Verlag New York"},
    url: "https://www.cs.utexas.edu/~EWD/transcriptions/EWD09xx/EWD924.html"
  },
  'HernandezSampieri2014':{
    nombre: "Metodología de la Investigación (6ta edición)",
    año: 2014,
    autores: [{A:["Hernández","Sampieri"],N:"R"},{A:["Fernández","Collado"],N:"C"},{A:["Baptista","Luciano"],N:"P"}],
    editorial: "México: Mc Graw Hill"
  },
  'CodeOrg1':{
    nombre: "A new way of teaching programming skills to K-12 students: Code.org",
    año: 2015,
    autores: [{A:"Kalelioğlu",N:"Filiz"}],
    en: {C:"CompHumanBehave_52", p:"200-210"},
    // REVISAR :
    drive: '1bOdbH6Td0zyaNhIrPwucYmhlRHBvyHMC',
    // REVISAR :
    resumen: '1B8_4amk2HBaBLGsrluPHYw8Fuis3D5ZxZbgFfq5Bl_Q',
    paraCitar:[],
    citas: [
      {id:'CSToSchool', desc:'Necesidad de actualizar los programas escolares en base a los desarrollos en CC'},
      {id:'CSinUK', desc:'Necesidad de actualizar los programas escolares en base a los desarrollos en CC'},
      {id:'problemsInLearningNTeaching', desc:'Cuando se juntan en un mismo curso las reglas algorítmicas lógicas y la sintaxis de un lenguaje de programación pueden aparecer cuestiones sin resolver'},
      {id:'LearnNTeachProg', desc:'Cuando se juntan en un mismo curso las reglas algorítmicas lógicas y la sintaxis de un lenguaje de programación pueden aparecer cuestiones sin resolver'},
      {id:'CTnTinkering', desc:'Tras experimento, actitud positiva a aprender computación'},
      {id:'ProblemSolvingInKinder', desc:['Tras experimento, actitud positiva a aprender computación','Desarrollo de conceptos matemáticos y habilidades de resolución de problemas y sociales en niñes de 5-6 años tras aprender a programar']},
      {id:'ProblemSolvingWScratch', desc:'Tras experimento, actitud positiva a aprender computación'},
      {id:'KinderRobots4Meta', desc:['Tras experimento, actitud positiva a aprender computación','Les niñes disfrutaron la programación de robots y mejoraron su pensamiento geométrico y sus tareas metacognitivas']},
      {id:'PiktoMir', desc:'Tras experimento, actitud positiva a aprender computación'},
      {id:'TechToReflect', desc:'El pensamiento reflexivo le da a le estudiante la oportunidad de dar un paso atrás y pensar cómo resolver el problema y qué conjunto de estrategias es apropiada'},
      {id:'RTSSTPS', desc:['El pensamiento reflexivo se observa en el proceso de resolución de problemas y se compone principalmente de hábitos reflexivos como el cuestionamiento, razonamiento y evaluación','Métrica RTSSTPS para medir habilidad de resolución de problemas']},
      {id:'selfRegulateLearn', desc:'Quienes programan mejor usan más estrategias metacognitivas'},
      {id:'GameDesignOutcome', desc:'Aprender game design mejora las habilidades de resolución de problemas'},
      {id:'CognitiveOutcome', desc:'Estudiantes con experiencia previa en programación tuvieron mejores puntajes en habilidades cognitivas'},
      {id:'TechInTeachAlice', desc:['Enseñar a programar con Alice hace que sea más fácil aprender los conceptos de programación fundamentales','La mayoría de les estudiantes está cómoda aprendiendo con presentaciones visuales, explicaciones verbales y descubriendo por sí misma']},
      {id:'GamesByGirls', desc:'El diseño y la programación de juegos puede mejorar la enseñanza de conceptos de CC'},
      {id:'BeMathVsTeachMath', desc:'Logo para enseñar conceptos matemáticos y demostró tener fuertes ventajas'}
    ]
  },
  'BeMathVsTeachMath':{
    nombre: "Teaching children to be mathematicians vs. teaching about mathematics",
    año: 1971,
    autores: [{A:"Papert",N:"S"}],
    url: "http://publications.ai.mit.edu/ai-publications/pdf/AIM-249.pdf"
  },
  'GamesByGirls':{
    nombre: "Computer games created by middle school girls: Can they be used to measure understanding of computer science concepts?",
    año: 2012,
    autores: [{A:"Denner",N:"J"},{A:"Werner",N:"L"},{A:"Ortiz",N:"E"}],
    en: {C:"Comp&Educ_58", p:"240-249"}
  },
  'TechInTeachAlice':{
    nombre: "The auxiliary role of information technology in teaching: Enhancing programming course using alice",
    año: 2014,
    autores: [{A:"Zhang",N:["J","X"]},{A:"Liu",N:"L"},{A:"Ordóñez de Pablos",N:"P"},{A:"She",N:"J"}],
    en: {T:"International Journal of Engineering Education", v:30, n:3, p:"560-565"}
  },
  'CognitiveOutcome':{
    nombre: "Effects of computer programming on cognitive outcomes: A meta-analysis",
    año: 1991,
    autores: [{A:"Liao",N:["Y","C"]},{A:"Bright",N:["G","W"]}],
    en: {C:"EducCompRes_7_3", p:"251-266"}
  },
  'selfRegulateLearn':{
    nombre: "Examining the role of self-regulated learning on introductory programming performance",
    año: 2005,
    autores: [{A:"Bergin",N:"S"},{A:"Reilly",N:"R"},{A:"Traynor",N:"D"}],
    en: {C:"ICER_WkSp_2005", p:"81-86"}
  },
  'RTSSTPS':{
    nombre: "The development of a reflective thinking skill scale towards problem solving",
    año: 2009,
    autores: [{A:"Kizilkaya",N:"G"},{A:"Askar",N:"P"}],
    en: {T:"Eg ̆itim ve Bilim", v:34, n:154, p:"82-92"}
  },
  'TechToReflect':{
    nombre: "Designing technology to support reflection",
    año: 1999,
    autores: [{A:"Lin",N:"X"},{A:"Hmelo",N:"C"},{A:"Kinzer",N:["C","K"]},{A:"Secules",N:["T","J"]}],
    en: {T:"Educational Technology Research & Development", v:47, n:3, p:"43-62"}
  },
  'PiktoMir':{
    nombre: "PiktoMir: Teaching programming concepts to preschoolers with a thinking and metacognitive development in preschool education: A pilot study",
    año: 2011,
    autores: [{A:"Rogozhkina",N:"I"},{A:"Kushnirenko",N:"A"}],
    en: {C:"CompHumanBehave_35", p:"400-412"},
    tags: ["Preschool"]
  },
  'KinderRobots4Meta':{
    nombre: "Kindergarten Social Assistive Robot (KindSAR) for children's geometric thinking and metacognitive development in preschool education: A pilot study",
    año: 2014,
    autores: [{A:"Keren",N:"G"},{A:"Fridin",N:"M"}],
    en: {C:"CompHumanBehave_35", p:"400-412"},
    tags: ["Robótica"]
  },
  'ProblemSolvingWScratch':{
    nombre: "The effect of teaching programming via scratch on problem solving skills: A discussion from learners' perspective",
    año: 2014,
    autores: [{A:"Kaleliog lu",N:"F"},{A:"Gülbahar",N:"Y"}],
    en: {C:"InfoEduc_13_1", p:"33-50"},
    tags: ["Problemas"]
  },
  'ProblemSolvingInKinder':{
    nombre: "Problem solving by 5-6 years old kindergarten children in a computer programming environment: A case study",
    año: 2013,
    autores: [{A:"Fessakis",N:"G"},{A:"Gouli",N:"E"},{A:"Mavroudi",N:"E"}],
    en: {C:"Comp&Educ_63", p:"87-97"},
    tags: ["Problemas","Kinder"]
  },
  'problemsInLearningNTeaching':{
    nombre: "Problems in learning and teaching programming - a literature study for developing visualizations in the Codewitz-Minerva Project",
    año: 2003,
    autores: [{A:"Kristi",N:["A","M"]}],
    url: "http://www.cs.tut.fi/~edge/literature_study.pdf"
  },
  'CSinUK':{
    nombre: "Computing at school in the UK",
    año: 2013,
    autores: [{A:"Jones",N:["S","P"]}],
    url: "http://research.microsoft.com/en-us/um/people/simonpj/papers/cas/computingatschoolcacm.pdf"
  },
  'CSToSchool':{
    nombre: "Taking computer science and programming into schools: The Glyndwˆ r/BCS Turing Project",
    año: 2014,
    autores: [{A:"Grout",N:"V"},{A:"Houlden",N:"N"}],
    en: {T:"Procedia - Social and Behavioral Sciences", v:141, n:25, p:"680-685"}
  },
  'GameDesignOutcome':{
    nombre: "Cognitive outcomes from the Game-Design and Learning (GDL) after-school program",
    año: 2014,
    autores: [{A:"Akcaoglu",N:"M"},{A:"Koehler",N:["M","J"]}],
    en: {C:"Comp&Educ_75", p:"72-81"}
  },
  'TildGrace':{
    nombre: "Greenfoot: combining object visualisation with interaction",
    año: 2004,
    autores: [{A:"Henriksen",N:"Poul"},{A:"Kölling",N:"Michael"}],
    en: {T:"Companion to the 19th annual ACM SIGPLAN conference on Object-oriented programming systems, languages, and applications (OOPSLA)", p:"73-82", c:"ACM"}
  },
  'nombreVerdadero':{
    nombre: "El nombre verdadero de la programación: Una concepción de enseñanza de la programación para la sociedad de la información",
    año: 2012,
    autores: [{A:["Martínez", "López"],N:["Pablo","E"]},{A:"Bonelli",N:["Eduardo","A"]},{A:["Sawady","O'Connor"],N:["Federico","A"]}],
    en: {T:"Anales del 10mo Simposio de la Sociedad de la Información (SSI'12), dentro de las 41ras Jornadas Argentinas de Informática (JAIIO '12)", p:"1-23", l:"Universidad Nacional de La Plata (UNLP), La Plata, Argentina", f:{m:9, a:2012}},
    issn: "1850-2830",
    // REVISAR :
    drive: '1r3scR6BzBGd8FxDBmMJC5xa4Z1RN2xqk',
    // REVISAR :
    resumen: '17tRns8OZhFNlKTDCxq6AH31zcuiacSOn4avfHDv3mt4'
  },
  'teachingMethod':{
    nombre: "The Gobstones method for teaching computer programming",
    año: 2017,
    autores: [{A:["Martínez", "López"],N:["Pablo","E"]},{A:["Ciolek"],N:["Daniel"]},{A:["Arévalo"],N:["Gabriela"]},{A:["Pari"],N:["Denise"]}],
    en: {T:"XXV Simposio de Educación Superior en Computación (SIESC'17), dentro de la XLIII Conferencia Latinoamericana de Informática (CLEI'17)", p:"1-9", c:"IEEE"},
    isbn: "978-1-5386-3057-0",
    // REVISAR :
    drive: '1Wigo8xF6LPeJFAh-sI1W5NCJ0lIqDjfb',
    // REVISAR :
    resumen: '1IfH61kLaEGLy6bRLRuUFp4jY76Y4Pwow_zHpeNDa-TE'
  },
  'masQueSecuenciarComandos':{
    nombre: "Programar es mucho más que solamente secuenciar comandos",
    año: 2021,
    autores: [{A:["Martínez", "López"],N:["Pablo","E"]}],
    en: "JADICC 2021",
    // REVISAR :
    resumen: '18KL2kDI4OB3ovImjn0wn6Lk2Kd7p3HfY9_lTnh6PdfE'
  },
  'tiempoEnClase':{
    nombre: "El tiempo en las clases de programación: Hacés y hacés y no te importa si tocó el timbre",
    año: 2021,
    autores: [{A:"Echeveste",N:["María","Emilia"]},{A:"Martínez",N:["María","Cecilia"]}],
    en: {T:"Revista de Sociología de la Educación-RASE", n:14, v:3, p:"307-324"},
    // REVISAR :
    drive: '1PLCo9V_YxXeXIhtOE0jzG41FOlLkvd0f',
    // REVISAR :
    resumen: '1ZP3Ry4F3nE3JrL-X5EJkBBNpEz02umxG1MnVY2_qHMk'
  },
  'StarLogoTNG':{
    nombre: "Starlogo TNG: An introduction to game development",
    año: 2007,
    autores: [{A:"Begel",N:"A"},{A:"Klopfer",N:"E"}],
    en: "Journal of E-Learning"
  },
  'TurtleArt':{
    nombre: "Turtle, Art, TurtleArt",
    año: 2010,
    autores: [{A:"Bontá",N:"P"}],
    en: "Proc. of Constructionism 2010 Conference (Paris, Fr., 2010)"
  },
  'leverageNatLang':{
    nombre: "Should we leverage natural-language knowledge?",
    año: 1999,
    autores: [{A:"Bruckman",N:"A"},{A:"Edwards",N:"E"}],
    en: {T:"Proc. of the SIGCHI conference 1999", p:"207-214"}
  },
  'blocksVsText':{
    nombre: "Graphical Qualities of Educational Technology: Using Drag-and-Drop and Text-Based Programs for Introductory Computer Science",
    año: 2014,
    autores: [{A:"DiSalvo",N:"Betsy"}],
    en: {T:"IEEE computer graphics and applications", v:34, n:6, p:"12-15"}
  },
  'CodeSpells':{
    nombre: "CodeSpells: embodying the metaphor of wizardry for programming",
    año: 2013,
    autores: [{A:"Esper",N:"S"}],
    en: {C:"ITiCSE_CONF_2013", p:"249-254"}
  },
  'CS4Math':{
    nombre: "Programming-languages as a conceptual framework for teaching mathematics",
    año: 1970,
    autores: [{A:"Feurzeig",N:"W"}],
    en: {T:"IGCUE Outlook", n:4, v:2, p:"13-17"}
  },
  'Env4Novices':{
    nombre: "Programming environments for novices",
    año: 2004,
    autores: [{A:"Guzdial",N:"M"}],
    en: {T:"Computer Science Education Research", p:"127-154"}
  },
  'Snap':{
    nombre: "Bringing 'no ceiling' to Scratch: Can one language serve kids and computer scientists?",
    año: 2010,
    autores: [{A:"Harvey",N:"B"},{A:"Mönig",N:"J"}],
    en: {T:"Proc. of Constructionism", f:{a:2010}, l:"Paris, Fr.", p:"1-10"}
  },
  'DistCognition':{
    nombre: "Distributed cognition: toward a new foundation for human-computer interaction research",
    año: 2000,
    autores: [{A:"Hollan",N:"J"}],
    en: {T:"ACM Trans. on Computer-Human Interaction", n:7, v:2, p:"174-196"}
  },
  'FrogPond':{
    nombre: "Frog pond: a codefirst learning environment on evolution and natural selection",
    año: 2014,
    autores: [{A:"Horn",N:["M","S"]}],
    en: {C:"IDC_2014", p:"357-360"}
  },
  'NetTango':{
    nombre: "NetTango: A mash-up of NetLogo and Tern",
    año: 2012,
    autores: [{A:"Horn",N:["M","S"]},{A:"Wilensky",N:"U"}],
    en: {T:"AERA 2012"}
  },
  'cockpitSpeeds':{
    nombre: "How a cockpit remembers its speeds",
    año: 1995,
    autores: [{A:"Hutchins",N:"E"}],
    en: {T:"Cognitive science", n:19, v:3, p:"265-288"}
  },
  'EnvTaxonomy':{
    nombre: "Lowering the barriers to programming: A taxonomy of programming environments and languages for novice programmers",
    año: 2005,
    autores: [{A:"Kelleher",N:"Caitlin"},{A:"Pausch",N:"Randy"}],
    en: {T:"ACM Computing Surveys", v:37, n:2, p:"83-137"}
  },
  'MindstormsNXT':{
    nombre: "Lego Mindstorms NXT-G System",
    año: 2008,
    autores: "{Lego Systems Inc}"
  },
  'OpenBlocks':{
    nombre: "OpenBlocks: An extendable framework for graphical block programming systems",
    año: 2007,
    autores: [{A:"Roque",N:["R","V"]}],
    en: "MIT",
    tags: ["Bloques"]
  },
  'miniBloq':{
    nombre: "miniBloq",
    año: 2014,
    autores: [{A:["Da","Silva","Gillig"],N:"J"}],
    tags: ["Arduino","Bloques"]
  },
  'Pduino':{
    nombre: "Pduino and other Arduino Interfaces for Pd",
    año: 2007,
    autores: [{A:"Schebella",N:"M"}],
    en: "Pd Convention 2007",
    tags: ["Arduino","Bloques"]
  },
  'Splish':{
    nombre: "Splish: A Visual Programming Environment for Arduino to Accelerate Physical Computing Experiences",
    año: 2010,
    autores: [{A:"Kato",N:"Y"}],
    en: "2010 Eighth International Conference on Creating, Connecting and Collaborating through Computing",
    tags: ["Arduino","Bloques"]
  },
  'Catroid':{
    nombre: "Catroid: A Mobile Visual Programming System for Children",
    año: 2012,
    autores: [{A:"Slany",N:"W"}],
    en: "Proceedings of the 11th International Conference on Interaction Design and Children",
    tags: ["Arduino","Bloques"]
  },
  'Textiles':{
    nombre: "A Curriculum for Teaching Computer Science through Computational Textiles",
    año: 2013,
    autores: "K. Qiu et al.",
    en: "Proceedings of the 12th International Conference on Interaction Design and Children"
  },
  'Roberta':{
    nombre: "Graphical Programming Environments for Educational Robots: Open Roberta - Yet Another One?",
    año: 2014,
    autores: "B. Jost et al.",
    en: "2014 IEEE International Symposium on Multimedia",
    tags: ["Arduino","Bloques"]
  },
  'PocketCode':{
    nombre: "Tinkering with Pocket Code",
    año: 2014,
    autores: [{A:"Slany",N:"W"}],
    en: {T:"Proc. of Constructionism", f:{a:2014}, l:"Vienna, Au"}
  },
  'PocketCode2':{
    nombre: "Pocket Code: A Scratch-like Integrated Development Environment for Your Phone",
    año: 2014,
    autores: [{A:"Slany",N:"W"}],
    en: "Proceedings of the Companion Publication of the 2014 ACM SIGPLAN Conference on Systems, Programming, and Applications: Software for Humanity"
  },
  'ESPeciaL':{
    nombre: "ESPeciaL: An Embedded Systems Programming Language",
    año: 2015,
    autores: [{A:"Metrailler",N:"C"},{A:"Mudry",N:"P-A"}],
    en: "Proceedings of the 6th ACM SIGPLAN Symposium on Scala"
  },
  'MakeCode':{
    nombre: "Microsoft MakeCode: embedded programming for education, in blocks and TypeScript",
    año: 2019,
    autores: [{A:"Ball",N:"Thomas"},{A:"Chatra",N:"Abhijith"},{A:"de Halleux",N:"Peli"},{A:"Hodges",N:"Steve"},{A:"Moskal",N:"Michał"},{A:"Russell",N:"Jacqueline"}],
    en: {T:"Proceedings of the 2019 ACM SIGPLAN Symposium on SPLASH-E", p:"7-12", editorial:"Association for Computing Machinery"},
    isbn: "9781450369893",
    doi: "10.1145/3358711.3361630",
    web: "doi"
  },
  'MakeCodeCODAL':{
    nombre: "MakeCode and CODAL: Intuitive and Efficient Embedded Systems Programming for Education",
    año: 2018,
    autores: "J. Devine et al",
    en: "SIGPLAN"
  },
  'RoboBlock':{
    nombre: "Learning to Program in K12 Using a Remote Controlled Robot: RoboBlock",
    año: 2018,
    autores: "J. García-Zubía et al",
    en: "Online Engineering & Internet of Things",
    tags: ["Robótica","Bloques","K12"]
  },
  'Su2018': {dup: 'Su_Lin_2018'},
  'Su_Lin_2018':{
    nombre: "Building a Simulated Blockly-Arduino-Based Programming Learning Tool: A Preliminary Study",
    año: 2018,
    autores: [{A:"Su",N:"Jun-Ming"},{A:"Lin",N:"Ting-wei"}],
    en: {T:"2018 7th International Congress on Advanced Applied Informatics (IIAI-AAI)", f:{a:2018,m:7}, p:"378-381", c:"IEEE"},
    isbn: "978-1-5386-7447-5",
    doi: "10.1109/IIAI-AAI.2018.00082",
    web: "https://ieeexplore.ieee.org/document/8693300/",
    tags: ["Arduino","Bloques"]
  },
  'GPUBlocks':{
    nombre: "GPUBlocks: GUI Programming Tool for CUDA and OpenCL",
    año: 2019,
    autores: "Y. S. Hwang et al",
    en: "Journal of Signal Processing Systems"
  },
  'Seraj2019': {dup:'SmartHomesProgramming'},
  'SmartHomesProgramming':{
    nombre: "Smart Homes Programming: Development and Evaluation of an Educational Programming Application for Young Learners",
    año: 2019,
    autores: [{A:"Seraj",N:"Mazyar"},{A:"Große",N:["Cornelia","S"]},{A:"Autexier",N:"Serge"},{A:"Drechsler",N:"Rolf"}],
    en: {C:"IDC_2019", p:"146-152"},
    isbn: "9781450366908",
    doi: "10.1145/3311927.3323157",
    web: "https://dl.acm.org/doi/10.1145/3311927.3323157"
  },
  'EpistemologicalPluralism':{
    nombre: "Epistemological pluralism: Styles and voices within the computer culture",
    año: 1990,
    autores: [{A:"Turkle",N:"S"},{A:"Papert",N:["Seymour","A"]}],
    en: {T:"SIGNS: Journal of Women in Culture and Society", n:16, v:1, p:"128-157"}
  },
  'EpistemologicalPluralism2':{
    nombre: "Epistemological pluralism and the revaluation of the concrete",
    año: 1992,
    autores: [{A:"Turkle",N:"Sherry"},{A:"Papert",N:["Seymour","A"]}],
    en: {T:"Journal of Mathematical Behavior", v:11, n:1, p:"3-33"}
  },
  'RoboBuilder':{
    nombre: "RoboBuilder: A program-to-play constructionist video game",
    año: 2012,
    autores: [{A:"Weintrop",N:"David"},{A:"Wilensky",N:"Uri"}],
    en: {T:"Proc. of Constructionism", f:{a:2012}, l:"Athens, Gr."}
  },
  'Weintrop2015': {dup:'toBlockOrNotToBlock'},
  'toBlockOrNotToBlock':{
    nombre: "To Block or not to Block, That is the Question: Students' Perceptions of Blocks-based Programming",
    año: 2015,
    autores: [{A:"Weintrop",N:"David"},{A:"Wilensky",N:"Uri"}],
    en: {C:"IDC_2015", p:"199-208"},
    isbn: "9781450335904",
    doi: "10.1145/2771839.2771860",
    web: "https://dl.acm.org/doi/10.1145/2771839.2771860",
    tags: ["Bloques"],
    // REVISAR :
    drive: '1kVA926kiLn3SmzYahF3lATneaAfvAcSy',
    // REVISAR :
    resumen: '1Hie9px888AXfnwZoS3YGHCr19Aev4BG3-_hzU7hYDv0',
    citas: [
      {id:'8yoLearnCode', n:8, desc:["Review sobre entornos de bloques","Muchos entornos (sobre todo para niñes) son drag-and-drop"]},
      {id:'Env4Novices', n:14, desc:"Review sobre entornos de bloques"},
      {id:'EnvTaxonomy', n:22, desc:"Review sobre entornos de bloques"},
      {id:'CS4Math', n:10, desc:"Lenguaje Logo"},
      {id:'Mindstorms', n:28, desc:["Lenguaje Logo","Discusión sobre prueba y error"]},
      {id:'Scratch', n:29, desc:"Herramienta Scratch"},
      {id:'Alice', n:5, desc:"Herramienta Alice"},
      {id:'PocketCode', n:32, desc:"Herramienta PocketCode (para hacer apps)"},
      {id:'DeltaTick', n:36, desc:"Herramienta DeltaTick (para hacer modelos computacionales)"},
      {id:'NetTango', n:19, desc:"Herramienta NetTango (para hacer modelos computacionales)"},
      {id:'FrogPond', n:18, desc:"Herramienta Frog Pond (para hacer modelos computacionales)"},
      {id:'StarLogoTNG', n:2, desc:"Herramienta StarLogo TNG (para hacer modelos computacionales)"},
      {id:'TurtleArt', n:3, desc:"Herramienta TurtleArt (para hacer dibujos)"},
      {id:'RoboBuilder', n:34, desc:"Herramienta RoboBuilder (para hacer juegos)"},
      {id:'CodeSpells', n:9, desc:"Herramienta CodeSpells (para hacer/jugar juegos)"},
      {id:'BlocklyG', n:12, desc:"Biblioteca para hacer entorno de bloques"},
      {id:'OpenBlocks', n:30, desc:"Biblioteca para hacer entorno de bloques"},
      {id:'MindstormsNXT', n:23, desc:"Herramienta Mindstorms NXT-G (uso de íconos como miniBloq)"},
      {id:'miniBloq', n:31, desc:"Herramienta MiniBloq (uso de íconos)"},
      {id:'Snap', n:16, desc:"Herramienta Snap! (Scratch con funciones de Alto Orden)"},
      {id:'leverageNatLang', n:4, desc:"Uso del lenguaje natural para mejorar la enseñanza"},
      {id:'EpistemologicalPluralism', n:33, desc:"Pluralismo epistemiológico"},
      {id:'DistCognition', n:17, desc:"Distributed congnition (una teoría sobre la cual se pueden explicar algunas ventajas de los bloques)"},
      {id:'cockpitSpeeds', n:21, desc:"Distributed congnition (una teoría sobre la cual se pueden explicar algunas ventajas de los bloques)"},
      {id:'blocksVsText', n:6, desc:"Otro análisis bloques vs texto entre Alice y Jython"}
    ]
  },
  'mindingTheGap':{
    nombre: "Minding the gap between blocks-based and text-based programming: Evaluating introductory programming tools",
    año: 2015,
    autores: [{A:"Weintrop",N:"David"}],
    en: {C:"SIGCSE_2015"},
    tags: ["Bloques","Bloques > Texto"],
    // REVISAR :
    drive: '187xVTC1scTDM8uslhA3sZpIghZ9OQHqw',
    // REVISAR :
    resumen: '1hnSA6Dj0P7S6K4RUJ7_uk0HJcQyje5lSHueL2RL2C7o',
    citas: [
      {id:'CSProject', n: 2, desc: "Curso introductorio de bloques"},
      {id:'BeyondCurriculum', n: 19, desc: "Curso introductorio de bloques"},
      {id:'toBlockOrNotToBlock', n: 39, desc: "Características de los bloques que hacen que sea más fácil usarlos"},
      {id:'PencilCode1', n: 3, desc: "Mix bloques-texto"},
      {id:'AliceToJava', n: 12, desc: "Mix bloques-texto. Transferencia exitosa bloques->texto"},
      {id:'MigrationTranslation', n: 26, desc: "Mix bloques-texto. Transferencia exitosa bloques->texto"},
      {id:'fromScratchToReal', n: 1, desc: "Efectos positivos y negativos de bloques en principiantes. Transferencia exitosa bloques->texto"},
      {id:'bridgingTheGap', n: 9, desc: "Transferencia fallida bloques->texto"},
      {id:'opinionsOnAlice', n: 10, desc: "Transferencia fallida bloques->texto"},
      {id:'usingAlice', n: 17, desc: "Transferencia fallida bloques->texto"},
      {id:'lookingGlass', n: 31, desc: "Transferencia fallida bloques->texto. Los bloques sólo retrasan el problema de la sintaxis"},
      {id:'fromImperativeToVisual', n: 30, desc: "Los bloques sólo retrasan el problema de la sintaxis"},
      {id:'Scratch', n: 32, desc: "Características de los bloques que hacen que sea más fácil usarlos (falta de sintaxis). Herramientas de bloques"},
      {id:'ScratchForCS', n: 24, desc: "El éxito de los bloques"},
      {id:'programByChoice', n: 25, desc: "El éxito de los bloques"},
      {id:'LogoVsScratch', n: 22, desc: "Efectos positivos y negativos de bloques en principiantes"},
      {id:'habitsInScratch', n: 27, desc: "Efectos positivos y negativos de bloques en principiantes"},
      {id:'learningWithScratch', n: 28, desc: "Efectos positivos y negativos de bloques en principiantes"},
      {id:'computingAttitudesSurvey', n: 36, desc: "Encuestas para ver efecto de los bloques"},
      {id:'truthsThatHurt', n: 13, desc: "Influencia de la herramienta en la forma de pensar"},
      {id:'programmingLanguagesVsAlgebraicNotation', n: 33, desc: "Influencia de la representación al conceptualizar"},
      {id:'Restructurations', n: 40, desc: "Relación entre dominio y representación"},
      {id:'DeltaTick', n: 41, desc: "Relación entre dominio y representación"},
      {id:'LogoBlocks', n: 4, desc: "Orígenes de los bloques"},
      {id:'VisualForNovices', n: 6, desc: "Orígenes de los bloques"}
    ]
  },
  'LogoBlocks':{
    nombre: "LogoBlocks: A graphical programming language for interacting with the world",
    año: 1996,
    autores: [{A:"Begel",N:"Andrew"}],
    editorial:"Electrical Engineering and Computer Science Department, MIT, Boston, MA",
    url: 'https://andrewbegel.com/mit/begel-aup.pdf',
    // REVISAR :
    resumen: '1WrYAIBLtQw4GfsCFGk5nPPTUaGNFb12a_Xm_DCOlKqY'
  },
  'VisualForNovices':{
    nombre: "A visual programming language for novices. Principles of Visual Programming Systems",
    año: 1987,
    autores: [{A:"Bonar", N:["Jeffrey","G"]}, {A:"Liffick", N:["Blaise","W"]}],
    editorial: "S.K. Chang, ed. Prentice-Hall, Inc.",
    doi: "10.5555/140799.140805",
    tags: ["Bloques"]
  },
  'CSProject':{
    nombre: "The CS principles project",
    año: 2012,
    autores: [{A:"Astrachan", N:"Owen"}, {A:"Briggs", N:"Amy"}],
    en: {T:"ACM Inroads", v:3, n:2, f:{a:2012}, p:"38-42"},
    doi: "10.1145/2189835.2189849",
    // REVISAR :
    drive: '1sOM_IxE70nTudHzzBF882hv-0NH84cy6'
  },
  'BeyondCurriculum':{
    nombre: "Beyond curriculum: the exploring computer science program",
    año: 2012,
    autores: [{A:"Goode", N:"Joanna"},{A:"Chapman",N:"Gail"},{A:"Margolis",N:"Jane"}],
    en: {T:"ACM Inroads", v:3, n:2, p:"47-53"},
    doi: "10.1145/2189835.2189851",
    tags: ["Curriculum"],
    // REVISAR :
    drive: '1NeJ0wha0zZe-RW0_xbCy19HjPoAzUilK'
  },
  'Restructurations':{
    nombre: "Restructurations: Reformulating knowledge disciplines through new representational forms",
    año: 2010,
    autores: "Wilensky, U. and Papert, S.",
    en: "Proc of Constructionism 2010 (Paris, Fr.)"
  },
  'DeltaTick':{
    nombre: "Restructuring Change, Interpreting Changes: The DeltaTick Modeling and Analysis Toolkit",
    año: 2010,
    autores: "Wilkerson-Jerde, M.H. and Wilensky, U.",
    en: "Proc. of Constructionism 2010 (Paris, Fr.)"
  },
  'programmingLanguagesVsAlgebraicNotation':{
    nombre: "A comparison of programming languages and algebraic notation as expressive languages for physics",
    año: 2001,
    autores: "Sherin, B.L.",
    en: {T:"Int. Journal of Computers for Mathematical Learning", v:6, n:1}
  },
  'truthsThatHurt':{
    nombre: "How do we tell truths that might hurt? Selected Writings on Computing: A Personal Perspective",
    año: 1982,
    autores: [{A:"Dijkstra",N:["Edsger","W"]}],
    en: {T:"Springer", p:"129-131"}
  },
  'LogoVsScratch':{
    nombre: "How programming environment shapes perception, learning and goals: Logo vs. Scratch",
    año: 2010,
    autores: [{A:"Lewis",N:["Colleen","M"]}],
    en: {C:"SIGCSE_2010", p:'346-350'},
    // REVISAR :
    drive: '1bffA9xSfq3qHKKcyZgCsy4bzahfwnFmT',
    // REVISAR :
    resumen: '1gil7QlUqE-WnFsaUL1e3Qa9zWSihBOYwoCRRm-Z0NWg',
    citas: [
      {id:'fromImperativeToVisual', n:5, desc:"Percepción de que los bloques no son programación real"},
      {id:'SimpleLanguage', n:3, desc:"El éxito de Python es gracias a su sintaxis simplificada"}
    ]
  },
  'SimpleLanguage':{
    nombre: "What About a Simple Language? Analyzing the Difficulties in Learning to Program",
    año: 2006,
    autores: [{A:"Mannila",N:"L"},{A:"Peltomaki",N:"M"},{A:"Salakoski",N:"T"}],
    en: {C:"CSEduc_16_3", p:"211-227"},
    url: "https://www.researchgate.net/publication/31597385_What_About_a_Simple_Language_Analyzing_the_Difficulties_in_Learning_to_Program"
  },
  'habitsInScratch':{
    nombre: "Habits of programming in Scratch",
    año: 2011,
    autores: [{A:"Meerbaum-Salant",N:"Orni"},{A:"Armoni",N:"Michal"},{A:"Ben-Ari",N:"Mordechai"}],
    en: {C:"ITiCSE_CONF_2011", p:"168-172"},
    // REVISAR :
    drive: '1F0G-y4yDLAa62keFoK-92UAaSeVYWbuO',
    // REVISAR :
    resumen: '1JsejKBfWeq1HFArCFyS5G7Q3SUqTrm9Zn5fQgWRDQcA',
    citas: [
      {id:'Scratch', n:11, desc:'Herramienta Scratch'},
      {id:'Constructionism', n:2, desc:'Construccionismo'},
      {id:'ConstructionismPractice', n:5, desc:'Construccionismo'},
      {id:'programByChoice', n:8, desc:'Scratch promueve el aprendizaje auto-guiado, buscando los bloques que necesitan o usando código de otros proyectos'},
      {id:'butItRuns', n:4, desc:['No es suficiente con que un programa "funcione"','Recomiendan evaluar la legibilidad de la solución']},
      {id:'HabitsOfMind', n:1, desc:'Recomiendan enseñar buenos hábitos de resolución de problemas en matemáticas'},
      {id:'GoodHabits', n:13, desc:'Herramienta que enseña buenos hábitos en programación'},
      {id:'EpistemologicalPluralism2', n:12, desc:'Programación por bricolage'},
      {id:'TopDown', n:3, desc:'El enfoque top-down'}
    ]
  },
  'butItRuns':{
    nombre: "But my program runs! Discourse rules for novice programmers",
    año: 1986,
    autores: [{A:"Joni",N:["S","A"]},{A:"Soloway",N:"E"}],
    en: {T:"EducCompRes_2_1", p:"95-126"}
  },
  'ConstructionismPractice':{
    nombre: "Constructionism in Practice: Designing, Thinking, and Learning in a Digital World",
    año: 1996,
    autores: [{A:"Kafai",N:"Yasmin"},{A:"Resnick",N:"Mitchel"}],
    editorial: "Lawrence Erlbaum Associates, Mahwah, NJ"
  },
  'Constructionism':{
    nombre: "Constructionism",
    año: 1991,
    autores: [{A:"Papert",N:["Seymour","A"]},{A:"Harel",N:"I"}],
    editorial: "Ablex, Norwood, NJ"
  },
  'HabitsOfMind':{
    nombre: "Habits of mind: An organizing principle for mathematics curriculum",
    año: 1997,
    autores: [{A:"Cuoco",N:"A"},{A:"Goldenberg",N:["E","P"]},{A:"Mark",N:"J"}],
    en: {T:"Journal of Mathematical Behavior", n:15, v:4, p:"375-402"}
  },
  'TopDown':{
    nombre: "Understanding natural programs using proper decomposition",
    año: 1991,
    autores: [{A:"Hartman",N:"J"}],
    en: {T:"Proceedings of the 13th International Conference on Software Engineering", l:"Austin, Texas", p:"62-73"}
  },
  'GoodHabits':{
    nombre: "An Adaptive, Collaborative Environment to Develop Good Habits in Programming",
    año: 2000,
    autores: [{A:"Vizcaino",N:"A"},{A:"Contreras",N:"J"},{A:"Favela",N:"J"},{A:"Prieto",N:"M"}],
    en: {T:"Proceedings of the 5th International Conference on Intelligent Tutoring Systems (ITS '00)", l:"London, UK", p:"262-271"}
  },
  'learningWithScratchB':{
    dup:'learningWithScratch',
    año: 2013,
    en:{C:"CSEduc_23_13",p:"239-264"},
  },
  'learningWithScratch':{
    nombre: "Learning computer science concepts with scratch",
    año: 2010,
    autores: [{A:"Meerbaum-Salant",N:"Orni"},{A:"Armoni",N:"Michal"},{A:"Ben-Ari",N:"Mordechai"}],
    en: {C:"ICER_WkSp_2010", p:"69-76"},
    // REVISAR :
    drive: '142a9et2zwEIYijF5q7jQqbwXH-wgYDjc',
    // REVISAR :
    resumen: '1Ly3BEfA95vAaqbM2iMBkrBR36A8YKa_bSWSTGZ0d_pY',
    tags: ['Scratch','BloomTax','SOLOTax','Middle School','Concurrency','Bloques','Bloques > Texto'],
    citas: [
      {id:'CSUnpluggedWeb', n:2, desc:'Computer Science Unplugged'},
      {id:'magicShows', n:7, desc:'Magic Shows'},
      {id:'Scratch', n:24, desc:'Herramienta Scratch'},
      {id:'LearningAlice2', n:9, desc:'Herramienta Alice'},
      {id:'EnvTaxonomy', n:14, desc:'Survey de entornos para principiantes'},
      {id:'objetivosEducativos', n:1, desc:'Taxonomía de Bloom (versión revisada)'},
      {id:'TaxonomySOLO', n:4, desc:'Taxonomía SOLO'},
      {id:'whyDontChooseCS', n:6, desc:'El interés por las ciencias y por las CC en particular va decayendo a medida que se avanza en la vida escolar'},
      {id:'CSinElementary', n:17, desc:'El efecto de CSUnplugged en el interés por las CC'},
      {id:'UnpluggedOnCSView', n:27, desc:'Es difícil probar que a largo plazo se mantenga el efecto de CSUnplugged en el interés por las CC'},
      {id:'newInstructionalApproach', n:22, desc:'Éxito usando Alice para enseñar CC'},
      {id:'ScratchForCS', n:20, desc:'Scratch ayuda a principiantes a familiarizarse con conceptos de programación'},
      {id:'ScratchInCS1', n:30, desc:'Tras usar Scratch, la transición a C o Java parece ser más fácil'},
      {id:'Constructionism', n:23, desc:'La filosofía construccionista de Scratch'},
      {id:'BloomTax0', n:5, desc:'Taxonomía de Bloom (versión original)'},
      {id:'BloomNSolo', n:29, desc:['Ejemplo que usa la taxonomía de Bloom','Hace un análisis usando las dos taxonomías (Bloom y SOLO)']},
      {id:'Forest4Trees', n:19, desc:['Ejemplo que usa la taxonomía SOLO','Trackear código es más fácil que crearlo']},
      {id:'CSTax', n:10, desc:['La interpretación de la taxonomía revisada de Bloom para CC no es directa','Nueva taxonomía específica para CC, basada en la de Bloom, reestructurando la dimensión cognitiva en una matriz bidireccional','Trackear código es más fácil que crearlo']},
      {id:'BloomTax4CS', n:28, desc:['La interpretación de la taxonomía revisada de Bloom para CC no es directa','Tanto trackear código como escribir pedazos sueltos de código pueden interpretarse en el nivel cognitivo Understanding','Una categoría de la taxonomía de Bloom puede reflejar algunas de la taxonomía SOLO']},
      {id:'BloomTax4CS2', n:11, desc:['A les expertes les cuesta ponerse de acuerdo en la interpretación de la taxonomía revisada de Bloom para CC','El nive cognitivo Applying es el principal objetivo de las CC y debería agregarse un nivel Higher Applying']},
      {id:'IntroProgNBloom', n:18, desc:'Tanto escribir como trackear código pueden pertenecer a varios niveles cognitivos de la taxonomía de Bloom según la magnitud del código'},
      {id:'VariableInProg', n:26, desc:'El concepto de inicialización es difícil porque requiere hacer suposiciones sobre el estado inicial de un sistema; Una habilidad que va más allá de programar'},
      {id:'LoopsEval', n:8, desc:'Los ciclos son un tema difícil'},
      {id:'VariableInElementary', n:16, desc:'Las variables son un tema difícil'},
      {id:'LearnNTeachProg', n:25, desc:'Trackear código es más fácil que crearlo'}
    ]
  },
  'IntroProgNBloom':{
    nombre: "Introductory programming, criterion-referencing and Bloom",
    año: 2003,
    autores: [{A:"Lister",N:"R"},{A:"Leaney",N:"J"}],
    en: {C:"SIGCSEBull_35_1", p:"143-147"}
  },
  'VariableInProg':{
    nombre: "The concept of variable in programming: its meaning and use in problem-solving by novice programmers",
    año: 1989,
    autores: [{A:"Samurçay",N:"R"}],
    en: {T:"Studying the Novice Programmer, Lawrence Erlbaum Associates", p:"161-178"}
  },
  'LoopsEval':{
    nombre: "A tutor for countercontrolled loop concepts and its evaluation",
    año: 2003,
    autores: [{A:"Dancik",N:"G"},{A:"Kumar",N:["A","N"]}],
    en: {T:"Proceedings of the Frontiers in Education Conference", l:"Boulder, CO", f:{a:2003, m:11, d:"5-8"}, p:"Session T3C (no page numbers)"},
    tags: ["Feedback Automático"]
  },
  'VariableInElementary':{
    nombre: "Teaching roles of variables in elementary programming courses",
    año: 2004,
    autores: [{A:"Kuittinen",N:"M"},{A:"Sajaniemi",N:"J"}],
    en: {C:"SIGCSEBull_36_3", p:"57-61"},
    tags: ["Primaria"]
  },
  'LearnNTeachProg':{
    nombre: "Learning and Teaching Programming: A Review and Discussion",
    año: 2004,
    autores: [{A:"Robins",N:"Anthony"},{A:"Rountree",N:"Janet"},{A:"Rountree",N:"Nathan"}],
    en: {C:"CSEduc_13_2", p:"137-172"},
    tags: ["Review"]
  },
  'ScratchForCS':{
    nombre: "Scratch for budding computer scientists",
    año: 2007,
    autores: [{A:"Malan",N:["David","J"]},{A:"Leitner",N:["Henry","H"]}],
    en: {C:"SIGCSE_2007", p:"223-227"},
    url: 'https://cs.harvard.edu/malan/publications/fp079-malan.pdf',
    // REVISAR :
    resumen: '1IApeDAPwK1k5Pjo57DYkb1SR8tIjo1vAcoCLQzLgOMc',
    citas: [
      {id:'ScratchPreview', n:10, desc:'Scratch está pensado para jóvenes fuera del ámbito escolar'},
      {id:'Karel', n:13, desc:'Herramienta Karel the Robot'},
      {id:'Karelpp', n:2, desc:'Herramienta Karel++'},
      {id:'KarelJ', n:3, desc:'Herramienta Karel J Robot'},
      {id:'Kits4Kids', n:14, desc:'Paredes anchas'}
    ]
  },
  'Karel':{
    nombre: "Karel The Robot: A Gentle Introduction to the Art of Programming (2nd Ed.)",
    año: 1994,
    autores: [{A:"Pattis",N:["R","E"]},{A:"Roberts",N:"J"},{A:"Stehlik",N:"M"}],
    editorial: "John Wiley and Sons, Inc",
    tags: ["Robótica"]
  },
  'Karelpp':{
    nombre: "Karel++: A Gentle Introduction to the Art of Object-Oriented Programming",
    año: 1996,
    autores: [{A:"Bergin",N:"J"},{A:"Stehlik",N:"M"},{A:"Roberts",N:"J"},{A:"Pattis",N:["R","E"]}],
    editorial: "John Wiley and Sons, Inc"
  },
  'KarelJ':{
    nombre: "Karel J Robot: A Gentle Introduction to the Art of Object-Oriented Programming in Java",
    año: 2006,
    autores: [{A:"Bergin",N:"J"},{A:"Stehlik",N:"M"},{A:"Roberts",N:"J"},{A:"Pattis",N:["R","E"]}],
    editorial: "CafePress.com",
    tags: ["Robótica"]
  },
  'Kits4Kids':{
    nombre: "Some Reflections on Designing Construction Kits for Kids",
    año: 2005,
    autores: [{A:"Resnick",N:"Mitchel"},{A:"Silverman",N:"Brian"}],
    en: {C:"IDC_2005"}
  },
  'ScratchPreview':{
    nombre: "Scratch: A Sneak Preview",
    año: 2004,
    autores: [{A:"Maloney",N:["John","H"]},{A:"Burd",N:"L"},{A:"Kafai",N:"Yasmin"},{A:"Rusk",N:"N"},{A:"Silverman",N:"Brian"},{A:"Resnick",N:"Mitchel"}],
    en: {T:"Second International Conference on Creating, Connecting, and Collaborating through Computing", p:"104-109", l:"Kyoto, Japan"}
  },
  'programByChoice':{
    nombre: "Programming by choice: Urban youth learning programming with Scratch",
    año: 2008,
    autores: [{A:"Maloney",N:["John","H"]},{A:"Peppler",N:"K"},{A:"Kafai",N:"Yasmin"},{A:"Resnick",N:"Mitchel"}],
    en: {C:"SIGCSE_2008", p:"367-371"},
    url: 'https://web.media.mit.edu/~mres/papers/sigcse-08.pdf'
  },
  'Scratch':{
    nombre: "Scratch: Programming for all",
    año: 2009,
    autores: [{A:"Resnick",N:"Mitchel"},{A:"Maloney",N:["John","H"]},{A:["Monroy","Hernández"],N:"Andrés"},{A:"Rusk",N:"Natalie"},{A:"Eastmond",N:"Evelyn"},{A:"Brennan",N:"Karen"},{A:"Millner",N:"Amon"},{A:"Rosenbaum",N:"Eric"},{A:"Silver",N:"Jay"},{A:"Silverman",N:"Brian"},{A:"Kafai",N:"Yasmin"}],
    en: {C:"ACMComm_52_11", p:"60-67"},
    doi: '10.1145/1592761.1592779',
    drive: '1WrdweBSv3OsJE81wnozjgE1GAp4SEmEg',
    resumen: '1QzjEGTp4i3Y8OSCcSFdXQHEDXCUKYvz0HdbpZ5eyFB4',
    citas: [
      {id:'EnvTaxonomy', n:7, desc:'Intentos de introducir programación a niñes'},
      {id:'DigitalNatives', n:15, desc:'Nativos digitales'},
      {id:'CompThink', n:18, desc:'Las habilidades que se aprenden al programar se pueden usar en otras áreas'}
    ]
  },
  'DigitalNatives':{
    nombre: "Digital natives, digital immigrants",
    año: 2001,
    autores: [{A:"Prensky",N:"M"}],
    en: {T:"On the Horizon", n:9, v:5, p:"1-6"}
  },
  'Scratch2':{
    nombre: "The scratch programming language and environment",
    año: 2010,
    autores: [{A:"Maloney",N:"John"},{A:"Resnick",N:"Mitchel"},{A:"Rusk",N:"Natalie"},{A:"Silverman",N:"Brian"},{A:"Eastmond",N:"Evelyn"}],
    en: {C:"TOCE_10_4", a:16, p:"1-15"},
    // REVISAR :
    drive: '1cAtDv_sQqIG6qfw-c8_CEhRq0t4AWdi1',
    // REVISAR :
    resumen: '1tEyLK8-N4geh2a5fRVqFlP9hz19BJRxt95F0kh_0YtA',
    doi: '10.1145/1868358.1868363',
    tags: ['Scratch','Visual Programming Language','Programming Language','Programming Environment'],
    citas: [
      {id:'ProgEnv4EconomicDisadv', desc:'Motivación para Scratch: centros educativos computacionales'},
      {id:'ConstructionismPractice', desc:'Ideas sobre las que se apoya Scratch (Logo)'},
      {id:'Mindstorms', desc:'Ideas sobre las que se apoya Scratch (Logo)'},
      {id:'Squeak', desc:'Ideas sobre las que se apoya Scratch (Etoys)'},
      {id:'ComputersNSqueak', desc:'Ideas sobre las que se apoya Scratch (Etoys)'},
      {id:'DirectnessNLiveness', desc:'El entorno está "vivo" (en el sentido de que está ejecutando constantemente)'},
      {id:'Boxer', desc:'Boxer, otro sistema que también muestra las variables y permite manipularlas'},
      {id:'ScratchForCS', desc:'Les estudiantes siguen "pensando en los bloques de Scratch" como si fueran pseudocódigo cuando empiezan a trabajar con lenguajes textuales'},
      {id:'SnapWeb', desc:'Se están desarrollando versiones de Scratch con funciones de primer orden, closures y soporte para programación funcional'}
    ]
  },
  'ComputersNSqueak':{
    nombre: "Computers and squeak as environments for learning",
    año: 2002,
    autores: [{A:"Steinmetz",N:"J"}],
    en: {T:"Squeak: Open Personal Computing and Multimedia", editorial:"Prentice-Hall, Inc., Upper Saddle River, NJ", p:"453-482"}
  },
  'ProgEnv4EconomicDisadv':{
    nombre: "A networked, media-rich programming environment to enhance technological fluency at after-school centers in economically-disadvantaged communities",
    año: 2003,
    autores: [{A:"Resnick",N:"Mitchel"},{A:"Kafai",N:"Yasmin"},{A:"Maeda",N:"J"}],
    en: "Proposal to the National Science Foundation (project funded 2003-2007)"
  },
  'DirectnessNLiveness':{
    nombre: "Directness and liveness in the morphic user interface construction environment",
    año: 1995,
    autores: [{A:"Maloney",N:"J"},{A:"Smith",N:"R"}],
    en: {T:"Proceedings of the 8th Annual ACM Symposium on User Interface and Software Technology (UIST'95)", p:"21-28"}
  },
  'Squeak':{
    nombre: "Squeak etoys, children, and learning",
    año: 2010,
    autores: [{A:"Kay",N:"A"}],
    url: 'http://www.squeakland.org/resources/articles/'
  },
  'SnapWeb':{
    nombre: "Snap!",
    año: 2010,
    autores: [{A:"Harvey",N:"B"},{A:"Mönig",N:"H"}],
    url: 'https://snap.berkeley.edu/'
  },
  'Boxer':{
    nombre: "Boxer: A reconstructible computational medium",
    año: 1986,
    autores: [{A:"diSessa",N:"A"},{A:"Abelson",N:"H"}],
    en: {C:"ACMComm_29_9", v:29, n:9, p:"859-868"}
  },
  'fromImperativeToVisual':{
    nombre: "Programming osmosis: Knowledge transfer from imperative to visual programming environments",
    año: 2007,
    autores: [{A:"Parsons",N:"Dale"},{A:"Haden",N:"Patricia"}],
    en: {T:"Proceedings of The Twentieth Annual NACCQ Conference", l:"Hamilton, New Zealand", p:"209-215"},
    tags: ["Transferencia"],
    url: "https://citeseerx.ist.psu.edu/document?repid=rep1&type=pdf&doi=090dc279284abaa53204564484a8cadef7f0df70",
    citas: [
      {id:'Psychology_of_Programming', desc:'Posible causa de la dificultad de aprender a programar: diferencia en cómo piensan las personas y las computadoras'},
      {id:'McKeown_2004', desc:'Los primeros estudios con entornos visuales son prometedores'},
      {id:'Adelson_et_al_1985', desc:'Ser experto en programación no es sólo aprender la sintaxis sino también visualizar una solución como lo haría una computadora (en contraste a un principiante que sólo la ve como lo haría una persona)'},
      {id:'Davies_1990', desc:'Ser experto en programación no es sólo aprender la sintaxis sino también visualizar una solución como lo haría una computadora (en contraste a un principiante que sólo la ve como lo haría una persona)'},
      {id:'Koenemann_1991', desc:'Ser experto en programación no es sólo aprender la sintaxis sino también visualizar una solución como lo haría una computadora (en contraste a un principiante que sólo la ve como lo haría una persona)'},
      {id:'Fix_Widenbeck_Scholtz_1993', desc:'Etapas de novato a experto para terminar pensando como una computadora'},
      {id:'lookingGlass', desc:['Dificultades para transferencia Alice -> C++/Java (no ven la relación)','Alice es sólo un juego, no es programación']}
    ]
  },
  'Ateeq2014':{
    nombre: "C++ or Python? Which One to Begin with: A Learner's Perspective",
    año: 2014,
    autores: [{A:"Ateeq",N:"Muhammad"},{A:"Habib",N:"Hina"},{A:"Umer",N:"Adnan"},{A:"Rehman",N:["Muzammil","Ul"]}],
    en: {T:"2014 International Conference on Teaching and Learning in Computing and Engineering", f:{a:2014,m:4}, p:"64-69", c:"IEEE"},
    isbn: "978-1-4799-3592-5",
    doi: "10.1109/LaTiCE.2014.20",
    web: "https://ieeexplore.ieee.org/document/6821830/"
  },
  'lookingGlass':{
    nombre: "Through the looking glass: teaching CS0 with Alice",
    año: 2007,
    autores: [{A:"Powers",N:"Kris"},{A:"Ecott",N:"Stacey"},{A:"Hirshfield",N:["Leanne","M"]}],
    en: {C:"SIGCSE_2007", p:"213-217"},
    url: 'https://dl.acm.org/doi/pdf/10.1145/1227310.1227386'
  },
  'usingAlice':{
    nombre: "Using Alice in CS1: A quantitative experiment",
    año: 2010,
    autores: "Garlick, R. and Cankaya, E.C.",
    en: {C:"ITiCSE_CONF_2010", p:"165-168"}
  },
  'opinionsOnAlice':{
    nombre: "Student opinions of Alice in CS1",
    año: 2008,
    autores: "Cliburn, D.C.",
    en: "Frontiers in Education Conference, 2008, T3B-1."
  },
  'bridgingTheGap':{
    nombre: "Bridging the Gap: the Role of Mediated Transfer for Computer Programming",
    año: 2012,
    autores: "Chetty, J. and Barlow-Jones, G.",
    en: "Proc. of Comp. Sci & Inf. Tech. 43.",
    tags: ["Transferencia"]
  },
  'PencilCode1':{
    nombre: "A Preview of Pencil Code: A Tool for Developing Mastery of Programming",
    año: 2014,
    autores: "Bau, D. and Bau, D.A.",
    en: {T:"Proc. of the Programming for Mobile & Touch", p:"21-24"}
  },
  'PencilCode2':{
    nombre: "Pencil code: Block code for a text world",
    año: 2015,
    autores: [{A:"Bau",N:"David"},{A:"Bau",N:["D","Anthony"]},{A:"Dawson",N:"Mathew"},{A:"Pickens",N:["C","Sydney"]}],
    en: {C:"IDC_2015", p:"445-448"},
    tags: ["Bloques"]
  },
  'AliceToJava':{
    nombre: "Mediated transfer: Alice 3 to Java",
    año: 2012,
    autores: [{A:"Dann",N:"Wanda"},{A:"Cosgrove",N:"Dennis"},{A:"Slater",N:"Don"},{A:"Culyba",N:"Dave"},{A:"Cooper",N:"Stephen"}],
    en: {C:"SIGCSE_2012", p:"141-146"},
    tags: ["Transferencia"],
    url: 'http://www.alice.org/wp-content/uploads/2017/04/MediatedTransfer.pdf',
    // REVISAR :
    resumen: '1H_ZP44XQbxxHiaMvsDy22fE3ZsF4CblV_I3aemJa-0M',
    citas: [
      {id:'LearningAlice', n:5, desc:['las estrategias de problem-solving de Alice 2','Alice 2 ha servido para evitar el abandono de estudiantes en riesgo (sobre todo mujeres y minorías subrepresentadas)']},
      {id:'AliceModelPaint', n:16, desc:'Herramienta Alice'},
      {id:'Alice98', n:17, desc:'Herramienta Alice'},
      {id:'BlueJ', n:20, desc:'Herramienta BlueJ (para aprender Java)'},
      {id:'Greenfoot', n:12, desc:'Herramienta Greenfoot (para aprender Java)'},
      {id:'ObjectsFirst', n:4, desc:'Alice 2 ha servido para evitar el abandono de estudiantes en riesgo (sobre todo mujeres y minorías subrepresentadas)'},
      {id:'ObjectsState', n:6, desc:'Alice 2 ha servido para evitar el abandono de estudiantes en riesgo (sobre todo mujeres y minorías subrepresentadas)'},
      {id:'newInstructionalApproach', n:14, desc:'Resultados anteriores de esta investigación: Alice duplica el ratio de retención de estudiantes en riesgo'},
      {id:'AliceFirst', n:15, desc:'Alice incrementa el ratio de aprobación y decrementa el de abandono'},
      {id:'lookingGlass', n:19, desc:'Alice 2 no alcanza para generar confianza en les estudiantes cuando transicionan a Java'},
      {id:'MindfulSchool', n:7, desc:'El aprendizaje debe ser transferible'},
      {id:'Teach4Transfer', n:21, desc:['El aprendizaje debe ser transferible','Anécdota: a une estudiante de física le pareció injusto que usen un ejemplo de un edificio en clase y después evalúen un pozo en el parcial','Técnicas de enseñanza para transferencia: bridging y hugging']}
    ]
  },
  'Teach4Transfer':{
    nombre: "Teaching for transfer",
    año: 1988,
    autores: [{A:"Perkins",N:["D","N"]},{A:"Salomon",N:"G"}],
    en: {T:"Educational Leadership", v:46, n:1, p:"22-32"},
    tags: ["Transferencia"]
  },
  'BlueJ':{
    nombre: "Guidelines for teaching object orientation with Java",
    año: 2001,
    autores: [{A:"Rolling",N:"M"},{A:"Rosenberg",N:"J"}],
    en: {C:"ITiCSE_CONF_2001", p:"33-36"}
  },
  'Alice98':{
    nombre: "Alice",
    año: 1998,
    autores: [{A:"Pierce",N:"J"},{A:"Cobb",N:"T"},{A:"Pausch",N:"R"}],
    en: {T:"ACM SIGGRAPH 98 Conference abstracts and applications", l:"Orlando, Florida, United States"}
  },
  'AliceModelPaint':{
    nombre: "Alice: Model, paint & animate - easy-to-use interactive graphics for the web",
    año: 2000,
    autores: [{A:"Pausch",N:"R"},{A:"Forlines",N:"C"}],
    en: {T:"SIGGRAPH Comput. Graph", n:34, v:2, p:"42-43"}
  },
  'AliceFirst':{
    nombre: "Using Alice 2.0 as a first language",
    año: 2008,
    autores: [{A:"Mullins",N:"P"},{A:"Whitfield",N:"D"},{A:"Conlon",N:"M"}],
    en: {C:"CSinCollege_24_3", p:"136-143"}
  },
  'newInstructionalApproach':{
    nombre: "Evaluating the effectiveness of a new instructional approach",
    año: 2004,
    autores: [{A:"Moskal",N:"Barbara"},{A:"Lurie",N:"Deborah"},{A:"Cooper",N:"Stephen"}],
    en: {C:"SIGCSE_2004", p:"75-79"},
    url: "https://www.researchgate.net/publication/221538824_Evaluating_the_effectiveness_of_a_new_instructional_approach"
  },
  'Greenfoot':{
    nombre: "Introduction to Programming with Greenfoot - Object-Oriented Programming in Java with Games and Simulations",
    año: 2009,
    autores: [{A:"Kölling",N:"Michael"}],
    editorial: "Pearson Education"
  },
  'MindfulSchool':{
    nombre: "The Mindful School: How to Teach for Transfer",
    año: 1991,
    autores: [{A:"Forgarty",N:"R"},{A:"Perkins",N:"D"},{A:"Barell",N:"J"}],
    editorial: "Palatine, IL: IRI/Skylight Publishing",
    tags: ["Transferencia"]
  },
  'ObjectsState':{
    nombre: "Objects: Visualization of behavior and state",
    año: 2003,
    autores: [{A:"Dann",N:"Wanda"},{A:"Dragon",N:"T"},{A:"Cooper",N:"Stephen"},{A:"Dietzler",N:"K"},{A:"Ryan",N:"K"},{A:"Pausch",N:"Randy"}],
    en: {C:"ITiCSE_CONF_2003", p:"84-88"}
  },
  'LearningAlice':{
    nombre: "Learning to program with Alice",
    año: 2005,
    autores: [{A:"Dann",N:["Wanda","P"]},{A:"Cooper",N:"Stephen"},{A:"Pausch",N:"Randy"}],
    editorial: "Prentice-Hall: Upper Saddle River, NJ"
  },
  'LearningAlice2':{
    nombre: "Learning to program with Alice (2nd ed.)",
    año: 2009,
    autores: [{A:"Dann",N:["Wanda","P"]},{A:"Cooper",N:"Stephen"},{A:"Pausch",N:"Randy"}],
    editorial: "Pearson"
  },
  'ObjectsFirst':{
    nombre: "Teaching Objects-First in Introductory Computer Science",
    año: 2003,
    autores: [{A:"Cooper",N:"Stephen"},{A:"Dann",N:"Wanda"},{A:"Pausch",N:"Randy"}],
    en: {C:"SIGCSEBull_35_1", p:"191-195"}
  },
  'NonMajorsCC':{
    nombre: "Design Process for a Non-majors Computing Course",
    año: 2005,
    autores: [{A:"Guzdial",N:"M"},{A:"Forte",N:"A"}],
    en: {C:"SIGCSE_2005", p:"361-365"}
  },
  'UBAXXII':{
    nombre: "La universidad en la cárcel: Programa UBA XXII",
    año: 2006,
    autores: [{A:"Laferriere",N:"Marta"}],
    editorial: "La Plata, Editorial Universidad"
  },
  'Laferriere2019':{
    nombre: "Programa UBA XXII: herramienta para la construcción de ciudadanía",
    año: 2019,
    autores: [{A:"Laferriere",N:"Marta"}],
    editorial: "Universidad de La Plata. Facultad de Ciencias Sociales. Carrera de Trabajo Social"
  },
  'Lescano2012':{
    nombre: "Estímulo educativo en contexto de encierro. La ley 26.695, un nuevo instrumento legal que garantiza y asegura el acceso a la educación de los internos del sistema penitenciario",
    año: 2012,
    autores: [{A:"Lescano",N:["Mónica","A"]}],
    en:{T:"Revista Pensamiento Penal", n:145}
  },
  'SNEEP2022':{
    nombre: "Sistema Nacional de Estadísticas sobre Ejecución de la Pena (SNEEP) - Informe 2022",
    año: 2022,
    autores: "{Dirección Nacional de Política Criminal en materia de Justicia y Legislación Penal}",
    web: "https://www.argentina.gob.ar/justicia/politicacriminal/estadisticas/sneep"
  },
  'Silva2024':{
    nombre: "What Learning Strategies are Used by Programming Students? A Qualitative Study Grounded on the Self-regulation of Learning Theory",
    año: 2024,
    autores: [{A:"Silva",N:"Leonardo"},{A:"Mendes",N:"António"},{A:"Gomes",N:"Anabela"},{A:"Fortes",N:"Gabriel"}],
    en:{C:"TOCE_24_1", p:"1-26", a:9},
    doi: "10.1145/3635720",
    web: "doi"
  },
  'Loksa2022':{
    nombre: "Metacognition and self-regulation in programming education: Theories and exemplars of use",
    año: 2022,
    autores: [{A:"Loksa",N:"Dastyni"},{A:"Margulieux",N:["Lauren","E"]},{A:"Becker",N:["Brett","A"]},{A:"Craig",N:"Michelle"},{A:"Denny",N:"Paul"},{A:"Pettit",N:["Raymond","S"]},{A:"Prather",N:"James"}],
    en:{C:"TOCE_22_4", p:"1-31", a:39},
    doi: "10.1145/3487050",
    web: "doi"
  },
  'fromScratchToReal':{
    nombre: "From Scratch to ``Real'' Programming",
    año: 2015,
    autores: [{A:"Armoni",N:"Michal"},{A:"Meerbaum-Salant",N:"Orni"},{A:"Ben-Ari",N:"Mordechai"}],
    en: {C:"TOCE_14_4", a:25, p:"1-15"},
    doi: '10.1145/2677087',
    tags: ["Bloques > Texto"],
    // REVISAR :
    drive: '1REbH4MhH3O2BI5yxwZm65c8G6etweOvl',
    // REVISAR :
    resumen: '1uI7wOkOaR4-ARDPzgnuc3qjf_GxUNMLGLVdyzfmtaKI',
    citas: [
      {id:'whyDontChooseCS', desc:'Estereotipo de que CS es sólo para nerds'},
      {id:'WomenInComp', desc:'Estereotipo de que CS es sólo para varones'},
      {id:'habitsInScratch', desc:['Investigación previa en la que descubrimos que algunos conceptos se aprenden mejor que otros y sugerimos formas de mejorar el aprendizaje con entrenamiento docente y desarrollo de material adecuado','Trabajo previo usando Scratch','Desarrollamos una taxonomía para clasificar los aprendizajes en CS']},
      {id:'CSUnpluggedWeb', desc:'Actividades sin computadoras (CS Unplugged)'},
      {id:'magicShows', desc:'Actividades sin computadoras (magic shows)'},
      {id:'viewsAttitudesNIntentios', desc:'Investigación previa en la que mostramos que no hay mejora notable tras haber hecho actividades de CS Unplugged y sugerimos que las actividades deben más que sólo diversión y deben estar ligadas explícitamente a CS'},
      {id:'AbenteurInformatik', desc:'Abenteur Informatik: Actividades Unplugged que sí están conectadas a temas de CS'},
      {id:'EnvTaxonomy', desc:'Survey de entornos visuales'},
      {id:'Scratch', desc:'Herramienta Scratch'},
      {id:'LearningAlice2', desc:'Herramienta Alice'},
      {id:'Robots4Kids', desc:'La robótica es muy usada para introducir Ciencia y Tecnología'},
      {id:'HardFun', desc:'Término hard fun: I have no doubt that this kid called the work fun because it was hard rather than in spite of being hard'},
      {id:'ScratchForCS', desc:['Usan Scratch durante una semana en un curso universitario antes de introducir Java','A les estudiantes les sirvió para aprender las ideas aunque no la sintaxis']},
      {id:'ScratchInCS1', desc:'Usaron Scratch 3 semanas y reportaron que les sirvió para hacer la transferencia'},
      {id:'AliceToJava', desc:'Mediated transfer con Alice para después enseñar Java: las notas aumentaron al menos un 10%'},
      {id:'ProcessOfEducation', desc:'Concepto de "Spiral Curriculum": cada tópico se repite, cada vez con más profundidad'},
      {id:'TheoryOfInstruction', desc:'3 etapas del aprendizaje: Enactive, Iconic, Symbolic'},
      {id:'didacticsCS', desc:'Curso Foundations of Computer Science'},
      {id:'GroundedTheory', desc:'grounded theory: a partir de entrevistas a les estudiantes, encontrar patrones y clasificarlos'},
      {id:'TaxonomySOLO', desc:'Taxonomía SOLO'},
      {id:'objetivosEducativos', desc:'Taxonomía de Bloom revisada'},
      {id:'Jeliot', desc:'el uso de Jeliot (un programa para hacer animaciones) benefició principalmente a estudiantes en "middle third" (capaces de aprender pero no sobresalir)'},
      {id:'whyDropCS1', desc:'muches estudiantes abandonan por razones afectivas'}
    ]
  },
  'whyDropCS1':{
    nombre: "Why students drop out CS1 course?",
    año: 2006,
    autores: [{A:"Kinnunen",N:"Päivi"},{A:"Malmi",N:"Lauri"}],
    en: {C:"ICER_WkSp_2006", p:"97-108"}
  },
  'Jeliot':{
    nombre: "The Jeliot 2000 program animation system",
    año: 2003,
    autores: [{A:["Ben-Bassat","Levy"],N:"Ronit"},{A:"Ben-Ari",N:"Mordechai"},{A:"Uronen",N:["Pekka","A"]}],
    en: {C:"Comp&Educ_40_1", p:"1-15"}
  },
  'TaxonomySOLO':{
    nombre: "Evaluating the Quality of Learning: The SOLO Taxonomy (Structure of the Observed Learning Outcome)",
    año: 1982,
    autores: [{A:"Biggs",N:["John","B"]},{A:"Collis",N:["kevin","F"]}],
    editorial: "Academic Press, New York, NY"
  },
  'GroundedTheory':{
    nombre: "The Discovery of Grounded Theory: Strategies for Qualitative Research",
    año: 1975,
    autores: [{A:"Glaser",N:"Barney"},{A:"Strauss",N:"Anselm"}],
    editorial: "Aldine, Chicago, IL"
  },
  'ProcessOfEducation':{
    nombre: "The Process of Education",
    año: 1960,
    autores: [{A:"Bruner",N:["Jerome","S"]}],
    editorial: "Harvard University Press, Cambridge, MA"
  },
  'TheoryOfInstruction':{
    nombre: "Toward a Theory of Instruction",
    año: 1966,
    autores: [{A:"Bruner",N:["Jerome","S"]}],
    editorial: "Belknap Press, Cambridge, MA"
  },
  'ScratchInCS1':{
    nombre: "Starting with Scratch in CS1",
    año: 2009,
    autores: [{A:"Wolz",N:"Ursula"},{A:"Leitner",N:["Henry","H"]},{A:"Malan",N:["David","J"]},{A:"Maloney",N:"John"}],
    en: {C:"SIGCSEBull_41_1", p:"2-3"}
  },
  'HardFun':{
    nombre: "Hard Fun",
    año: 2002,
    autores: [{A:"Papert",N:"Seymour"}],
    url: 'http://www.papert.org/articles/HardFun.html'
  },
  'AbenteurInformatik':{
    nombre: "Abenteur Informatik",
    año: 2008,
    autores: [{A:"Gallenbacher",N:"Jens"}],
    url: 'http://www.abenteuer-informatik.de/'
  },
  'CSUnpluggedWeb':{
    nombre: "Computer Science Unplugged",
    año: 2005,
    autores: [{A:"Bell",N:"Tim"},{A:"Witten",N:["Ian","H"]},{A:"Fellows",N:"Michael"}],
    tags: ["Unplugged"],
    url: 'https://www.csunplugged.org/es/'
  },
  'viewsAttitudesNIntentios':{
    nombre: "CS Unplugged and middle-school students' views, attitudes, and intentions regarding CS",
    año: 2012,
    autores: [{A:"Taub",N:"Rivka"},{A:"Armoni",N:"Michal"},{A:"Ben-Ari",N:"Mordechai"}],
    en: {C:"TOCE_12_2", p:"8"},
    doi: '10.1145/2160547.2160551',
    tags: ["Unplugged"]
  },
  'magicShows':{
    nombre: "Engaging with computer science through magic shows",
    año: 2008,
    autores: [{A:"Curzon",N:"Paul"},{A:"McOwan",N:["Peter","W"]}],
    en: {C:"SIGCSEBull_40_3", p:"179-183"}
  },
  'Carter2006': {dup: 'whyDontChooseCS'},
  'whyDontChooseCS':{
    nombre: "Why students with an apparent aptitude for computer science don't choose to major in computer science",
    año: 2006,
    autores: [{A:"Carter",N:"Lori"}],
    en: {C:"SIGCSEBull_38_1", p:"27-31"},
    doi: "10.1145/1121341.1121352"
  },
  'Tabet2016': {dup:'AliceToPython'},
  'AliceToPython':{
    nombre: "From Alice to Python. Introducing Text-Based Programming in Middle Schools",
    año: 2016,
    autores: [{A:"Tabet",N:"Nour"},{A:"Gedawy",N:"Huda"},{A:"Alshikhabobakr",N:"Hanan"},{A:"Razak",N:"Saquib"}],
    en: {C:"ITiCSE_CONF_2016", p:"124-129"},
    isbn: '9781450342315',
    issn: "1942647X",
    doi: '10.1145/2899415.2899462',
    web: "https://dl.acm.org/doi/10.1145/2899415.2899462",
    // REVISAR :
    drive: '1Z9COZSSmGsQNZfZtzctdJKTsP7j1Ktwa',
    // REVISAR :
    resumen: '13umtHHnmPDp27dqiej__KTruLe0STqyFctXQcKDwhqA',
    tags: ['Alice','Computing Curriculum','K12','PC','Python','Middle School','Bloques','Bloques > Texto'],
    citas: [
      {id:'Teach4Transfer', n:17, desc:['Uso de Mediated Transfer','Definiciones de Bridging y Hugging en Mediated Transfer']},
      {id:'easy3DScripting', n:6, desc:'Alice es un software que introduce pensamiento computacional y programación mediante la creación de animaciones 3D'},
      {id:'ImprovingWithScratch', n:12, desc:['Alice es un software que introduce pensamiento computacional y programación mediante la creación de animaciones 3D','Los entornos visuales son recomendables para jóvenes ya que promueven una impresión positiva de la programación en comparación a los entornos textuales']},
      {id:'Scratch', n:22, desc:'Scratch motiva a trabajar colaborativamente y aprender pensamiento creativo y razonamiento lógico'},
      {id:'Greenfoot1', n:13, desc:'Greenfoot es una IDE para enseñar Java haciendo juegos'},
      {id:'back2School', n:11, desc:'Aunque no se consideren lenguajes profesionales, se cree que los entornos visuales hacen que la experiencia inicial sea intuitiva y un proceso personal'},
      {id:'AliceGreenfootScratch', n:26, desc:'Alice es de los entornos visuales más exitosos y el único en 3D, lo que lo hace adecuado para storytelling y creación de mundos'},
      {id:'VisualNTextual4Arduino', n:5, desc:'Les estudiantes no sólo se sienten más confiades modificando código visual sino que también tienen una experiencia más positiva que usando texto'},
      {id:'CSPrinciples', n:2, desc:'Al pasar al lenguaje textual les estudiantes usaban su entendimiento lógico del entorno visual y lo aplicaron al texto'},
      {id:'fromScratchToReal', n:4, desc:'El pensamiento relacional (con texto en high school), la motivación y la confianza mejoran significativamente cuando tienen un background con programación visual (en middle school)'},
      {id:'CompThink4Youth', n:14, desc:'Efectividad de Alice para enseñar pensamiento computacional en middle school'},
      {id:'WhyCompThink', n:18, desc:'Efectividad de Alice para enseñar pensamiento computacional en middle school'},
      {id:'AliceMiddleEast', n:21, desc:'Efectividad de Alice para enseñar pensamiento computacional en middle school'},
      {id:'CompThinkMiddleSchool', n:27, desc:'Efectividad de Alice para enseñar pensamiento computacional en middle school'},
      {id:'AliceToJava', n:8, desc:'Usar Alice antes de Java mejoró las notas en un 10% pero hubo problemas con la complejidad de Java en la fase de transferencia'},
      {id:'PythonFirst', n:19, desc:'Python se está usando mucho en cursos introductorios'},
      {id:'CS1WithPython', n:23, desc:'Python se está usando mucho en cursos introductorios'},
      {id:'programmingEd4Primary', n:25, desc:'Python se está usando mucho en cursos introductorios'},
      {id:'PythonAsFirst', n:28, desc:'Python se está usando mucho en cursos introductorios'},
      {id:'AliceUK', n:20, desc:'Detalles de la currícula Alice y los resultados de su implementación'}
    ]
  },
  'PythonAsFirst':{
    nombre: "Python as a first language",
    año: 1999,
    autores: [{A:"Zelle",N:["J","M"]}],
    en: {T:"Proceedings of 13th Annual Midwest Computer Conference", v:2, p:145}
  },
  'programmingEd4Primary':{
    nombre: "Programming education for primary school children using a textual programming language",
    año: 2015,
    autores: [{A:"Tsukamoto",N:"H"},{A:"Takemura",N:"Y"},{A:"Nagumo",N:"H"},{A:"Ikeda",N:"I"},{A:"Monden",N:"A"},{A:"Matsumoto",N:["K","I"]}],
    en: {T:"IEEE Frontiers in Education Conference (FIE)", p:"1-7"}
  },
  'AliceUK':{
    nombre: "Alice in UK An Alice Based Implementation of UK National Computing Curriculum",
    año: 2015,
    autores: [{A:"Razak",N:["S","G"]}],
    en: {T:"Computer Science Education Innovation & Technology (CSEIT)", l:"Singapore"}
  },
  'AliceMiddleEast':{
    nombre: "Alice in the Middle East",
    año: 2016,
    autores: [{A:"Razak",N:["S","H"]}],
    en: {C:"SIGCSE_2016"}
  },
  'PythonFirst':{
    nombre: "Python First: A lab-based digital introduction to computer science",
    año: 2006,
    autores: [{A:"Radenski",N:"A"}],
    en: {C:"SIGCSEBull_38_3", p:"197-201"}
  },
  'CSPrinciples':{
    nombre: "Computer science principles: analysis of a proposed advanced placement course",
    año: 2013,
    autores: [{A:["Arpaci","Dusseau"],N:"A"},{A:"Astrachan",N:"O"},{A:"Barnett",N:"D"},{A:"Bauer",N:"M"},{A:"Carrell",N:"M"},{A:"Dovi",N:"R"},{A:"Franke",N:"B"},{A:"Gardner",N:"C"},{A:"Gray",N:"J"},{A:"Griffin",N:"J"},{A:"Kick",N:"R"}],
    en: {C:"SIGCSE_2013", p:"251-256"}
  },
  'VisualNTextual4Arduino':{
    nombre: "End-user experiences of visual and textual programming environments for Arduino",
    año: 2013,
    autores: [{A:"Booth",N:"T"},{A:"Stumpf",N:"S"}],
    en: {T:"End-User Development", c:"Berlin Heidelberg: Springer", p:"25-39"}
  },
  'back2School':{
    nombre: "Computer programming goes back to school",
    año: 2015,
    autores: [{A:"Kafai",N:["Y","B"]},{A:"Burke",N:"Q"}],
    en: {T:"Education Week", p:"61-65"}
  },
  'ImprovingWithScratch':{
    nombre: "Improving introductory programming with Scratch?",
    año: 2011,
    autores: [{A:"Kaucic",N:"B"},{A:"Asic",N:"T"}],
    en: {T:"MIPRO, 2011 Proceedings of the 34th International Convention", p:"1095-1100"}
  },
  'easy3DScripting':{
    nombre: "Alice: Easy-to-learn 3D scripting for novices",
    año: 1997,
    autores: [{A:"Conway",N:["M","J"]}],
    editorial: "School of Engineering and Applied Science, University of Virginia, Charlottesville, VA"
  },
  'MigrationTranslation':{
    nombre: "Language Migration in non-CS Introductory Programming through Mutual Language Translation Environment., 185-190",
    año: 2015,
    autores: "Matsuzawa, Y. et al"
  },
  'IntroCS':{
    nombre: "Introducing students to computer science with programmes that don't emphasise programming",
    año: 2011,
    autores: [{A:"Bell", N:"Tim"}, {A:"Curzon", N:"Paul"}, {A:"Cutts", N:"Quintin"}, {A:"Dagiene", N:"Valentina"}, {A:"Haberman", N:"Bruria"}],
    en: {C:"ITiCSE_CONF_2011", p:391},
    doi: "10.1145/1999747.1999904",
    // REVISAR :
    drive: '1_zSGAcn-XlGZlnnoJ2WRipxQ9NXKsYJa'
  },
  'TransformingUS':{
    nombre: "Transforming us education with computer science",
    año: 2014,
    autores: [{A:"Partovi",N:"Hadi"}],
    en: {C:"SIGCSE_2014", p:"5-6"},
    // REVISAR :
    drive: '1P5gDKB1Ls1DlMNODyvplvPdfuax4Z8pN'
  },
  'AlFarsi2024':{
    nombre: "Systematic Literature Review for Smart Mobile Learning in Programming Courses",
    año: 2024,
    autores: [{A:"Alfarsi",N:"Ghaliya"},{A:"Tawafak",N:"Ragad"},{A:"Alyoussef",N:"Ibrahim"},{A:"Al-Rahmi",N:"Waleed"}],
    en: {T:"International Journal of Interactive Mobile Technologies (iJIM)", v:18, p:"129-142"},
    doi: "10.3991/ijim.v18i12.46299"
  },
  'AmroRomli2019':{
    nombre: "Investigation on the Learning Programming Techniques via Mobile Learning Application",
    año: 2019,
    autores: [{A:"Amro",N:["Jamal","Salem"]},{A:"Romli",N:"Rohaida"}],
    en: {T:"2019 4th International Conference and Workshops on Recent Advances and Innovations in Engineering (ICRAIE)", p:"1-7"},
    doi: "10.1109/ICRAIE47735.2019.9037764"
  },
  'Chen2016':{
    nombre: "Researching for better instructional methods using AB experiments in MOOCs: results and challenges",
    año: 2016,
    autores: [{A:"Chen",N:"Zhongzhou"},{A:"Chudzicki",N:"Christopher"},{A:"Palumbo",N:"Daniel"},{A:"Alexandron",N:"Giora"},{A:"Choi",N:"Youn-Jeng"},{A:"Zhou",N:"Qian"},{A:"Pritchard",N:"David"}],
    en: {T:"Research and Practice in Technology Enhanced Learning", v:11},
    doi: "10.1186/s41039-016-0034-4"
  },
  'Deterding2011':{
    nombre: "From Game Design Elements to Gamefulness: Defining Gamification",
    año: 2011,
    autores: [{A:"Deterding",N:"Sebastian"},{A:"Dixon",N:"Dan"},{A:"Khaled",N:"Rilla"},{A:"Nacke",N:"Lennart"}],
    en: {T:"Proceedings of the 15th International Academic MindTrek Conference: Envisioning Future Media Environments, MindTrek 2011", v:11, p:"9-15", editorial:"Association for Computing Machinery"},
    doi: "10.1145/2181037.2181040",
    isbn: "9781450308168",
    web: "doi"
  },
  'Flavell1979':{
    nombre: "Metacognition and cognitive monitoring: A new area of cognitive-developmental inquiry",
    año: 1979,
    autores: [{A:"Flavell",N:"John"}],
    en: {T:"American Psychologist", v:34, p:"906-911"},
    doi: "10.1037/0003-066X.34.10.906"
  },
  'Gamage2022':{
    nombre: "A systematic review on trends in using Moodle for teaching and learning",
    año: 2022,
    autores: [{A:"Walpita Gamage",N:"Sithara"},{A:"Ayres",N:"Jennifer"},{A:"Behrend",N:"Monica"}],
    en: {T:"International Journal of STEM Education", v:9},
    doi: "10.1186/s40594-021-00323-x"
  },
  'Nambiar2020':{
    nombre: "Coding as an Essential Skill in the Twenty-First Century",
    año: 2020,
    autores: [{A:"Nambiar",N:"Raman"}],
    en: {T:"Anticipating and Preparing for Emerging Skills and Jobs: Key Issues, Concerns, and Prospects", p:"237-243", autores:[{A:"Panth",N:"Brajesh"},{A:"Maclean",N:"Rupert"}], editorial:"Springer Singapore"},
    isbn: "978-981-15-7018-6",
    doi: "10.1007/978-981-15-7018-6_29",
    web: "doi"
  },
  'twist-etal-2026-study':{
    nombre: "A Study of {LLM}s' Preferences for Libraries and Programming Languages",
    año: 2026,
    autores: [{A:"Twist",N:"Lukas"},{A:"Harman",N:"Mark"},{A:"Syme",N:"Don"},{A:"Noppen",N:"Joost"},{A:"Yannakoudakis",N:"Helen"},{A:"Nauck",N:"Detlef"},{A:"Zhang",N:["Jie","M"]}],
    en: {T:"Findings of the {A}ssociation for {C}omputational {L}inguistics: {ACL} 2026", p:"331-351", autores:[{A:"Liakata",N:"Maria"},{A:"Moreira",N:["Viviane","P"]},{A:"Zhang",N:"Jiajun"},{A:"Jurgens",N:"David"}], editorial:"Association for Computational Linguistics"},
    isbn: "979-8-89176-395-1",
    doi: "10.18653/v1/2026.findings-acl.15",
    web: "https://aclanthology.org/2026.findings-acl.15/"
  },
  'raihan2026taxonomy':{
    nombre: "A Taxonomy of Programming Languages for Code Generation",
    año: 2026,
    autores: [{A:"Raihan",N:"Nishat"},{A:"Newman",N:"Christian"},{A:"Zampieri",N:"Marcos"}],
    web: "https://arxiv.org/abs/2604.00239"
  },
  'Sailer2020':{
    nombre: "The Gamification of Learning: a Meta-analysis",
    año: 2020,
    autores: [{A:"Sailer",N:"Michael"},{A:"Homner",N:"Lisa"}],
    en: {T:"Educational Psychology Review", v:32, p:"77-112"},
    doi: "10.1007/s10648-019-09498-w"
  },
  'Shute2008':{
    nombre: "Focus on Formative Feedback",
    año: 2008,
    autores: [{A:"Shute",N:"Valerie"}],
    en: {T:"Review of Educational Research", v:78, p:"153-189"},
    doi: "10.3102/0034654307313795"
  },
  'Messer2024':{
    nombre: "Automated Grading and Feedback Tools for Programming Education: A Systematic Review",
    año: 2024,
    autores: [{A:"Messer",N:"Marcus"},{A:"Brown",N:"Neil C. C."},{A:"Kölling",N:"Michael"},{A:"Shi",N:"Miaojing"}],
    en: {T:"ACM Trans. Comput. Educ.", v:24, n:1, editorial:"Association for Computing Machinery"},
    doi: "10.1145/3636515",
    web: "doi"
  },
  'Shortt2023':{
    nombre: "Gamification in mobile-assisted language learning: A systematic review of Duolingo literature from public release of 2012 to early 2020",
    año: 2021,
    autores: [{A:"Shortt",N:"Mitchell"},{A:"Tilak",N:"Shantanu"},{A:"Kuznetcova",N:"Irina"},{A:"Martens",N:"Bethany"},{A:"Akinkuolie",N:"Babatunde"}],
    en: {T:"Computer Assisted Language Learning", v:36},
    doi: "10.1080/09588221.2021.1933540"
  },
  'Zimmerman2016':{
    nombre: "Arithmetic on Your Phone: A Large Scale Investigation of Simple Additions and Multiplications",
    año: 2016,
    autores: [{A:"Zimmerman",N:"Federico"},{A:"Shalom",N:"Diego"},{A:"González",N:"Pablo"},{A:"Garrido",N:"Juan"},{A:"Heduan",N:"Facundo"},{A:"Dehaene",N:"Stanislas"},{A:"Sigman",N:"Mariano"},{A:"Rieznik",N:"Andres"}],
    en: {T:"PLOS ONE", v:11, p:"e0168431"},
    doi: "10.1371/journal.pone.0168431"
  },
  'Narasareddy2018':{
    nombre: "Gamification in Computer Science Education: a Systematic Literature Review",
    año: 2018,
    autores: [{A:"Narasareddygari",N:["Mourya","Reddy"]},{A:"Walia",N:"Gursimran"},{A:"Radermacher",N:"Alex"}],
    doi: "10.18260/1-2--30554"
  },
  'Mills2025':{
    nombre: "Coding and Computational Thinking Across the Curriculum: A Review of Educational Outcomes",
    año: 2025,
    autores: [{A:"Mills",N:["Kathy","A"]},{A:"Cope",N:"Jason"},{A:"Scholes",N:"Laura"},{A:"Rowe",N:"Lesley"}],
    en: {T:"Review of Educational Research"},
    doi: "10.3102/00346543241241327"
  },
  'Mejeh2025':{
    nombre: "Co-design: From Understanding to Prototyping an Adaptive Learning Technology to Enhance Self-regulated Learning",
    año: 2025,
    autores: [{A:"Mejeh",N:"Mathias"},{A:"Sarbach",N:"Laurent"}],
    en: {T:"Technology, Knowledge and Learning", v:30, p:"1021-1046"},
    doi: "10.1007/s10758-024-09788-5"
  },
  'Colliot2024':{
    nombre: "What makes tablet-based learning effective? A study of the role of real-time adaptive feedback",
    año: 2024,
    autores: [{A:"Colliot",N:"Tiphaine"},{A:"Krichen",N:"Oussema"},{A:"Girard",N:"Nicolas"},{A:"Anquetil",N:"Éric"},{A:"Jamet",N:"Éric"}],
    en: {T:"British Journal of Educational Technology", v:55, p:"2278-2295"},
    doi: "10.1111/bjet.13439"
  },
  'Cigdem2024':{
    nombre: "Unlocking student engagement and achievement: The impact of leaderboard gamification in online formative assessment for engineering education",
    año: 2024,
    autores: [{A:"Cigdem",N:"Harun"},{A:"Ozturk",N:"Mustafa"},{A:"Karabacak",N:"Yasin"},{A:"Atik",N:"Nihan"},{A:"Gürkan",N:"Serkan"},{A:"Aldemir",N:["Mehmet","Haldun"]}],
    en: {T:"Education and Information Technologies", v:29, p:"24835-24860"},
    doi: "10.1007/s10639-024-12845-2"
  },
  'Othman2024':{
    nombre: "Real-Time Smart Feedback System for Effective Course Evaluation",
    año: 2024,
    autores: [{A:"Othman",N:"Sarah"},{A:"Rawlins",N:"Melvin"},{A:"Ghanavati",N:"Amin"}],
    en: {T:"ASEE Annual Conference Proceedings"}
  },
  'Keuning2017':{
    nombre: "Code Quality Issues in Student Programs",
    año: 2017,
    autores: [{A:"Keuning",N:"Hieke"},{A:"Heeren",N:"Bastiaan"},{A:"Jeuring",N:"Johan"}],
    en: {C:"ITiCSE_CONF_2017", p:"110-115", editorial:"Association for Computing Machinery"},
    isbn: "9781450347044",
    doi: "10.1145/3059009.3059061",
    web: "doi"
  },
  'Keuning2018':{
    nombre: "A Systematic Literature Review of Automated Feedback Generation for Programming Exercises",
    año: 2018,
    autores: [{A:"Keuning",N:"Hieke"},{A:"Jeuring",N:"Johan"},{A:"Heeren",N:"Bastiaan"}],
    en: {C:"TOCE_19_1", editorial:"Association for Computing Machinery"},
    doi: "10.1145/3231711",
    web: "doi"
  },
  'Rechtackova2025':{
    nombre: "Code Quality Defects in Introductory Programming",
    año: 2025,
    autores: [{A:"Řechtáčková",N:"Anna"},{A:"Pelánek",N:"Radek"},{A:"Effenberger",N:"Tomáš"}],
    en: {T:"ACM Trans. Comput. Educ.", v:25, n:4, editorial:"Association for Computing Machinery"},
    doi: "10.1145/3749996",
    web: "doi"
  },
  'Ala-Mutka2004':{
    nombre: "Assessment Process for Programming Assignments",
    año: 2004,
    autores: [{A:"Ala-Mutka",N:"Kirsti"},{A:"Jarvinen",N:"Hannu-Matti"}],
    en: {T:"Proceedings of the IEEE International Conference on Advanced Learning Technologies", p:"181-185", editorial:"IEEE Computer Society"},
    isbn: "0769521819"
  },
  'Effenberger2022':{
    nombre: "Code Quality Defects across Introductory Programming Topics",
    año: 2022,
    autores: [{A:"Effenberger",N:"Tomáš"},{A:"Pelánek",N:"Radek"}],
    en: {C:"SIGCSE_2022", v:1, p:"941-947", editorial:"Association for Computing Machinery"},
    isbn: "9781450390705",
    doi: "10.1145/3478431.3499415",
    web: "doi"
  },
  'Camp2017':{
    nombre: "Generation CS: the growth of computer science",
    año: 2017,
    autores: [{A:"Camp",N:"Tracy"},{A:"Adrion",N:["W.","Richards"]},{A:"Bizot",N:"Betsy"},{A:"Davidson",N:"Susan"},{A:"Hall",N:"Mary"},{A:"Hambrusch",N:"Susanne"},{A:"Walker",N:"Ellen"},{A:"Zweben",N:"Stuart"}],
    en: {T:"ACM Inroads", v:8, n:2, p:"44-50", editorial:"Association for Computing Machinery"},
    issn: "2153-2184",
    doi: "10.1145/3084362",
    web: "doi"
  },
  'Alberola2014':{
    nombre: "Using Feedback for Improving the Learning Process in Programming Courses",
    año: 2014,
    autores: [{A:"Alberola",N:["Juan","M"]},{A:"García-Fornes",N:"Ana"}],
    en: {T:"IEEE Revista Iberoamericana de Tecnologias del Aprendizaje", v:9, n:2, p:"49-56"},
    doi: "10.1109/RITA.2014.2317529"
  },
  'Stegeman2016':{
    nombre: "Designing a rubric for feedback on code quality in programming courses",
    año: 2016,
    autores: [{A:"Stegeman",N:"Martijn"},{A:"Barendsen",N:"Erik"},{A:"Smetsers",N:"Sjaak"}],
    en: {T:"Proceedings of the 16th Koli Calling International Conference on Computing Education Research", p:"160-164", editorial:"Association for Computing Machinery"},
    isbn: "9781450347709",
    doi: "10.1145/2999541.2999555",
    web: "doi"
  },
  'Bormuth1970':{
    nombre: "On the theory of achievement test items",
    año: 1970,
    autores: [{A:"Bormuth",N:["John","R"]},{A:"Menzel",N:"Peter"}],
    web: "https://api.semanticscholar.org/CorpusID:142251136"
  },
  'Khoirul2025':{
    nombre: "Prompt Engineering and the Effectiveness of Large Language Models in Enhancing Human Productivity",
    año: 2025,
    autores: [{A:["Khoirul","Anam"],N:"Rizal"}],
    doi: "10.31219/osf.io/ad9y5_v1"
  },
  'Sarsa2022':{
    nombre: "Automatic Generation of Programming Exercises and Code Explanations Using Large Language Models",
    año: 2022,
    autores: [{A:"Sarsa",N:"Sami"},{A:"Denny",N:"Paul"},{A:"Hellas",N:"Arto"},{A:"Leinonen",N:"Juho"}],
    en: {C:"ICER_2022", p:"27-43"},
    doi: "10.1145/3501385.3543957"
  },
  'Chan2025':{
    nombre: "Automatic item generation in various STEM subjects using large language model prompting",
    año: 2025,
    autores: [{A:"Chan",N:["Kuang","Wen"]},{A:"Ali",N:"Farhan"},{A:"Park",N:"Joonhyeong"},{A:"Sham",N:["Kah","Shen","Brandon"]},{A:"Tan",N:["Erdalyn","Yeh","Thong"]},{A:"Chong",N:["Francis","Woon","Chien"]},{A:"Qian",N:"Kun"},{A:"Sze",N:["Guan","Kheng"]}],
    en: {T:"Computers and Education: Artificial Intelligence", v:8, p:"100344"},
    issn: "2666-920X",
    doi: "10.1016/j.caeai.2024.100344",
    web: "https://www.sciencedirect.com/science/article/pii/S2666920X24001474"
  },
  'Doughty2024':{
    nombre: "A Comparative Study of AI-Generated (GPT-4) and Human-crafted MCQs in Programming Education",
    año: 2024,
    autores: [{A:"Doughty",N:"Jacob"},{A:"Wan",N:"Zipiao"},{A:"Bompelli",N:"Anishka"},{A:"Qayum",N:"Jubahed"},{A:"Wang",N:"Taozhi"},{A:"Zhang",N:"Juran"},{A:"Zheng",N:"Yujia"},{A:"Doyle",N:"Aidan"},{A:"Sridhar",N:"Pragnya"},{A:"Agarwal",N:"Arav"},{A:"Bogart",N:"Christopher"},{A:"Keylor",N:"Eric"},{A:"Kultur",N:"Can"},{A:"Savelka",N:"Jaromir"},{A:"Sakr",N:"Majd"}],
    en: {T:"Australian Computing Education Conference", p:"114-123"},
    doi: "10.1145/3636243.3636256"
  },
  'Gierl2016':{
    nombre: "Automatic Item Generation",
    año: 2016,
    autores: [{A:"Gierl",N:"Mark"},{A:"Lai",N:"Hollis"}],
    en: {nombre:"Handbook of test development", p:"410-429", editorial:"Routledge/Taylor & Francis Group"},
    isbn: "9781522573661",
    doi: "10.4018/978-1-5225-7365-4.ch016"
  },
  'Song2024':{
    nombre: "Automatic item generation for educational assessments: a systematic literature review",
    año: 2025,
    autores: [{A:"Song",N:"Yishen"},{A:"Du",N:"Jun"},{A:"Zheng",N:"Qinhua"}],
    en: {T:"Interactive Learning Environments", v:33, p:"1-20"},
    doi: "10.1080/10494820.2025.2482588"
  },
  'Bower2008':{
    nombre: "A taxonomy of task types in computing",
    año: 2008,
    autores: [{A:"Bower",N:"Matt"}],
    en: {C:"ITiCSE_CONF_2008", p:"281-285"},
    doi: "10.1145/1384271.1384346"
  },
  'Burke2025':{
    nombre: "AI-Assisted Exam Variant Generation: A Human-in-the-Loop Framework for Automatic Item Creation",
    año: 2025,
    autores: [{A:"Burke",N:["Charles","MacDonald"]}],
    en: {T:"Education Sciences", v:15, n:8},
    issn: "2227-7102",
    doi: "10.3390/educsci15081029",
    web: "https://www.mdpi.com/2227-7102/15/8/1029"
  },
  'Omopekunola2024':{
    nombre: "Automatic generation of physics items with Large Language Models (LLMs)",
    año: 2024,
    autores: [{A:"Omopekunola",N:["Moses","Oluoke"]},{A:"Kardanova",N:["Elena","Yu"]}],
    en: {T:"REID (Research and Evaluation in Education)", v:10, n:2, p:"168-185"},
    doi: "10.21831/reid.v10i2.76864",
    web: "https://journal.uny.ac.id/index.php/reid/article/view/76864"
  },
  'Hwang2010':{
    nombre: "Number of people required for usability evaluation: the 10±2 rule",
    año: 2010,
    autores: [{A:"Hwang",N:"Wonil"},{A:"Salvendy",N:"Gavriel"}],
    en: {T:"Communications of the ACM", v:53, n:5, p:"130-133"},
    doi: "10.1145/1735223.1735255"
  },
  'Belsare2023':{
    nombre: "Micro-ROS",
    año: 2023,
    autores: [{A:"Belsare",N:"Kaiwalya"},{A:"Rodriguez",N:["Antonio","Cuadros"]},{A:"Sánchez",N:["Pablo","Garrido"]},{A:"Hierro",N:"Juanjo"},{A:"Kołcon",N:"Tomasz"},{A:"Lange",N:"Ralph"},{A:"Lütkebohle",N:"Ingo"},{A:"Malki",N:"Alexandre"},{A:"Losa",N:["Jaime","Martin"]},{A:"Melendez",N:"Francisco"},{A:"Rodriguez",N:["Maria","Merlan"]},{A:"Nordmann",N:"Arne"},{A:"Staschulat",N:"Jan"},{A:"von Mendel",N:"Julian"}],
    en: {T:"Robot Operating System (ROS): The Complete Reference (Volume 7)", p:"3-55", autores:[{A:"Koubaa",N:"Anis"}], editorial:"Springer International Publishing"},
    isbn: "978-3-031-09062-2",
    doi: "10.1007/978-3-031-09062-2_2",
    web: "doi"
  },
  'Turtlebot3':{
    nombre: "Turtlebot 3 as a Robotics Education Platform",
    año: 2020,
    autores: [{A:"Amsters",N:"Robin"},{A:"Slaets",N:"Peter"}],
    en: {T:"Robotics in Education", p:"170-181", autores:[{A:"Merdan",N:"Munir"},{A:"Lepuschitz",N:"Wilfried"},{A:"Koppensteiner",N:"Gottfried"},{A:"Balogh",N:"Richard"},{A:"Obdržálek",N:"David"}], editorial:"Springer International Publishing"},
    isbn: "978-3-030-26945-6"
  },
  'mbot':{
    nombre: "MBot: A Modular Ecosystem for Scalable Robotics Education",
    año: 2024,
    autores: [{A:"Gaskell",N:"Peter"},{A:"Pavlasek",N:"Jana"},{A:"Gao",N:"Tom"},{A:"Narula",N:"Abhishek"},{A:"Lewis",N:"Stanley"},{A:"Jenkins",N:["Odest","Chadwicke"]}],
    en: {T:"2024 IEEE International Conference on Robotics and Automation (ICRA)", p:"18294-18300"},
    doi: "10.1109/ICRA57147.2024.10610587"
  },
  'pedre2010':{
    nombre: "A mobile mini-robot architecture for research, education and popularization of science",
    año: 2010,
    autores: [{A:"Pedre",N:"Sol"},{A:"De Cristóforis",N:"Pablo"},{A:"Caccavelli",N:"Javier"},{A:"Stoliar",N:"Andrés"}],
    en: {T:"Journal of Applied Computer Science Methods", v:2, p:"41-59"}
  },
  'duBoulay1986':{
    nombre: "Some Difficulties of Learning to Program",
    año: 1986,
    autores: [{A:"Du Boulay",N:"Benedict"}],
    en: {T:"Journal of Educational Computing Research", v:2, n:1, p:"57-73"},
    doi: "10.2190/3LFX-9RRF-67T8-UVK9"
  },
  'BellScott1987':{
    nombre: "A first course in programming",
    año: 1987,
    autores: [{A:"Bell",N:"Doug"},{A:"Scott",N:"Peter"}],
    en: {T:"SIGCSE Bull.", v:19, n:2, p:"48-50", editorial:"Association for Computing Machinery"},
    issn: "0097-8418",
    doi: "10.1145/24728.24739",
    web: "doi"
  },
  'Schneider1978':{
    nombre: "The introductory programming course in computer science: ten principles",
    año: 1978,
    autores: [{A:"Schneider",N:["G.","Michael"]}],
    en: {T:"SIGCSE Bull.", v:10, n:1, p:"107-114", editorial:"Association for Computing Machinery"},
    isbn: "9781450374767",
    issn: "0097-8418",
    doi: "10.1145/990654.990598",
    web: "doi"
  },
  'Locklair1991':{
    nombre: "The introductory computer science course",
    año: 1991,
    autores: [{A:"Locklair",N:["Gary","H"]}],
    en: {T:"SIGCSE Bull.", v:23, n:1, p:"235-239", editorial:"Association for Computing Machinery"},
    isbn: "0897913779",
    issn: "0097-8418",
    doi: "10.1145/107004.107049",
    web: "doi"
  },
  'Keller1976':{
    nombre: "A modern beginning programming course",
    año: 1976,
    autores: [{A:"Keller",N:["Roy","F"]}],
    en: {T:"Proceedings of the June 7-10, 1976, National Computer Conference and Exposition", p:"165-170", editorial:"Association for Computing Machinery"},
    isbn: "9781450379175",
    doi: "10.1145/1499799.1499824",
    web: "doi"
  },
  'Hyde1979':{
    nombre: "The integration of a Problem Solving Process in the first course",
    año: 1979,
    autores: [{A:"Hyde",N:["Daniel","C"]},{A:"Gay",N:["Ben","D"]},{A:"Utter",N:"Donald"}],
    en: {T:"SIGCSE Bull.", v:11, n:1, p:"54-59", editorial:"Association for Computing Machinery"},
    isbn: "9781450374316",
    issn: "0097-8418",
    doi: "10.1145/800126.809552",
    web: "doi"
  },
  'Gries1974':{
    nombre: "What should we teach in an introductory programming course?",
    año: 1974,
    autores: [{A:"Gries",N:"David"}],
    en: {T:"SIGCSE Bull.", v:6, n:1, p:"81-89", editorial:"Association for Computing Machinery"},
    issn: "0097-8418",
    isbn: "9781450374835",
    doi: "10.1145/953057.810447",
    web: "doi"
  },
  'Riley1981':{
    nombre: "Teaching problem solving in an introductory computer science class",
    año: 1981,
    autores: [{A:"Riley",N:["David","D"]}],
    en: {T:"SIGCSE Bull.", v:13, n:1, p:"244-251", editorial:"Association for Computing Machinery"},
    isbn: "0897910362",
    issn: "0097-8418",
    doi: "10.1145/953049.800995",
    web: "doi"
  },
  'Tucker1994':{
    nombre: "New directions in the introductory computer science curriculum",
    año: 1994,
    autores: [{A:"Tucker",N:["Allen","B"]},{A:"Wegner",N:"Peter"}],
    en: {T:"SIGCSE Bull.", v:26, n:1, p:"11-15", editorial:"Association for Computing Machinery"},
    isbn: "0897916468",
    issn: "0097-8418",
    doi: "10.1145/191033.191038",
    web: "doi"
  },
  'OldehoeftRoman1977':{
    nombre: "Methodology for teaching introductory computer science",
    año: 1977,
    autores: [{A:"Oldehoeft",N:["R","R"]},{A:"Roman",N:["R","V"]}],
    en: {T:"SIGCSE Bull.", v:9, n:1, p:"123-128", editorial:"Association for Computing Machinery"},
    isbn: "9781450374071",
    issn: "0097-8418",
    doi: "10.1145/382063.803373",
    web: "doi"
  },
  'Conner1977':{
    nombre: "A concept-oriented approach to introductory computer science",
    año: 1977,
    autores: [{A:"Conner",N:["William","M"]}],
    en: {T:"SIGCSE Bull.", v:9, n:1, p:"162-164", editorial:"Association for Computing Machinery"},
    isbn: "9781450374071",
    issn: "0097-8418",
    doi: "10.1145/382063.803382",
    web: "doi"
  },
  'VanDam1974':{
    nombre: "A survey of introductory and advanced programming courses",
    año: 1974,
    autores: [{A:"van Dam",N:"Andries"},{A:"Strauss",N:["Charles","M"]},{A:"McGowan",N:"Clement"},{A:"Morse",N:"Jean"}],
    en: {T:"SIGCSE Bull.", v:6, n:1, p:"174-183", editorial:"Association for Computing Machinery"},
    isbn: "9781450374835",
    issn: "0097-8418",
    doi: "10.1145/953057.810465",
    web: "doi"
  },
  'Henderson1986':{
    nombre: "Anatomy of An Introductory Computer Science Course",
    año: 1986,
    autores: [{A:"Henderson",N:"Peter"}],
    en: {T:"ACM Sigcse Bulletin", v:18, p:"257-264"},
    doi: "10.1145/953055.5708"
  },
  'Furugori1977':{
    nombre: "First course in computer science, a small survey",
    año: 1977,
    autores: [{A:"Furugori",N:"T"},{A:"Jalics",N:"P"}],
    en: {T:"SIGCSE Bull.", v:9, n:1, p:"119-122", editorial:"Association for Computing Machinery"},
    isbn: "9781450374071",
    issn: "0097-8418",
    doi: "10.1145/382063.803372",
    web: "doi"
  },
  'Foughali2024':{
    nombre: "Some thoughts on teaching introductory programming and the first language dilemma (Discussion Paper)",
    año: 2024,
    autores: [{A:"Foughali",N:["Mohammed","Aristide"]}],
    en: {T:"Proceedings of the 23rd Koli Calling International Conference on Computing Education Research", editorial:"Association for Computing Machinery"},
    isbn: "9798400716539",
    doi: "10.1145/3631802.3631812",
    web: "doi"
  },
  'Jenkins2004':{
    nombre: "The First Language - A Case for Python?",
    año: 2004,
    autores: [{A:"Tony",N:"Jenkins"}],
    en: {T:"ITALICS", v:3},
    doi: "10.11120/ital.2004.03020004"
  },
  'SmithRickman1976':{
    nombre: "Selecting languages for pedagogical tools in the computer science curriculum",
    año: 1976,
    autores: [{A:"Smith",N:"Carol"},{A:"Rickman",N:"Jon"}],
    en: {T:"SIGCSE Bull.", v:8, n:3, p:"39-47", editorial:"Association for Computing Machinery"},
    isbn: "9781450374453",
    issn: "0097-8418",
    doi: "10.1145/952991.804753",
    web: "doi"
  },
  'HuangBriggs2009':{
    nombre: "A unified approach to introductory computer science: can one size fit all?",
    año: 2009,
    autores: [{A:"Huang",N:"Timothy"},{A:"Briggs",N:"Amy"}],
    en: {T:"SIGCSE Bull.", v:41, n:3, p:"253-257", editorial:"Association for Computing Machinery"},
    isbn: "9781605583815",
    issn: "0097-8418",
    doi: "10.1145/1595496.1562956",
    web: "doi"
  },
  'Khailany1977':{
    nombre: "Alternative teaching strategy for an introductory computer language course",
    año: 1977,
    autores: [{A:"Khailany",N:"Asad"}],
    en: {T:"SIGCSE Bull.", v:9, n:1, p:"93-95", editorial:"Association for Computing Machinery"},
    isbn: "9781450374071",
    issn: "0097-8418",
    doi: "10.1145/382063.803366",
    web: "doi"
  },
  'Alenezi2026':{
    nombre: "The Rise of AI-Native Software Engineering: Implications for Practice, Education, and the Future Workforce",
    año: 2026,
    autores: [{A:"Alenezi",N:"Mamdouh"}],
    doi: "10.48550/arXiv.2606.12986"
  },
  'Dobslaw2023':{
    nombre: "The Gap between Higher Education and the Software Industry - A Case Study on Technology Differences",
    año: 2023,
    autores: [{A:"Dobslaw",N:"Felix"},{A:"Angelin",N:"Kristian"},{A:"Öberg",N:"Lena-Maria"},{A:"Ahmad",N:"Awais"}],
    en: {T:"Proceedings of the 5th European Conference on Software Engineering Education", p:"11-21", editorial:"Association for Computing Machinery"},
    isbn: "9781450399562",
    doi: "10.1145/3593663.3593690",
    web: "doi"
  },
  'Marlowe2026':{
    nombre: "A Systemic View of a Software Engineering Education Curriculum: Requirements and Guidelines in the Era of Generative AI",
    año: 2026,
    autores: [{A:"Marlowe",N:"Thomas"},{A:"Ku",N:"Cyril"},{A:"Laracy",N:"Joseph"},{A:"Kirova",N:"Vassilka"},{A:"Herbert",N:"Katherine"}],
    en: {T:"Journal of Integrated Design and Process Science"},
    doi: "10.1177/10920617251405471"
  },
  'Janakiraman2026':{
    nombre: "Preliminary Results from a Systematic Literature Review on Computing Competencies Valued in the Workplace",
    año: 2026,
    autores: [{A:"Janakiraman",N:"Shamila"},{A:"Sabin",N:"Mihaela"},{A:"Exter",N:"Marisa"},{A:"Duan",N:"Suzhen"}],
    en: {T:"ACM Trans. Comput. Educ.", v:26, n:2, editorial:"Association for Computing Machinery"},
    doi: "10.1145/3785359",
    web: "doi"
  },
  'Mittas2026':{
    nombre: "Required knowledge, skills and transversal competences for a career in software engineering",
    año: 2026,
    autores: [{A:"Mittas",N:"Nikolaos"},{A:"Trygoniaris",N:"Dimitrios"},{A:"Ampatzoglou",N:"Apostolos"},{A:"Arvanitou",N:"Elvira-Maria"},{A:"Volioti",N:"Christina"},{A:"Chatzigeorgiou",N:"Alexander"},{A:"Angelis",N:"Lefteris"}],
    en: {T:"Information and Software Technology", v:190, p:"107949"},
    issn: "0950-5849",
    doi: "10.1016/j.infsof.2025.107949",
    web: "https://www.sciencedirect.com/science/article/pii/S0950584925002885"
  },
  'RabostoZukerfeld2019':{
    nombre: "El sector argentino de software: Desacoples entre empleo, salarios y educación",
    año: 2019,
    autores: [{A:"Rabosto",N:"Andrés"},{A:"Zukerfeld",N:"Mariano"}],
    en: {T:"Ciencia, Tecnología y Política", v:2, n:2, p:"021"},
    doi: "10.24215/26183188e021",
    web: "https://revistas.unlp.edu.ar/CTyP/article/view/7386"
  },
  'SchirfSerapiglia2017':{
    nombre: "Identifying the Real Technology Skills Gap: A Qualitative Look across Disciplines.",
    año: 2017,
    autores: [{A:"Schirf",N:"Evan"},{A:"Serapiglia",N:"Anthony"}],
    en: {T:"Information Systems Education Journal", v:15, p:"72-82"},
    web: "https://api.semanticscholar.org/CorpusID:58033484"
  },
  'Natarajan2025':{
    nombre: "Human-in-the-loop or AI-in-the-loop? Automate or Collaborate?",
    año: 2025,
    autores: [{A:"Natarajan",N:"Sriraam"},{A:"Mathur",N:"Saurabh"},{A:"Sidheekh",N:"Sahil"},{A:"Stammer",N:"Wolfgang"},{A:"Kersting",N:"Kristian"}],
    en: {T:"Proceedings of the AAAI Conference on Artificial Intelligence", v:39, n:27, p:"28594-28600"},
    doi: "10.1609/aaai.v39i27.35083",
    web: "https://ojs.aaai.org/index.php/AAAI/article/view/35083"
  },
  'Razzak2026':{
    nombre: "A Systematic Literature Review on Generative AI in Software Engineering: Code Generation and Refactoring",
    año: 2026,
    autores: [{A:"Razzak",N:["Rafshan","Bin"]}],
    en: {T:"Preprints", editorial:"Preprints"},
    doi: "10.20944/preprints202605.1638.v1",
    web: "doi"
  },
  'Lee2026':{
    nombre: "Play with AI (PL-AI): A play-centered, design-based curriculum for AI literacy in pre-K and kindergarten",
    año: 2026,
    autores: [{A:"Lee",N:"Joohi"}],
    en: {T:"Computers and Education: Artificial Intelligence", v:10, p:"100569"},
    issn: "2666-920X",
    doi: "10.1016/j.caeai.2026.100569",
    web: "https://www.sciencedirect.com/science/article/pii/S2666920X26000317"
  },
  'Kwubeghari2025':{
    nombre: "The Imparts and Pedagogical Challenges of AIGenerated Codes on Computer Programming Education at Introductory Level: Curriculum Design Recommendations",
    año: 2025,
    autores: [{A:"Kwubeghari",N:"Anthony"}],
    en: {T:"Caliphate Journal of Science and Technology", v:7, n:2, p:"221-227"},
    doi: "10.4314/cajost.v7i2.4",
    web: "https://www.ajol.info/index.php/cajost/article/view/302611"
  },
  'Kirova2024':{
    nombre: "Software Engineering Education Must Adapt and Evolve for an LLM Environment",
    año: 2024,
    autores: [{A:"Kirova",N:["Vassilka","D"]},{A:"Ku",N:["Cyril","S"]},{A:"Laracy",N:["Joseph","R"]},{A:"Marlowe",N:["Thomas","J"]}],
    en: {T:"Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 1", p:"666-672", editorial:"Association for Computing Machinery"},
    isbn: "9798400704239",
    doi: "10.1145/3626252.3630927",
    web: "doi"
  },
  'Solntseff1978':{
    nombre: "Programming languages for introductory computing courses: a position paper",
    año: 1978,
    autores: [{A:"Solntseff",N:"N."}],
    en: {T:"Papers of the SIGCSE/CSA Technical Symposium on Computer Science Education", p:"119-124", editorial:"Association for Computing Machinery"},
    isbn: "9781450374767",
    issn: "0097-8418",
    doi: "10.1145/990555.990600",
    web: "doi"
  },
  'OECD2023':{
    nombre: "Digital divide in education: Equity and Inclusion in Education",
    año: 2023,
    autores: "{Organisation for Economic Co-operation and Development}"
  },
  'VitaBarrull2023':{
    nombre: "Board game-based intervention to improve executive functions and academic skills in rural schools: A randomized controlled trial",
    año: 2023,
    autores: [{A:"Vita-Barrull",N:"Nuria"},{A:"Estrada",N:"Verónica"},{A:"March",N:"Jaume"},{A:"Guzmán",N:"Núria"},{A:"Fernández-Muñoz",N:"Carlos"},{A:"Ayesa",N:"Rosa"},{A:"Moya-Higueras",N:"Jorge"}],
    en: {T:"Trends in Neuroscience and Education", v:33, p:"100216"},
    doi: "10.1016/j.tine.2023.100216"
  },
  'RaBitEscApe':{
    nombre: "RaBit EscAPE: a board game for computational thinking",
    año: 2014,
    autores: [{A:"Apostolellis",N:"Panagiotis"},{A:"Stewart",N:"Michael"},{A:"Frisina",N:"Chris"},{A:"Kafura",N:"Dennis"}],
    en: {T:"ACM International Conference Proceeding Series", p:"349-352"},
    doi: "10.1145/2593968.2610489"
  },
  'ReevesHuapaya2025':{
    nombre: "Exploring inclusion and digital literacy in Latin America as a means for social change: a systematic literature review",
    año: 2025,
    autores: [{A:"Reeves-Huapaya",N:["Enma","Sofía"]},{A:"Quispe-Berríos",N:"Haydeé"},{A:"Saravia-Parra",N:"Leonardo"},{A:"Chambilla-Baylón",N:["Jaime","Renee"]},{A:["Rucoba","del Castillo"],N:["Luis","Ronald"]},{A:"Vásquez-Dorado",N:["Judith","Elena"]},{A:"Oscco-Solorzano",N:"Rolando"},{A:"Jaime-Andia",N:"Mario"}],
    en: {T:"Social Sciences & Humanities Open", v:12, p:"102219"},
    issn: "2590-2911",
    doi: "10.1016/j.ssaho.2025.102219",
    web: "https://www.sciencedirect.com/science/article/pii/S2590291125009490"
  },
  'MartinsGresseVonWangenheim2024':{
    nombre: "Teaching Computing to Middle and High School Students from a Low Socio-Economic Status Background: A Systematic Literature Review",
    año: 2024,
    autores: [{A:"Martins",N:["Ramon","Mayor"]},{A:["Gresse","von Wangenheim"],N:"Christiane"}],
    en: {T:"Informatics in Education", v:23, n:1, p:"179-222", editorial:"Vilnius University Institute of Data Science and Digital Technologies"},
    doi: "10.15388/infedu.2024.01",
    issn: "1648-5831"
  },
  'DolencBoh2026':{
    nombre: "Implementation of Computer Science Unplugged in Schools: A Narrative Review of Outcomes, Motivations, and Pedagogical Perspectives",
    año: 2026,
    autores: [{A:"Dolenc",N:"Kosta"},{A:"Boh",N:"Anže"}],
    en: {T:"Applied Sciences", v:16, n:1},
    issn: "2076-3417",
    doi: "10.3390/app16010380",
    web: "https://www.mdpi.com/2076-3417/16/1/380"
  },
  'Tsarava2018':{
    nombre: "Training Computational Thinking through board games: The case of Crabs & Turtles",
    año: 2018,
    autores: [{A:"Tsarava",N:"Katerina"},{A:"Moeller",N:"Korbinian"},{A:"Ninaus",N:"Manuel"}],
    en: {T:"International Journal of Serious Games", v:5, p:"25-44"},
    doi: "10.17083/ijsg.v5i2.248"
  },
  'Bayeck2023':{
    nombre: "Understanding Computational Thinking in the Gameplay of the African {Songo} Board Game",
    año: 2024,
    autores: [{A:"Bayeck",N:["Rebecca","Y"]}],
    en: {T:"British Journal of Educational Technology", v:55, n:1, p:"259-276"},
    doi: "10.1111/bjet.13353"
  },
  'Adams1975':{
    nombre: "Teaching declarative programming",
    año: 1975,
    autores: [{A:"Adams",N:["J","Mack"]}],
    en: {T:"Proceedings of the fifth SIGCSE technical symposium on Computer science education", p:"83-85"}
  },
  'Albluwi2026':{
    nombre: "Computing Education When Writing Code Is No Longer the Challenge",
    año: 2026,
    autores: [{A:"Albluwi",N:"Ibrahim"},{A:"Bouvier",N:"Dennis"},{A:"Brabrand",N:"Claus"},{A:"Craig",N:"Michelle"},{A:"Duran",N:"Rodrigo"},{A:"Hundhausen",N:"Christopher"},{A:"Lewis",N:"Colleen"},{A:"Lin",N:"Kevin"},{A:"Luxton-Reilly",N:"Andrew"},{A:"Porter",N:"Leo"},{A:"others",N:"others"}],
    en: {T:"Communications of the ACM", v:69, n:9, p:"22-25", editorial:"ACM", l:"New York, NY, USA"}
  },
  'CashmanMein1975':{
    nombre: "On the need for teaching problem-solving in a Computer Science Curriculum",
    año: 1975,
    autores: [{A:"Cashman",N:["William","F"]},{A:"Mein",N:["William","J"]}],
    en: {T:"Proceedings of the fifth SIGCSE technical symposium on Computer science education", p:"40-46"}
  },
  'Castillo2015':{
    nombre: "Una propuesta didáctica para perfeccionar la algoritmización computacional",
    año: 2015,
    autores: [{A:"Castillo",N:["Antonio","Salgado"]},{A:"Berenguer",N:["Isabel","Alonso"]},{A:"Sánchez",N:["Alexander","Gorina"]}],
    en: {T:"Didasc@lia: Didáctica y Educación", v:6, n:4, p:"149-160", editorial:"Centro de Estudios Pedagógicos de la Universitaria de Las Tunas (CEPUT)"},
    issn: "2224-2643"
  },
  'Davila2016':{
    nombre: "Comparativa de Abordajes de Cursos Introductorios de Programación",
    año: 2016,
    autores: [{A:"Dávila",N:["Mauricio","R"]}],
    en: {T:"Revista Latinoamericana de Ingeniería de Software", v:4, n:3, p:"143-158"},
    issn: "2314-2642",
    doi: "10.18294/relais.2016.143-158",
    web: "https://www.ingentaconnect.com/content/doaj/23142642/2016/00000004/00000003/art00001"
  },
  'Fisher1973':{
    nombre: "Separation of introductory programming and language instruction",
    año: 1973,
    autores: [{A:"Fisher",N:"P"},{A:"Hankley",N:"W"},{A:"Wallentine",N:"Virgil"}],
    en: {T:"ACM SIGCSE Bulletin", v:5, n:1, p:"9-14", editorial:"ACM", l:"New York, NY, USA"}
  },
  'HansonMaly1975':{
    nombre: "A first course in computer science: What it should be and why.",
    año: 1975,
    autores: [{A:"Hanson",N:"Allan"},{A:"Maly",N:"Kurt"}],
    en: {T:"ACM SIGCSE Bulletin", v:7, n:1, p:"95-101", editorial:"ACM", l:"New York, NY, USA"}
  },
  'InsuastiPortilla2016':{
    nombre: "Problemas de enseñanza y aprendizaje de los fundamentos de programación",
    año: 2016,
    autores: [{A:"Insuasti",N:"Jesús"}],
    en: {T:"Revista educación y desarrollo social", v:10, n:2, p:"234-246"}
  },
  'KernighanPlauger1974':{
    nombre: "Programming style: Examples and counterexamples",
    año: 1974,
    autores: [{A:"Kernighan",N:["Brian","W"]},{A:"Plauger",N:["Phillip","J"]}],
    en: {T:"ACM Computing Surveys (CSUR)", v:6, n:4, p:"303-319", editorial:"ACM", l:"New York, NY, USA"}
  },
  'Prokofyevaa2017':{
    nombre: "Introductory programming training of first year students",
    año: 2017,
    autores: [{A:"Prokofyeva",N:"Natalya"},{A:"Uhanova",N:"Marina"},{A:"Katalnikova",N:"Sabina"},{A:"Synytsya",N:"Kateryna"},{A:"Jurenoks",N:"Aleksejs"}],
    en: {T:"Procedia Computer Science", v:104, p:"286-293", editorial:"Elsevier"}
  },
  'Salton1973':{
    nombre: "Introductory programming at Cornell",
    año: 1973,
    autores: [{A:"Salton",N:"Gerard"}],
    en: {T:"ACM SIGCSE Bulletin", v:5, n:1, p:"18-20", editorial:"ACM", l:"New York, NY, USA"}
  },
  'bullshitUniversities':{
    nombre: "Bullshit universities: the future of automated education",
    año: 2025,
    autores: [{A:"Sparrow",N:"Robert"},{A:"Flenady",N:"Gene"}],
    en: {T:"Ai & Society", v:40, n:7, p:"5285-5296", editorial:"Springer"}
  },
  'practicingAbstraction':{
    nombre: "Practicing abstraction through a top-down problem-solving framework in a cs1 course",
    año: 2024,
    autores: [{A:"Brieven",N:"Géraldine"},{A:"Donnet",N:"Benoît"}],
    en: {T:"10th International Conference on Higher Education Advances (HEAd'24)"}
  },
  'stepsBeforeSyntax':{
    nombre: "Steps before syntax: Helping novice programmers solve problems using the PCDIT framework",
    año: 2021,
    autores: [{A:"Kurniawan",N:"Oka"},{A:"Jégourel",N:"Cyrille"},{A:"Lee",N:"Norman Tiong Seng"},{A:"De Mari",N:"Matthieu"},{A:"Poskitt",N:["Christopher","M"]}],
    en: {T:"arXiv preprint arXiv:2109.08896"}
  },
  'LiuHu2024':{
    nombre: "Unplugged programming practice in Chinese rural primary schools: a method to foster students' computational thinking and resilience",
    año: 2024,
    autores: [{A:"Liu",N:"Wenhui"},{A:"Hu",N:"Linlin"}],
    en: {T:"Interactive Learning Environments", v:33, p:"1-21"},
    doi: "10.1080/10494820.2024.2349883"
  },
  'Nouri2020':{
    nombre: "Development of computational thinking, digital competence and 21st century skills when learning programming in K-9",
    año: 2019,
    autores: [{A:"Nouri",N:"Jalal"},{A:"Zhang",N:"Lechen"},{A:"Mannila",N:"Linda"},{A:"Norén",N:"Eva"}],
    en: {T:"Education Inquiry", v:11, p:"1-17"},
    doi: "10.1080/20004508.2019.1627844"
  },
  'ONeillHolmes2022':{
    nombre: "The Power of Board Games for Multidomain Learning in Young Children",
    año: 2022,
    autores: [{A:"O'Neill",N:["Daniela","K"]},{A:"Holmes",N:["Paige","E"]}],
    en: {T:"American Journal of Play", v:14, n:1, p:"58-98"},
    issn: "1938-0399",
    web: "https://eric.ed.gov/?id=EJ1357958"
  },
  'DiamondLee2011':{
    nombre: "Interventions Shown to Aid Executive Function Development in Children 4 to 12 Years Old",
    año: 2011,
    autores: [{A:"Diamond",N:"Adele"},{A:"Lee",N:"Kathleen"}],
    en: {T:"Science (New York, N.Y.)", v:333, p:"959-64"},
    doi: "10.1126/science.1204529"
  },
  'Shute2017':{
    nombre: "Demystifying computational thinking",
    año: 2017,
    autores: [{A:"Shute",N:"Valerie"},{A:"Sun",N:"Chen"},{A:"Asbell-Clarke",N:"Jodi"}],
    en: {T:"Educational Research Review", v:22},
    doi: "10.1016/j.edurev.2017.09.003"
  },
  'Tshidi2025':{
    nombre: "Rethinking Programming Pedagogy amid the Digital Divide: Resources, Appropriation, and Agency in Ekurhuleni Township Schools",
    año: 2025,
    autores: [{A:"Tshidi",N:"Mashite"}],
    en: {T:"Journal of Education and Learning Technology", v:6, p:"1070-1081"},
    doi: "10.38159/jelt.20256112-2"
  },
  'Chen2023':{
    nombre: "Fostering computational thinking through unplugged activities - A systematic literature review and meta-analysis",
    año: 2023,
    autores: [{A:"Chen",N:"Peng"},{A:"Yang",N:"Dong"},{A:"Metwally",N:"Ahmed"},{A:"Lavonen",N:"Jari"},{A:"Wang",N:"Xiao"}],
    en: {T:"International Journal of STEM Education", v:10},
    doi: "10.1186/s40594-023-00434-7"
  },
  'Teran2025':{
    nombre: "Unplugged Activities to Support Computational Thinking in Youth from Low-Income Backgrounds",
    año: 2025,
    autores: [{A:"Teran",N:"Hector"},{A:["Corrales","Barrera"],N:"Alejandro"},{A:"Leal",N:"Jimmy"},{A:"Cortez",N:"Laura"},{A:"Vasquez",N:"Laura"},{A:"Peñata",N:"Luis"},{A:"Coba",N:"Esteban"}],
    en: {T:"2025 IEEE Colombian Caribbean Conference (C3)", p:"1-4"},
    doi: "10.1109/C366505.2025.11340251"
  },
  'Tshidi2025b':{
    nombre: "Teaching Programming in Township Schools: A Mental Model Approach to Developing Computational Thinking",
    año: 2025,
    autores: [{A:"Tshidi",N:"Mashite"}],
    en: {T:"African Journal of Research in Mathematics, Science and Technology Education", v:29, p:"322-334"},
    doi: "10.1080/18117295.2025.2533736"
  },
  'YangKopcha2025':{
    nombre: "Introducing Children to Computational Thinking Concepts Through A Tabletop Board Game: An Exploratory Study",
    año: 2025,
    autores: [{A:"Yang",N:"Dayae"},{A:"Kopcha",N:"Theodore"}],
    en: {T:"Journal of Formative Design in Learning", v:9, p:"62-76"},
    doi: "10.1007/s41686-025-00101-w"
  },
  'Huang2023':{
    nombre: "Effectiveness of AR Board Game on Computational Thinking and Programming Skills for Elementary School Students",
    año: 2023,
    autores: [{A:"Huang",N:"Shih-Yun"},{A:"Tarng",N:"Wernhuar"},{A:"Ou",N:"Kuo-Liang"}],
    en: {T:"Systems", v:11, p:"25"},
    doi: "10.3390/systems11010025"
  },
  'SanchezCornejo2026':{
    nombre: "Estrategias para la enseñanza de la programación con recursos tecnológicos limitados en instituciones educativas",
    año: 2026,
    autores: [{A:"Sánchez-Cornejo",N:"Israel"},{A:"Avendaño-Figueroa",N:"Andres"},{A:"Alberca-Jaya",N:"Doris"},{A:"Apolinario-Tomala",N:"Rosa"},{A:"Granda-López",N:"Ricardo"}],
    en: {T:"Revista Científica Ciencia y Método", v:4, p:"385-398"},
    doi: "10.55813/gaea/rcym/v4/n1/158"
  },
  'Hermida2026':{
    nombre: "Can Programming Improve Executive Functions in Preschoolers? A Pilot Study on Low- and Middle-Socioeconomic Status Schools",
    año: 2026,
    autores: [{A:"Hermida",N:["M","J"]},{A:"Goldin",N:["A.","P"]},{A:["Perez","Santangelo"],N:"A"},{A:"Lipina",N:["S","J"]},{A:"Schapachnik",N:["F","P"]}],
    en: {T:"Developmental Science", v:29, n:3, p:"e70161"},
    doi: "10.1111/desc.70161",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1111/desc.70161"
  },
  'Lampropoulos2024':{
    nombre: "Impact of Gamification on Students' Learning Outcomes and Academic Performance: A Longitudinal Study Comparing Online, Traditional, and Gamified Learning",
    año: 2024,
    autores: [{A:"Lampropoulos",N:"Georgios"},{A:"Sidiropoulos",N:"Antonis"}],
    en: {T:"Education Sciences", v:14, n:4},
    issn: "2227-7102",
    doi: "10.3390/educsci14040367",
    web: "https://www.mdpi.com/2227-7102/14/4/367"
  },
  'Elshani2021':{
    nombre: "Constructing a personalized learning path using genetic algorithms approach",
    año: 2021,
    autores: [{A:"Elshani",N:"Lumbardh"},{A:"Nuçi",N:["Krenare","Pireva"]}],
    web: "https://arxiv.org/abs/2104.11276"
  },
  'Limantara2023':{
    nombre: "Designing Gamified Learning Management Systems for Higher Education",
    año: 2023,
    autores: [{A:"Limantara",N:"Natalia"},{A:"Widjaja",N:"Meyliana"},{A:"Gaol",N:"Ford"},{A:"Prabowo",N:"Harjanto"}],
    en: {T:"International Journal of Information and Education Technology", v:13, p:"25-32"},
    doi: "10.18178/ijiet.2023.13.1.1776"
  },
  'Ozaksehir2025':{
    nombre: "The Connection Between Gamification and Intrinsic Motivation: An Analysis from the Perspective of Self-Determination Theory",
    año: 2025,
    autores: [{A:"Özakşehir",N:"Merve"},{A:["Arkün","Kocadere"],N:"Selay"}],
    en: {T:"Van Yüzüncü Yıl Üniversitesi Eğitim Fakültesi Dergisi", v:22, p:"828-849"},
    doi: "10.33711/yyuefd.1624548"
  },
  'Adam2026':{
    nombre: "Human-centered adaptive e-learning: leveraging learner profiling and adaptive algorithms to enhance satisfaction in digital learning environments",
    año: 2026,
    autores: [{A:"Adam",N:"Ibrahim"},{A:"Tengku Shariman",N:"Tengku Putri Norishah"},{A:"Siran",N:"Zainudin"}],
    en: {T:"Frontiers in Computer Science", v:8},
    issn: "2624-9898",
    doi: "10.3389/fcomp.2026.1826488",
    web: "https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2026.1826488"
  },
  'Wu2000':{
    nombre: "AHAM: A Reference Model to Support Adaptive Hypermedia Authoring",
    año: 2000,
    autores: [{A:"Wu",N:"Hongjing"},{A:"Houben",N:"Geert-Jan"},{A:"De Bra",N:"Paul"}]
  },
  'Toda2018':{
    nombre: "The Dark Side of Gamification: An Overview of Negative Effects of Gamification in Education",
    año: 2018,
    autores: [{A:"Toda",N:["Armando","M"]},{A:"Valle",N:["Pedro","Henrique","D"]},{A:"Isotani",N:"Seiji"}],
    en: {T:"Higher Education for All. From Challenges to Novel Technology-Enhanced Solutions", p:"143-156", autores:[{A:"Cristea",N:["Alexandra","Ioana"]},{A:"Bittencourt",N:["Ig","Ibert"]},{A:"Lima",N:"Fernanda"}], editorial:"Springer International Publishing"},
    isbn: "978-3-319-97934-2",
    doi: "10.1007/978-3-319-97934-2_9"
  },
  'Toda2019':{
    nombre: "Analysing gamification elements in educational environments using an existing Gamification taxonomy",
    año: 2020,
    autores: [{A:"Toda",N:["Armando","Maciel"]},{A:"Klock",N:["Ana","Carolina","Tomé"]},{A:"Oliveira",N:"Wilk"},{A:"Palomino",N:["Paula","Toledo"]},{A:"Rodrigues",N:["Luiz","A","L"]},{A:"Shi",N:"Lei"},{A:"Bittencourt",N:["Ig","Ibert"]},{A:"Gasparini",N:"Isabela"},{A:"Isotani",N:"Seiji"},{A:"Cristea",N:["Alexandra","I"]}],
    en: {T:"CoRR", v:"abs/2008.05473"},
    web: "https://arxiv.org/abs/2008.05473"
  },
  'Marquardt2025':{
    nombre: "Gamification with Purpose: What Learners Prefer to Motivate Their Learning",
    año: 2025,
    autores: [{A:"Marquardt",N:"Kai"},{A:"Schulz",N:"Mona"},{A:"Koziolek",N:"Anne"},{A:"Happe",N:"Lucia"}],
    web: "https://arxiv.org/abs/2512.08551"
  },
  'Burgos2006':{
    nombre: "How to represent adaptation in e-learning with IMS learning design",
    año: 2007,
    autores: [{A:"Burgos",N:"Daniel"},{A:"Tattersall",N:"Colin"},{A:"Koper",N:"Rob"}],
    en: {T:"Interactive Learning Environments - INTERACT LEARN ENVIRON", v:15, p:"161-170"},
    doi: "10.1080/10494820701343736"
  },
  'Almeida2023':{
    nombre: "Negative effects of gamification in education software: Systematic mapping and practitioner perceptions",
    año: 2023,
    autores: [{A:"Almeida",N:"Cláuvin"},{A:"Kalinowski",N:"Marcos"},{A:"Uchôa",N:"Anderson"},{A:"Feijó",N:"Bruno"}],
    en: {T:"Information and Software Technology", v:156, p:"107142"},
    issn: "0950-5849",
    doi: "10.1016/j.infsof.2022.107142",
    web: "https://www.sciencedirect.com/science/article/pii/S0950584922002518"
  },
  'Negyesi2026':{
    nombre: "Adaptive e-Learning for Number Theory: A Mixed Methods Evaluation of Usability, Perceived Learning Outcomes, and Engagement",
    año: 2026,
    autores: [{A:"Négyesi",N:"Péter"},{A:"Téglási",N:["Ilona","Oláhné"]},{A:"Lengyelné Molnár",N:"Tünde"},{A:"Racsko",N:"Réka"}],
    en: {T:"Education Sciences", v:16, n:1},
    issn: "2227-7102",
    doi: "10.3390/educsci16010127",
    web: "https://www.mdpi.com/2227-7102/16/1/127"
  },
  'Kukartsev2018':{
    nombre: "Development of Adaptive Educational Course in the SibFU E-Learning System",
    año: 2018,
    autores: [{A:"Kukartsev",N:["Vladislav","V"]},{A:"Chzhan",N:["Ekaterina","A"]},{A:"Tynchenko",N:["Vadim","S"]},{A:"Antamoshkin",N:["Oleslav","A"]},{A:"Stupina",N:["Alena","A"]}],
    en: {T:"Journal of Siberian Federal University. Humanities & Social Sciences", v:11, p:"740-752"},
    doi: "10.17516/1997-1370-0267"
  },
  'ADVIS':{
    nombre: "Implementation of Arduino Simulator ADVIS Visualizing the Value of Voltage on the Circuit",
    año: 2019,
    autores: [{A:"Katayama",N:"Tetsuro"},{A:"Nishida",N:"Tatsumi"},{A:"Kita",N:"Yoshihiro"},{A:"Yamaba",N:"Hisaaki"},{A:"Aburada",N:"Kentaro"},{A:"Okazaki",N:"Naonobu"}],
    en: {T:"Journal of Robotics, Networking and Artificial Life", v:5, p:"249"},
    doi: "10.2991/jrnal.k.190220.009"
  },
  'AhFur2018':{
    nombre: "Developing an Arduino Simulation-based Learning System and Evaluating its Suitability",
    año: 2018,
    autores: [{A:"Ah-Fur",N:"Lai"},{A:"Chien-Hung",N:"Chen"},{A:"Horng-Yih",N:"Lai"}],
    en: {T:"Proceedings of the 2018 2nd International Conference on E-Education, E-Business and E-Technology", p:"38-42", editorial:"Association for Computing Machinery"},
    isbn: "9781450364812",
    doi: "10.1145/3241748.3241764",
    web: "doi"
  },
  'GomesMendes2007':{
    nombre: "Learning to program - difficulties and solutions",
    año: 2007,
    autores: [{A:"Gomes",N:"Anabela"},{A:"Mendes",N:"Antonio"}],
    en: {T:"International Conference on Engineering Education", v:7, p:"283-287"}
  },
  'Atanaskovic2024':{
    nombre: "Empowering IoT Education Utilizing Free Online Arduino Simulators",
    año: 2024,
    autores: [{A:"Atanasković",N:"Aleksandar"},{A:"Dimitrijevic",N:"Tijana"},{A:"Maleš-Ilić",N:"Nataša"},{A:"Čabarkapa",N:"Milan"}],
    en: {T:"2024 59th International Scientific Conference on Information, Communication and Energy Systems and Technologies (ICEST)", p:"1-4"},
    doi: "10.1109/ICEST62335.2024.10639688"
  },
  'Erdogan2023':{
    nombre: "Examination of the usability of Tinkercad application in educational robotics teaching by eye tracking technique",
    año: 2023,
    autores: [{A:["Erdoğan","Bodur"],N:"Rumeysa"},{A:"Saglam",N:"Zeynep"},{A:"Çetintav",N:"Gülay"},{A:["Karaoğlan","Yılmaz"],N:["Fatma","Gizem"]}],
    en: {T:"Smart Learning Environments", v:10},
    doi: "10.1186/s40561-023-00242-0"
  },
  'Goncalves2020':{
    nombre: "An Arduino Simulator in Classroom - a Case Study",
    año: 2020,
    autores: [{A:"Gonçalves",N:["Paulo","F"]},{A:"Sá",N:"João"},{A:"Coelho",N:"Anabela"},{A:"Durães",N:"João"}],
    en: {T:"First International Computer Programming Education Conference (ICPEC 2020)", v:81, p:"12:1-12:12", autores:[{A:"Queirós",N:"Ricardo"},{A:"Portela",N:"Filipe"},{A:"Pinto",N:"Mário"},{A:"Simões",N:"Alberto"}], editorial:"Schloss Dagstuhl -- Leibniz-Zentrum für Informatik"},
    isbn: "978-3-95977-153-5",
    issn: "2190-6807",
    doi: "10.4230/OASIcs.ICPEC.2020.12",
    web: "https://drops.dagstuhl.de/entities/document/10.4230/OASIcs.ICPEC.2020.12"
  },
  'KushalKumar2025':{
    nombre: "Design and Development of a Web-Based Three-Dimensional Arduino Simulator for Embedded Systems Education - GameWise",
    año: 2025,
    autores: [{A:"Kushal", N:["Kumar","B","N"]}, {A:"Gagandeep", N:["Naidu","L"]}, {A:"Tanish", N:["Kaveriappa","P"]}, {A:"Tushar",N:"Bhat"}, {A:"Varun", N:["N","Prakash"]}],
    en: {T:"International Journal of Sciences and Innovation Engineering", v:2, n:12, p:"1143-1148"},
    doi: "10.70849/IJSCI",
    web: "https://ijsci.com/index.php/home/article/view/1160"
  },
  'Mohapatra2020':{
    nombre: "Smart Performance of Virtual Simulation Experiments Through Arduino Tinkercad Circuits",
    año: 2020,
    autores: [{A:"Mohapatra",N:["Badri","Narayan"]},{A:"Mohapatra",N:["Rashmita","Kumari"]},{A:"Jagdhane",N:"Vaishnavi"},{A:"Ajay",N:["Chanakhekar","Ashwini"]},{A:"Sherkar",N:["Siddhi","Sambhaji"]},{A:"Phadtare",N:["Vaishnavi","Suhas"]}],
    en: {T:"Perspectives in Communication, Embedded-systems and Signal-processing - PiCES", v:4, n:7},
    doi: "10.5281/zenodo.4249073",
    web: "doi"
  },
  'TinkerCad':{
    nombre: "TinkerCad - A Web Based Application for Virtual Labs to help Learners Think, Create and Make",
    año: 2021,
    autores: [{A:"Abburi",N:"Radha"},{A:"Praveena",N:"Manne"},{A:"Ramagiri",N:"Priyakanth"}],
    en: {T:"Journal of Engineering Education Transformations", v:34, p:"535"},
    doi: "10.16920/jeet/2021/v34i0/157209"
  },
  'Gordon2026':{
    nombre: "ACM Task Force on Generative AI and Programming Assessment",
    año: 2026,
    autores: [
      {A:"Gordon", N:"Steven"}, {A:"Denny", N:"Paul"}, {A:"Keuning", N:"Hieke"}, {A:"Kiesler", N:"Natalie"}, {A:"Kumar", N:["Amruth","N"]}, {A:"Kumar", N:"Viraj"}, {A:"Leinonen", N:"Juho"}, {A:"Prather", N:"James"}],
    web: "https://juholeinonen.com/assets/pdf/gordon2026acm.pdf"
  },
  'ErezHazzan2025':{
    nombre: "Program Comprehension as a Central Skill in CS Education in the Era of Generative AI",
    año: 2025,
    autores:[{A:"Erez", N:"Yael"},{A:"Hazzan", N:"Orit"}],
    web: "https://cacm.acm.org/blogcacm/program-comprehension-as-a-central-skill-in-cs-education-in-the-era-of-generative-ai/"
  },
  'Albrant2025':{
    nombre: "Engaging Students with AI for Code Comprehension, Critique, and Explanation",
    año: 2025,
    autores: [{A:"Albrant",N:"Laura"},{A:"Suhag",N:"Jyoti"},{A:"Ureel II",N:"Leo"},{A:"Jarvie-Eggart",N:"Michelle"}],
    en: {T:"Artificial Intelligence in Education - Creating an Equitable, Creative, and Effective Learning Environment", p:"1-17"},
    isbn: "978-1-83635-545-8",
    doi: "10.5772/intechopen.1012995"
  },
  'HazzanErez2025':{
    nombre: "Rethinking Computer Science Education in the Age of GenAI",
    año: 2025,
    autores: [{A:"Hazzan",N:"Orit"},{A:"Erez",N:"Yael"}],
    en: {T:"ACM Trans. Comput. Educ.", v:25, n:3, editorial:"Association for Computing Machinery"},
    doi: "10.1145/3732792",
    web: "doi"
  },
  'Qiao2026':{
    nombre: "Code Comprehension with GitHub Copilot: Performance Gains, Comprehension Trade-offs, and Behavioral Predictors in Brownfield Programming",
    año: 2026,
    autores: [{A:"Qiao",N:"Yunhan"},{A:"Shihab",N:["Md","Istiak","Hossain"]},{A:"Haque",N:"Summit"},{A:"Hundhausen",N:"Christopher"}],
    web: "https://arxiv.org/abs/2511.02922"
  },
  'Shihab2025':{
    nombre: "The Effects of GitHub Copilot on Computing Students' Programming Effectiveness, Efficiency, and Processes in Brownfield Coding Tasks",
    año: 2025,
    autores: [{A:"Shihab",N:["Md","Istiak","Hossain"]},{A:"Hundhausen",N:"Christopher"},{A:"Tariq",N:"Ahsun"},{A:"Haque",N:"Summit"},{A:"Qiao",N:"Yunhan"},{A:"Mulanda",N:["Brian","Wise"]}],
    en: {T:"Proceedings of the 2025 ACM Conference on International Computing Education Research V.1", p:"407-420", editorial:"Association for Computing Machinery"},
    isbn: "9798400713408",
    doi: "10.1145/3702652.3744219",
    web: "doi"
  },
  'EWD667':{
    nombre: "On the Foolishness of \"Natural Language Programming\"",
    año: 1978,
    autores: [{A:"Dijkstra",N:["Edsger","W"]}],
    en: {T:"Program Construction, International Summer School", p:"51-53", editorial:"Springer-Verlag"},
    isbn: "354009251X"
  },
  'Bloom1968':{
    nombre: "Learning for Mastery",
    año: 1968,
    autores: [{A:"Bloom",N:["Benjamin","S"]}],
    en: {T:"Evaluation Comment", v:1, n:2, p:"1-12", editorial:"Center for the Study of Evaluation of Instructional Programs"}
  },
  'Bloom1971':{
    nombre: "Handbook on Formative and Summative Evaluation of Student Learning",
    año: 1971,
    autores: [{A:"Bloom",N:["Benjamin","S"]},{A:"Hastings",N:["J","T"]},{A:"Madaus",N:["G","F"]}],
    editorial: "McGraw-Hill",
    isbn: "9780070061149",
    web: "https://books.google.com.ar/books?id=iSnoAAAAIAAJ"
  },
  'jimenez2024computational':{
    nombre: "Computational Concepts and their Assessment in Preschool Students: An Empirical Study",
    año: 2024,
    autores: [{A:"Jiménez",N:"Marcos"},{A:"Moreno-Leán",N:"Jesús"},{A:"Zapata-Cáceres",N:"María"},{A:"Román-González",N:"Marcos"},{A:"Robles",N:"Gregorio"},{A:"Martín-Barroso",N:"Estefanía"}],
    en: {T:"Journal of Science Education and Technology", v:33, p:"998-1020", editorial:"Springer"},
    doi: "10.1007/s10956-024-10142-8"
  },
  'sadosky2022programar':{
    nombre: "La enseñanza de la programacián en la escuela: aprendizajes fundamentales para la educacián obligatoria",
    año: 2022,
    autores: [{A:"Sadosky",N:"Fundacián"}],
    web: "https://program.ar"
  },
  'UNESCO2019':{
    nombre: "Coding, Programming and the Changing Curriculum for Computing in Schools: Report of {UNESCO/IFIP TC3} Meeting at {OCCE} -- Wednesday 27th of June 2018, Linz, Austria",
    año: 2019,
    autores: [{A:"Storte",N:"D"},{A:"Webb",N:"M"},{A:"Bottino",N:["R","M"]},{A:"Passey",N:"D"},{A:"Kalas",N:"I"},{A:"Bescherer",N:"C"},{A:"Smith",N:["J","M"]},{A:"Fuschek",N:"G"}],
    en: {p:"1-45"},
    web: "https://www.ifip-tc3.org/publications/"
  },
  'Hively1974':{
    nombre: "Introduction to domain-reference testing",
    año: 1974,
    autores: [{A:"Hively",N:"Wells"}],
    en: {T:"Educational Technology", v:14, n:6, p:"5-10"}
  },
  'DeKetele1984':{
    nombre: "Observar para educar: observacián y evaluacián en la práctica educativa",
    año: 1984,
    autores: [{A:"de Ketele",N:"J.M."}],
    editorial: "Visor",
    isbn: "9788475226149"
  },
  'Sadler1989':{
    nombre: "Formative Assessment and the Design of Instructional Systems",
    año: 1989,
    autores: [{A:"Sadler",N:["D.","Royce"]}],
    en: {T:"Instructional Science", v:18, p:"119-144"},
    doi: "10.1007/BF00117714"
  },
  'Pellegrino2001':{
    nombre: "Knowing What Students Know: The Science and Design of Educational Assessment",
    año: 2001,
    autores: [{A:"Pellegrino",N:"James"},{A:"Chudowsky",N:"Naomi"},{A:"Glaser",N:"Robert"}],
    en: {p:"379", editorial:"National Academy Press"},
    isbn: "0309072727"
  },
  'Mislevy2003':{
    nombre: "Focus Article: On the Structure of Educational Assessments",
    año: 2003,
    autores: [{A:"Mislevy",N:"Robert"},{A:"Steinberg",N:"Linda"},{A:"Almond",N:"Russell"}],
    en: {T:"Measurement: Interdisciplinary Research & Perspective", v:1, p:"3-62"},
    doi: "10.1207/S15366359MEA0101_02"
  },
  'Besnard2004':{
    nombre: "When mental models go wrong: Co-occurrences in dynamic, critical systems",
    año: 2004,
    autores: [{A:"Besnard",N:"Denis"},{A:"Greathead",N:"David"},{A:"Baxter",N:"Gordon"}],
    en: {T:"International Journal of Human-Computer Studies", v:60, p:"117-128"},
    doi: "10.1016/j.ijhcs.2003.09.001"
  },
  'BohmJacopini1966':{
    nombre: "Flow diagrams, turing machines and languages with only two formation rules",
    año: 1966,
    autores: [{A:"Böhm",N:"Corrado"},{A:"Jacopini",N:"Giuseppe"}],
    en: {T:"Commun. ACM", v:9, n:5, p:"366-371", editorial:"Association for Computing Machinery"},
    issn: "0001-0782",
    doi: "10.1145/355592.365646",
    web: "doi"
  },
  'Furio2006':{
    nombre: "Las ideas alternativas sobre conceptos científicos : tres décadas de investigación : resultados y perspectivas",
    año: 2006,
    autores: [{A:"Furió-Más",N:"Carlos"},{A:"Solbes",N:"Jordi"},{A:"Carrascosa",N:"Javier"}],
    en: {T:"Alambique : didáctica de las ciencias experimentales", n:48, p:"64-77", editorial:"Barcelona"},
    issn: "1133-9837"
  },
  'GalagovskyAdurizBravo2001':{
    nombre: "Modelos y analogías en la enseñanza de las ciencias naturales. El concepto de modelo didáctico analógico",
    año: 2001,
    autores: [{A:"Galagovsky",N:"Lydia"},{A:"Adúriz-Bravo",N:"Agustín"}],
    en: {T:"Enseñanza de las Ciencias. Revista de investigación y experiencias didácticas", v:19, p:"231-242"},
    doi: "10.5565/rev/ensciencias.4000"
  },
  'HalaszMoran1983':{
    nombre: "Mental models and problem solving in using a calculator",
    año: 1983,
    autores: [{A:"Halasz",N:["Frank","G"]},{A:"Moran",N:["Thomas","P"]}],
    en: {T:"Proceedings of the SIGCHI Conference on Human Factors in Computing Systems", p:"212-216", editorial:"Association for Computing Machinery"},
    isbn: "0897911210",
    doi: "10.1145/800045.801613",
    web: "doi"
  },
  'IzquierdoAymerich2007':{
    nombre: "Enseñar Ciencias, una nueva ciencia",
    año: 2007,
    autores: [{A:"Izquierdo",N:"Mercè"}],
    en: {T:"Enseñanza de las ciencias sociales: revista de investigación", n:6, p:"125-138"},
    web: "https://raco.cat/index.php/EnsenanzaCS/article/view/126338"
  },
  'ModeloDeModelo':{
    nombre: "Un modelo de modelo científico para la enseñanza de las ciencias naturales",
    año: 2009,
    autores: [{A:"Adúriz-Bravo", N:"Agustín"},{A:"Izquierdo-Aymerich",N:"Mercè"}],
    en: {T:"Revista electrónica de investigación en educación en ciencias", p:"40-49", editorial:"scielo"},
    issn: "1850-6666",
    web: "http://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1850-66662009000100004&nrm=iso"
  },
  'Moran1981':{
    nombre: "Guest Editor's Introduction: An Applied Psychology of the User",
    año: 1981,
    autores: [{A:"Moran",N:["Thomas","P"]}],
    en: {T:"ACM Comput. Surv.", v:13, n:1, p:"1-11", editorial:"Association for Computing Machinery"},
    issn: "0360-0300",
    doi: "10.1145/356835.356836",
    web: "doi"
  },
  'Moreira2002':{
    nombre: "Modelos mentales y modelos conceptuales en la enseñanza & aprendizaje de las ciencias",
    año: 2002,
    autores: [{A:"Moreira",N:["Marco","Antonio"]},{A:"Greca",N:["Ileana","María"]},{A:["Rodríguez","Palmero"],N:["María","Luz"]}],
    en: {T:"Revista Brasileira de Pesquisa em Educaçao em Ciências", v:2, n:3, p:"36-56"}
  },
  'Pea1986':{
    nombre: "Language-Independent Conceptual “Bugs” in Novice Programming",
    año: 1986,
    autores: [{A:"Pea",N:["Roy","D"]}],
    en: {T:"Journal of Educational Computing Research", v:2, n:1, p:"25-36"},
    doi: "10.2190/689T-1R2A-X4W4-29J2",
    web: "doi"
  },
  'Sleeman1986':{
    nombre: "Pascal and High School Students: A Study of Errors",
    año: 1986,
    autores: [{A:"Sleeman",N:"D."},{A:"Putnam",N:["Ralph","T"]},{A:"Baxter",N:"Juliet"},{A:"Kuspa",N:"Laiani"}],
    en: {T:"Journal of Educational Computing Research", v:2, n:1, p:"5-23"},
    doi: "10.2190/2XPP-LTYH-98NQ-BU77",
    web: "doi"
  },
  'Sorva2013':{
    nombre: "Notional machines and introductory programming education",
    año: 2013,
    autores: [{A:"Sorva",N:"Juha"}],
    en: {T:"ACM Trans. Comput. Educ.", v:13, n:2, editorial:"Association for Computing Machinery"},
    doi: "10.1145/2483710.2483713",
    web: "doi"
  },
  'Young1981':{
    nombre: "The machine inside the machine: users' models of pocket calculators",
    año: 1981,
    autores: [{A:"Young",N:["Richard","M"]}],
    en: {T:"International Journal of Man-Machine Studies", v:15, n:1, p:"51-85"},
    issn: "0020-7373",
    doi: "10.1016/S0020-7373(81)80023-5",
    web: "https://www.sciencedirect.com/science/article/pii/S0020737381800235"
  },
  'Clancy2004':{
    nombre: "Misconceptions and attitudes that interfere with learning to program",
    año: 2005,
    autores: [{A:"Clancy",N:"Michael"}],
    en: {T:"Computer science education research", p:"95-110", editorial:"Taylor & Francis"}
  },
  'LiskovZilles1974':{
    nombre: "Programming with abstract data types",
    año: 1974,
    autores: [{A:"Liskov",N:"Barbara"},{A:"Zilles",N:"Stephen"}],
    en: {T:"ACM Sigplan Notices", v:9, n:4, p:"50-59", editorial:"ACM", l:"New York, NY, USA"}
  },
  'LlorensMolina1991':{
    nombre: "Comenzando a aprender química: ideas para el diseño curricular",
    año: 1991,
    autores: [{A:"Lloréns Molina",N:["Juan","Antonio"]}],
    editorial: "Visor"
  },
  'Moreira2002':{
    nombre: "Modelos mentales y modelos conceptuales en la enseñanza & aprendizaje de las ciencias",
    año: 2002,
    autores: [{A:"Moreira",N:["Marco","Antonio"]},{A:"Greca",N:["Ileana","María"]},{A:"Rodríguez Palmero",N:["María","Luz"]}],
    en: {T:"Revista brasileira de pesquisa em educação em ciências", v:2, n:3, p:"37-57"}
  },
  'QianLehman2017':{
    nombre: "Students’ misconceptions and other difficulties in introductory programming: A literature review",
    año: 2017,
    autores: [{A:"Qian",N:"Yizhou"},{A:"Lehman",N:"James"}],
    en: {T:"ACM Transactions on Computing Education (TOCE)", v:18, n:1, p:"1-24", editorial:"ACM", l:"New York, NY, USA"}
  },
  'Reynolds1998':{
    nombre: "Theories of programming languages",
    año: 1998,
    autores: [{A:"Reynolds",N:["John","C"]}],
    editorial: "Cambridge University Press"
  },
  'StructuredProgramming':{
    nombre: "Structured programming",
    año: 1972,
    autores: [{A:"Dahl",N:"Ole-Johan"},{A:"Dijkstra",N:["Edsger","Wybe"]},{A:"Hoare",N:"Charles Antony Richard"}],
    editorial: "Academic Press Ltd."
  },
  'duBoulay1981':{
    nombre: "The black box inside the glass box: presenting computing concepts to novices",
    año: 1981,
    autores: [{A:"du Boulay",N:"Benedict"},{A:"O'Shea",N:"Tim"},{A:"Monk",N:"John"}],
    en: {T:"International Journal of Man-Machine Studies", v:14, n:3, p:"237-249"},
    issn: "0020-7373",
    doi: "10.1016/S0020-7373(81)80056-9",
    web: "https://www.sciencedirect.com/science/article/pii/S0020737381800569"
  },
  'Reuter2021':{
    nombre: "Using Board Games to Support Computer Science Learning",
    año: 2021,
    autores: [{A:"Reuter", N:"Shawn"}],
    web: "https://umm-csci.github.io/senior-seminar/seminars/fall2021/reuter.pdf"
  },
  'Adams2008a':{
    nombre: "A Study of Educational Simulations Part I - Engagement and Learning",
    año: 2008,
    autores: [{A:"Adams",N:"Wendy"},{A:"Reid",N:"Sam"},{A:"LeMaster",N:"Ron"},{A:"Mckagan",N:"Sarah"},{A:"Perkins",N:"K"},{A:"Dubson",N:"Michael"},{A:"Wieman",N:"C"}],
    en: {T:"Journal of Interactive Learning Research", v:19, n:3, p:"397-419"}
  },
  'Adams2008b':{
    nombre: "A Study of Educational Simulations Part II - Interface Design",
    año: 2008,
    autores: [{A:"Adams",N:"Wendy"},{A:"Reid",N:"Sam"},{A:"LeMaster",N:"Ron"},{A:"Mckagan",N:"Sarah"},{A:"Perkins",N:"K"},{A:"Dubson",N:"Michael"},{A:"Wieman",N:"C"}],
    en: {T:"Journal of Interactive Learning Research", v:19, n:4, p:"551-577"}
  },
  'Cagnat90':{
    nombre: "The arcade laboratory: an environment to help teach algorithms",
    año: 1990,
    autores: [{A:"Cagnat",N:["J","M"]},{A:"Gueraud",N:"V"},{A:"Peyrin",N:["J","P"]}],
    en: {T:"SIGCSE Bull.", v:22, n:4, p:"37-42", editorial:"Association for Computing Machinery"},
    issn: "0097-8418",
    doi: "10.1145/122153.122160",
    web: "doi"
  },
  'Gueraud94':{
    nombre: "Software environments for computer aided education",
    año: 1994,
    autores: [{A:"Gueraud",N:"V"},{A:"Cagnat",N:["J","P"]},{A:"David",N:["J","P"]},{A:"Pernin",N:["J","P"]}],
    en: {T:"SIGCSE Bull.", v:26, n:2, p:"19-25", editorial:"Association for Computing Machinery"},
    issn: "0097-8418",
    doi: "10.1145/181648.181656",
    web: "doi"
  },
  'Nechypurenko2020':{
    nombre: "Using the Virtual Chemical Laboratories in Teaching the Solution of Experimental Problems in Chemistry of 9th Grade Students While Studying the Topic \"Solutions\"",
    año: 2022,
    autores: [{A:"Nechypurenko",N:"Pavlo"},{A:"Selivanova",N:"Tetiana"},{A:"Chernova",N:"Maryna"},{A:"Evangelist",N:"Olga"},{A:"Modlo",N:"Yevhenii"},{A:"Soloviev",N:"Vladimir"}],
    en: {T:"Proceedings of the 1st Symposium on Advances in Educational Technology - Volume 1: AET", p:"319-335", editorial:"SciTePress"},
    isbn: "978-989-758-558-6",
    doi: "10.5220/0010924100003364"
  },
  'Tselegkaridis2025':{
    nombre: "AABC: A Tool for Assessing Arduino Basic Coding Skills",
    año: 2025,
    autores: [{A:"Tselegkaridis",N:"Sokratis"},{A:"Sapounidis",N:"Theodosios"},{A:"Tokatlidis",N:"Christos"},{A:"Rapti",N:"Sophia"},{A:"Papakostas",N:"Dimitrios"}],
    en: {T:"Computer Applications in Engineering Education", v:33, n:3, p:"e70029"},
    doi: "10.1002/cae.70029",
    web: "https://onlinelibrary.wiley.com/doi/abs/10.1002/cae.70029"
  },
  'CompCurr2005':{dup:'CC2005'},
  'CC2005':{
    nombre: "Computing Curricula 2005: The Overview Report",
    año: 2006,
    autores: [{A:"Shackelford",N:"Russell"},{A:"McGettrick",N:"Andrew"},{A:"Sloan",N:"Robert"},{A:"Topi",N:"Heikki"},{A:"Davies",N:"Gordon"},{A:"Kamali",N:"Reza"},{A:"Cross",N:"James"},{A:"Impagliazzo",N:"John"},{A:"Leblanc",N:"Richard"},{A:"Lunt",N:"Barry"}],
    en: {T:"ACM SIGCSE Bulletin", v:38, p:"456-457"},
    doi: "10.1145/1121341.1121482",
    url: 'https://www.acm.org/binaries/content/assets/education/curricula-recommendations/cc2005-march06final.pdf',
    tags: ["Curriculum"]
  },
  'CC2001':{
    nombre: "Computing curricula 2001: computer science",
    año: 2001,
    autores: [{A:"Roberts",N:"Eric"},{A:"Engel",N:"G."},{A:"Chang",N:"Carl"},{A:"Cross",N:"J."},{A:"Shackelford",N:"R."},{A:"Sloan",N:"Robert"},{A:"Carver",N:"D."},{A:"Eckhouse",N:"Richard"},{A:"King",N:"W."},{A:"Lau",N:"Francis"},{A:"Srimani",N:"Pradip"},{A:"Austing",N:"R."}],
    en: {T:"ACM Transactions on Computing Education / ACM Journal of Educational Resources in Computing - TOCE/JERIC"}
  },
  'CC1991':{
    nombre: "Computing Curricula 1991: Report of the ACM/IEEE-CS Joint Curriculum Task Force",
    año: 1991,
    autores: "{ACM/IEEE-CS Joint Curriculum Task Force}",
    editorial: "Association for Computing Machinery",
    doi: "10.1145/2594148",
    web: "https://dl.acm.org/doi/epdf/10.1145/2594148"
  },
  'ACM78':{
    nombre: "Curriculum '78: recommendations for the undergraduate program in computer science— a report of the ACM curriculum committee on computer science",
    año: 1979,
    autores: [{A:"Austing",N:["Richard","H"]},{A:"Barnes",N:["Bruce","H"]},{A:"Bonnette",N:["Della","T"]},{A:"Engel",N:["Gerald","L"]},{A:"Stokes",N:"Gordon"}],
    en: {T:"Commun. ACM", v:22, n:3, p:"147-166", editorial:"Association for Computing Machinery"},
    issn: "0001-0782",
    doi: "10.1145/359080.359083",
    web: "doi"
  },
  'ACM77':{
    nombre: "Curriculum recommendations for the undergraduate program in computer science: a working report of the ACM committee on curriculum in computer sciences",
    año: 1977,
    autores: [{A:"Austing",N:["Richard","H"]},{A:"Barnes",N:["Bruce","H"]},{A:"Bonnette",N:["Delle.","T"]},{A:"Engel",N:["Gerald","L"]},{A:"Stokes",N:"Gordon"}],
    en: {T:"SIGCSE Bull.", v:9, n:2, p:"1-16", editorial:"Association for Computing Machinery"},
    issn: "0097-8418",
    doi: "10.1145/988948.988950",
    web: "doi"
  },
  'ACM68':{
    nombre: "Curriculum 68: Recommendations for academic programs in computer science: a report of the ACM curriculum committee on computer science",
    año: 1968,
    autores: [{A:"Atchison",N:["William","F"]},{A:"Conte",N:["Samuel","D"]},{A:"Hamblen",N:["John","W"]},{A:"Hull",N:["Thomas","E"]},{A:"Keenan",N:["Thomas","A"]},{A:"Kehl",N:["William","B"]},{A:"McCluskey",N:["Edward","J"]},{A:"Navarro",N:["Silvio","O"]},{A:"Rheinboldt",N:["Werner","C"]},{A:"Schweppe",N:["Earl","J"]},{A:"Viavant",N:"William"},{A:"Young",N:["David","M"]}],
    en: {T:"Commun. ACM", v:11, n:3, p:"151-197", editorial:"Association for Computing Machinery"},
    issn: "0001-0782",
    doi: "10.1145/362929.362976",
    web: "doi"
  },
  'CSC2013':{
    nombre: "Computer Science Curricula 2013: Curriculum Guidelines for Undergraduate Degree Programs in Computer Science",
    año: 2013,
    autores: "{Curricula Association}",
    isbn: "978-1-4503-2309-3",
    doi: "10.1145/2534860"
  },
  'CC2020':{
    nombre: "Computing Curricula 2020: Paradigms for Global Computing Education",
    año: 2020,
    autores: "{CC2020 Task Force}",
    en: {T:"Computing Curricula 2020"},
    web: "https://api.semanticscholar.org/CorpusID:235337485"
  }
};
