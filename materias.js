
const programas = {
    "IEN": [
        // =========================================
        // SEMESTRE 1
        // =========================================
        {
            codigo: "MAT1031",
            nombre: "Álgebra Lineal",
            creditos: 3,
            semestre_sugerido: 1,
            prerrequisitos:[],
            correquisitos:  [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        
        {
            codigo: "MAT1101",
            nombre: "Cálculo I - Diferencial",
            creditos: 5,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        
        {
            codigo: "IBA0022",
            nombre: "Expresión Gráfica",
            creditos: 3,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN0010",
            nombre: "Intro.  Ing. Electrónica",
            creditos: 1,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "CAS3020",
            nombre: "Comp. Comunicativas I",
            creditos: 3,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 2
        // =========================================
        {
            codigo: "MAT1111",
            nombre: "Cálculo II - Integral",
            creditos: 4,
            semestre_sugerido: 2,
            prerrequisitos: ["MAT1101"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "FIS1023",
            nombre: "Física I - Mecánica",
            creditos: 4,
            semestre_sugerido: 2,
            prerrequisitos: ["MAT1101"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IST2088",
            nombre: "Algoritm. y Progm. I",
            creditos: 3,
            semestre_sugerido: 2,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20","30"]
        },
        
        {
            codigo: "ELG1150",
            nombre: "Ciencias de la Vida",
            creditos: 3,
            semestre_sugerido: 2,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "CAS3030",
            nombre: "Comp. Comunicativas II",
            creditos: 3,
            semestre_sugerido: 2,
            prerrequisitos: ["CAS3020"],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        
        // =========================================
        // SEMESTRE 3
        // =========================================

       
        {
            codigo: "MAT4011",
            nombre: "Ecuaciones Diferenciales",
            creditos: 3,
            semestre_sugerido: 3,
            prerrequisitos: ["MAT1111"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
         {
            codigo: "MAT1121",
            nombre: "Cálculo III - Vectorial",
            creditos: 4,
            semestre_sugerido: 3,
            prerrequisitos: ["MAT1111", "MAT1031"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "FIS1033",
            nombre: "Física II - Electricidad",
            creditos: 4,
            semestre_sugerido: 3,
            prerrequisitos: ["FIS1023", "MAT1111"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "ELG1180",
            nombre: "Estudios del Caribe",
            creditos: 3,
            semestre_sugerido: 3,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
         {
            codigo: "ELG1190",
            nombre: "Ciencias Sociales",
            creditos: 3,
            semestre_sugerido: 3,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },



        // =========================================
        // SEMESTRE 4
        // =========================================

        {
            codigo: "IEL1011",
            nombre: "Circuitos I",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: ["FIS1033", "MAT1031"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "FIS1043",
            nombre: "Física III - Calor y Ondas",
            creditos: 4,
            semestre_sugerido: 4,
            prerrequisitos: ["FIS1023", "MAT1101"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "FIS1010",
            nombre: "Teoría Electromagnética",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: ["FIS1033","MAT4011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
       
        {
            codigo: "IST4360",
            nombre: "Sol. Comp. Prob. Ing.",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: ["IST2088", "MAT4011"],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10","20","30"]
        },
        
        {
            codigo: "ELG1140",
            nombre: "Historia",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        
        

        // =========================================
        // SEMESTRE 5
        // =========================================
        {
            codigo: "IEL1021",
            nombre: "Circuitos II",
            creditos: 4,
            semestre_sugerido: 5,
            prerrequisitos: ["IEL1011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4020",
            nombre: "Electrónica I",
            creditos: 4,
            semestre_sugerido: 5,
            prerrequisitos: ["IEL1011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "EST7042",
            nombre: "Análisis  Datos Ing. I",
            creditos: 4,
            semestre_sugerido: 5,
            prerrequisitos: ["MAT1111"],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        
        {
            codigo: "ELG0008",
            nombre: "Básica Profesional",
            creditos: 3,
            semestre_sugerido: 5,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        

        // =========================================
        // SEMESTRE 6
        // =========================================
        {
            codigo: "IEN4120",
            nombre: "Lógica Digital",
            creditos: 3,
            semestre_sugerido: 6,
            prerrequisitos: ["IEL1011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4030",
            nombre: "Electrónica II",
            creditos: 3,
            semestre_sugerido: 6,
            prerrequisitos: ["IEN4020", "IEL1021"], // yA NO Se requiere aprobar el comprehensivo para cursar Electrónica II
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL4010",
            nombre: "Máquinas Eléctricas I",
            creditos: 4,
            semestre_sugerido: 6,
            prerrequisitos: ["IEL1021", "FIS1010"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN7211",
            nombre: "Medios de Transmisión",
            creditos: 3,
            semestre_sugerido: 6,
            prerrequisitos: ["FIS1010"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        
        
        {
            codigo: "IEN4100",
            nombre: "Señales y Sistemas",
            creditos: 4,
            semestre_sugerido: 6,
            prerrequisitos: ["MAT4011"],
            correquisitos: [], // EL Comprehensivo ya no es pre requisito
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
       

        // =========================================
        // SEMESTRE 7
        // =========================================
        {
            codigo: "IEN7135",
            nombre: "Microprocesadores",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: ["IEN4120"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN7220",
            nombre: "Electrónica III",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: ["IEN4030"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL8435",
            nombre: "Mediciones e Instrumentación",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: ["IEL1021", "IEN4020"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN7065",
            nombre: "Comunicaciones",
            creditos: 4,
            semestre_sugerido: 7,
            prerrequisitos: ["IEN4100", "EST7042"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1170",
            nombre: "Ética",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
       

        // =========================================
        // SEMESTRE 8
        // =========================================

        {
            codigo: "IEN7136",
            nombre: "Microcontroladores",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: ["IEN4120"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN7123",
            nombre: "Diseño Electrónico",
            creditos: 2,
            semestre_sugerido: 8,
            prerrequisitos: [],// EL PREREQUISITO DE ELECTRÓNICA III YA NO ES NECESARIO PARA CURSAR DISEÑO ELECTRÓNICO
            correquisitos: ["IEN7136"],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN8430",
            nombre: "Telemática",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: ["IIN4311"], //NINIGUN PREREQUISITO "IEN7065", "IEN7211" ESTÁ, SOLO EL COMPREHENSIVO 
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL4045",
            nombre: "Control Automático",
            creditos: 4,
            semestre_sugerido: 8,
            prerrequisitos: ["IEN4100", "IEL8435"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        
         {
            codigo: "ELG0009",
            nombre: "Gestión",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        

        // =========================================
        // SEMESTRE 9
        // =========================================
        {
            codigo: "ELG1501",
            nombre: "Profesional I",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1502",
            nombre: "Profesional II",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        
        {
            codigo: "ELP4030",
            nombre: "Complementaria Libre I",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_libre",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1160",
            nombre: "Filosofía",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        
        
        {
            codigo: "ELG8400",
            nombre: "Innovación y Desarrollo Social",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        

        // =========================================
        // SEMESTRE 10
        // =========================================
        {
            codigo: "INV7365",
            nombre: "Proyecto Final",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: ["IGL1080","IEL4045","IEN7123","IEN8430","IIN4317"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1503",
            nombre: "Profesional III",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELP8090",
            nombre: "Complementaria Libre II",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_libre",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        
        
        {
            codigo: "ELG1130",
            nombre: "Humanidades",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // REQUISITOS ADICIONALES
        // =========================================
        {
            codigo: "IIN4311",
            nombre: "Examen Comprehensivo I",
            creditos: 0,
            semestre_sugerido: 5,
            prerrequisitos: ["FIS1023","FIS1033","FIS1043","MAT1121","MAT4011"],
            correquisitos: [],
            tipo: "examen_comprehensivo",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IIN4317",
            nombre: "Examen Comprehensivo II",
            creditos: 0,
            semestre_sugerido: 9,
            prerrequisitos: ["IIN4311"],
            correquisitos: [],
            tipo: "examen_comprehensivo",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4110",
            nombre: "Seminario de Carrera I",
            creditos: 0,
            semestre_sugerido: 4,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "seminario_carrera",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4115",
            nombre: "Seminario de Carrera II",
            creditos: 0,
            semestre_sugerido: 9,
            prerrequisitos: ["IEN4110"],
            correquisitos: [],
            tipo: "seminario_carrera",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },

        // =========================================
        // IDIOMAS
        // =========================================
        {
            codigo: "IGL1010",
            nombre: "Idiomas I",
            creditos: 0,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1020",
            nombre: "Idiomas II",
            creditos: 0,
            semestre_sugerido: 2,
            prerrequisitos: ["IGL1010"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1030",
            nombre: "Idiomas III",
            creditos: 0,
            semestre_sugerido: 3,
            prerrequisitos: ["IGL1020"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1040",
            nombre: "Idiomas IV",
            creditos: 0,
            semestre_sugerido: 4,
            prerrequisitos: ["IGL1030"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1050",
            nombre: "Idiomas V",
            creditos: 0,
            semestre_sugerido: 5,
            prerrequisitos: ["IGL1040"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1060",
            nombre: "Idiomas VI",
            creditos: 0,
            semestre_sugerido: 6,
            prerrequisitos: ["IGL1050"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1070",
            nombre: "Idiomas VII",
            creditos: 0,
            semestre_sugerido: 7,
            prerrequisitos: ["IGL1060"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1080",
            nombre: "Idiomas VIII",
            creditos: 0,
            semestre_sugerido: 8,
            prerrequisitos: ["IGL1070"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        }
    ],
    
"IEL": [

        // =========================================
        // SEMESTRE 1
        // =========================================
        {
            codigo: "MAT1031",
            nombre: "Álgebra Lineal",
            creditos: 3,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "MAT1101",
            nombre: "Cálculo I - Diferencial",
            creditos: 5,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IBA0022",
            nombre: "Expresión Gráfica",
            creditos: 3,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IEL0010",
            nombre: "Intro. Ing. Eléctrica",
            creditos: 1,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "CAS3020",
            nombre: "Comp. Comunicativas I",
            creditos: 3,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 2
        // =========================================
        {
            codigo: "MAT1111",
            nombre: "Cálculo II - Integral",
            creditos: 4,
            semestre_sugerido: 2,
            prerrequisitos: ["MAT1101"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "FIS1023",
            nombre: "Física I - Mecánica",
            creditos: 4,
            semestre_sugerido: 2,
            prerrequisitos: ["MAT1101"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IST2088",
            nombre: "Algoritm. y Progm. I",
            creditos: 3,
            semestre_sugerido: 2,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        
        {
            codigo: "ELG1150",
            nombre: "Ciencias de la Vida",
            creditos: 3,
            semestre_sugerido: 2,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "CAS3030",
            nombre: "Comp. Comunicativas II",
            creditos: 3,
            semestre_sugerido: 2,
            prerrequisitos: ["CAS3020"],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 3
        // =========================================
        {
            codigo: "MAT4011",
            nombre: "Ecuaciones Diferenciales",
            creditos: 3,
            semestre_sugerido: 3,
            prerrequisitos: ["MAT1111"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "MAT1121",
            nombre: "Cálculo III - Vectorial",
            creditos: 4,
            semestre_sugerido: 3,
            prerrequisitos: ["MAT1111", "MAT1031"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "FIS1033",
            nombre: "Física II - Electricidad",
            creditos: 4,
            semestre_sugerido: 3,
            prerrequisitos: ["FIS1023", "MAT1111"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "ELG1140",
            nombre: "Historia",
            creditos: 3,
            semestre_sugerido: 3,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "ELG1190",
            nombre: "Ciencias Sociales",
            creditos: 3,
            semestre_sugerido: 3,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 4
        // =========================================
        {
            codigo: "IEL1011",
            nombre: "Circuitos I",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: ["MAT1031"],
            correquisitos: ["FIS1033"],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "FIS1043",
            nombre: "Física III - Calor y Ondas",
            creditos: 4,
            semestre_sugerido: 4,
            prerrequisitos: ["MAT1101", "FIS1023"],
            correquisitos: [],
            tipo: "ciencias_basicas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "FIS1010",
            nombre: "Teoría Electromag.",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: ["MAT4011", "FIS1033"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        
        {
            codigo: "EST7042",
            nombre: "Análisis Datos Ing. I",
            creditos: 4,
            semestre_sugerido: 4,
            prerrequisitos: ["MAT1111"],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        
        {
            codigo: "ELG1180",
            nombre: "Estudios del Caribe",
            creditos: 3,
            semestre_sugerido: 4,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 5
        // =========================================
        {
            codigo: "IEL1021",
            nombre: "Circuitos II",
            creditos: 4,
            semestre_sugerido: 5,
            prerrequisitos: ["IEL1011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4020",
            nombre: "Electrónica I",
            creditos: 4,
            semestre_sugerido: 5,
            prerrequisitos: ["IEL1011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IST4360",
            nombre: "Sol. Comp. Prob. Ing.",
            creditos: 3,
            semestre_sugerido: 5,
            prerrequisitos: ["MAT4011", "IST2088"],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IME7061",
            nombre: "Termodinámica I",
            creditos: 3,
            semestre_sugerido: 5,
            prerrequisitos: ["FIS1043"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "ELG0008",
            nombre: "Básica Profesional",
            creditos: 3,
            semestre_sugerido: 5,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },

        // =========================================
        // SEMESTRE 6
        // =========================================
        {
            codigo: "IEN4120",
            nombre: "Lógica Digital",
            creditos: 3,
            semestre_sugerido: 6,
            prerrequisitos: ["IEL1011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL4011",
            nombre: "Máquinas Eléctricas I",
            creditos: 4,
            semestre_sugerido: 6,
            prerrequisitos: ["IEL1021", "FIS1010"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL8435",
            nombre: "Medición e Instrumentación",
            creditos: 3,
            semestre_sugerido: 6,
            prerrequisitos: ["IEL1021", "IEN4020"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4100",
            nombre: "Señales y Sistemas",
            creditos: 4,
            semestre_sugerido: 6,
            prerrequisitos: ["MAT4011"],
            correquisitos: [],
            tipo: "nucleo_basico_disciplinar",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1170",
            nombre: "Ética",
            creditos: 3,
            semestre_sugerido: 6,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 7
        // =========================================
        {
            codigo: "IEL4020",
            nombre: "Máquinas Eléctricas II",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: ["IEL4011", "IME7061"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4150",
            nombre: "Instalaciones Eléctricas",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: ["IEL1021"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL7070",
            nombre: "Elem. de Sist. de Pot.",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: ["IEL1021","IST4360","IEN4100"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL4045",
            nombre: "Control Automático",
            creditos: 4,
            semestre_sugerido: 7,
            prerrequisitos: ["IEN4100","IEL8435"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1160",
            nombre: "Filosofía",
            creditos: 3,
            semestre_sugerido: 7,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 8
        // =========================================
        {
            codigo: "IEL7240",
            nombre: "Protecciones Eléctricas",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: ["IEL7070"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL7010",
            nombre: "Análisis de Sist. de Pot.",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: ["IEL7070"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL7150",
            nombre: "Subestaciones Eléctricas",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: ["IEL7070"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEL7250",
            nombre: "Lín. y Red. de Trans.",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: ["FIS1010", "IEL1021"],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG0009",
            nombre: "Gestión",
            creditos: 3,
            semestre_sugerido: 8,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_basico_ingenierias",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 9
        // =========================================
        

        {
            codigo: "ELG1401",
            nombre: "Profesional I",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1402",
            nombre: "Profesional II",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELP4030",
            nombre: "Complem. Libre I",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_libre",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
      
        {
            codigo: "ELG8400",
            nombre: "Innov. Desar. Socie.",
            creditos: 3,
            semestre_sugerido: 9,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },

        // =========================================
        // SEMESTRE 10
        // =========================================
        {
            codigo: "IEL1165",
            nombre: "Proyecto Final",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [
                "IEL7240",
                "IEL7150",
                "IEL7250",
                "IEL4045",
                "IEL7010",
            ],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELG1403",
            nombre: "Profesional III",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_profesional",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "ELP8090",
            nombre: "Complem. Libre II",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "formacion_libre",
            complejidad: null,
            periodos_ofertados: ["10","20", "30"]
        },
        {
            codigo: "ELG1130",
            nombre: "Humanidades",
            creditos: 3,
            semestre_sugerido: 10,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "nucleo_uninorte",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        // =========================================
        // REQUISITOS ADICIONALES
        // =========================================
        {
            codigo: "IIN4311",
            nombre: "Examen Comprehensivo I",
            creditos: 0,
            semestre_sugerido: 5,
            prerrequisitos: ["FIS1023","FIS1033","FIS1043","MAT1121","MAT4011"],
            correquisitos: [],
            tipo: "examen_comprehensivo",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IIN4317",
            nombre: "Examen Comprehensivo II",
            creditos: 0,
            semestre_sugerido: 9,
            prerrequisitos: ["IIN4311"],
            correquisitos: [],
            tipo: "examen_comprehensivo",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4110",
            nombre: "Seminario de Carrera I",
            creditos: 0,
            semestre_sugerido: 4,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "seminario_carrera",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },
        {
            codigo: "IEN4115",
            nombre: "Seminario de Carrera II",
            creditos: 0,
            semestre_sugerido: 9,
            prerrequisitos: ["IEN4110"],
            correquisitos: [],
            tipo: "seminario_carrera",
            complejidad: null,
            periodos_ofertados: ["10", "30"]
        },

        // =========================================
        // IDIOMAS
        // =========================================
        {
            codigo: "IGL1010",
            nombre: "Idiomas I",
            creditos: 0,
            semestre_sugerido: 1,
            prerrequisitos: [],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1020",
            nombre: "Idiomas II",
            creditos: 0,
            semestre_sugerido: 2,
            prerrequisitos: ["IGL1010"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1030",
            nombre: "Idiomas III",
            creditos: 0,
            semestre_sugerido: 3,
            prerrequisitos: ["IGL1020"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1040",
            nombre: "Idiomas IV",
            creditos: 0,
            semestre_sugerido: 4,
            prerrequisitos: ["IGL1030"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1050",
            nombre: "Idiomas V",
            creditos: 0,
            semestre_sugerido: 5,
            prerrequisitos: ["IGL1040"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1060",
            nombre: "Idiomas VI",
            creditos: 0,
            semestre_sugerido: 6,
            prerrequisitos: ["IGL1050"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1070",
            nombre: "Idiomas VII",
            creditos: 0,
            semestre_sugerido: 7,
            prerrequisitos: ["IGL1060"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        },
        {
            codigo: "IGL1080",
            nombre: "Idiomas VIII",
            creditos: 0,
            semestre_sugerido: 8,
            prerrequisitos: ["IGL1070"],
            correquisitos: [],
            tipo: "idiomas",
            complejidad: null,
            periodos_ofertados: ["10", "20", "30"]
        }

    ],

};
