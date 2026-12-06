const EXAM_BLOCKS = [
  {
    shortTitle: "Bloque 1: Vademécum",
    title: "Bloque 1: Vademécum, Productos y Tratamientos Cosmiátricos",
    questions: [
      {
        num: 1,
        text: "¿Cuáles son los dos principios activos principales del Querabland Pédico y qué propiedades le confieren?",
        options: [
          "a) Mentol y alcanfor; propiedades refrescantes y vasoconstrictoras.",
          "b) Sal de amonio cuaternario y ácido salicílico; propiedades germicidas y suavizantes de durezas epidérmicas.",
          "c) Óxido de zinc y carbonato de magnesio; propiedades secantes y antimicóticas.",
          "d) Lanolina y vitamina E; propiedades nutritivas y reepitelizantes."
        ],
        answer: 1
      },
      {
        num: 2,
        text: "¿Cuál es el tiempo de acción indicado para un apósito con Querabland Pédico sobre una queratosis antes de exfoliar?",
        options: [
          "a) De 15 a 20 minutos.",
          "b) De 2 a 5 minutos (o hasta que la queratosis ablande).",
          "c) 30 segundos exactos.",
          "d) De 24 a 36 horas cubierto con gasa."
        ],
        answer: 1
      },
      {
        num: 3,
        text: "¿Qué producto de la línea pédica está formulado con carbonato de magnesio, óxido y estearato de zinc, siendo imprescindible en pie de atleta y onicomicosis?",
        options: [
          "a) Crema Nutritiva Pédica.",
          "b) Instanal Lubricante Pédico.",
          "c) Crema Atlética.",
          "d) Crema Desodorante Refrescante Pédica."
        ],
        answer: 2
      },
      {
        num: 4,
        text: "¿Cómo se prepara la mezcla antimicótica en vaso Dappen indicada en el tratamiento cosmiátrico de las onicomicosis?",
        options: [
          "a) 1 parte de Crema Atlética y 2 partes de Polvo Pédico (Desodorante Antisudoral).",
          "b) 2 partes de Loción Emoliente y 1 parte de Querabland.",
          "c) Partes iguales de Crema Revitalizante y Calz'odor.",
          "d) 1 parte de Crema Nutritiva y 3 partes de Sales Aromáticas."
        ],
        answer: 0
      },
      {
        num: 5,
        text: "¿Cuál es la forma correcta de utilizar el polvo Calz'odor?",
        options: [
          "a) Espolvorearlo directamente en los espacios interdigitales húmedos antes de ponerse medias.",
          "b) Espolvorear el interior del calzado al sacarlo, dejarlo actuar preferentemente 24 horas y retirarlo antes de volver a calzarse.",
          "c) Disolver dos cucharadas en dos litros de agua tibia para hacer pediluvios.",
          "d) Mezclarlo con Crema Instanal para masajes descontracturantes."
        ],
        answer: 1
      },
      {
        num: 6,
        text: "¿Qué precaución fundamental se debe tener al aplicar la Crema Desodorante Refrescante Pédica (con mentol)?",
        options: [
          "a) No aplicarla en deportistas ni personas que permanecen mucho tiempo de pie.",
          "b) No realizar masajes profundos con ella para evitar la vasodilatación periférica.",
          "c) Enjuagarla inmediatamente con agua fría tras su aplicación.",
          "d) Aplicarla únicamente sobre heridas abiertas o fisuras sangrantes."
        ],
        answer: 1
      },
      {
        num: 7,
        text: "¿Qué efecto produce el uso de Sales Estimulantes para Pediluvios (mirra, canela y clavo) según la temperatura del agua?",
        options: [
          "a) En agua tibia-caliente producen vasoconstricción; en agua fría producen vasodilatación.",
          "b) En agua tibia-caliente potencian la acción estimulante generando calor periférico y relajación muscular; en agua a temperatura natural producen leve vasoconstricción periférica, disminuyendo edemas.",
          "c) Solo pueden usarse en agua helada durante 5 minutos.",
          "d) Su efecto es idéntico a cualquier temperatura, pero en agua caliente pierden su poder germicida."
        ],
        answer: 1
      },
      {
        num: 8,
        text: "¿Cuál es la dosificación exacta de Sales Estimulantes para un pediluvio y quiénes tienen contraindicada la bañoterapia con sales sin consulta médica?",
        options: [
          "a) 6 cucharadas soperas en 1 litro de agua; contraindicada en niños.",
          "b) 2 cucharadas soperas disueltas en aproximadamente 2 litros de agua durante 15 minutos; contraindicada en embarazadas y enfermos cardiovasculares sin consulta médica.",
          "c) 1 cucharadita de té en 5 litros de agua; contraindicada en deportistas.",
          "d) 4 cucharadas soperas en 1 litro de agua; contraindicada en personas con pie plano."
        ],
        answer: 1
      },
      {
        num: 9,
        text: "¿Qué función cumple el Cemento Quirúrgico en pedicuría y cuál es su tiempo máximo de permanencia?",
        options: [
          "a) Separa la lámina del surco de forma permanente; tiempo ilimitado.",
          "b) Desinflama y calma el dolor (usado al retirar la espícula de un granuloma o inflamación dolorosa); se deja de 24 a 36 horas (máximo 48 horas).",
          "c) Ablanda hiperqueratosis plantares gruesas; se deja 5 minutos.",
          "d) Protege la entrada de microbios en el ojo de gallo; tiempo ilimitado."
        ],
        answer: 1
      },
      {
        num: 10,
        text: "¿Para qué patologías se utiliza la Pasta de Obturación y cuál es su tiempo de permanencia?",
        options: [
          "a) Para perforar uñas engrosadas; se retira a los 10 minutos.",
          "b) Para separar la lámina del surco y mantener surcos limpios en onicofosis, onicolisis, onicocriptosis y rodetes exuberantes; tiempo ilimitado.",
          "c) Para eliminar verrugas plantares; se cambia cada 24 horas.",
          "d) Para hidratar talones agrietados; se deja toda la noche."
        ],
        answer: 1
      },
      {
        num: 11,
        text: "¿Cuál es la función y el uso de la Pasta Antiséptica Lentamente?",
        options: [
          "a) Proteger la entrada de microbios patógenos; se usa en heloma blando (ojo de gallo) y heloma séptico por tiempo ilimitado.",
          "b) Rebajar uñas con onicogrifosis; se aplica con torno.",
          "c) Calmar calambres musculares; se aplica con masajes rotatorios.",
          "d) Desprender el esmalte de las uñas; se retira con algodón."
        ],
        answer: 0
      },
      {
        num: 12,
        text: "Si un paciente presenta piel severamente seca o escamada en los pies, ¿qué producto recomienda el Vademécum en lugar o como refuerzo de la Crema Nutritiva Pédica?",
        options: [
          "a) Crema para Impurezas.",
          "b) Crema Revitalizante con Vitamina A.",
          "c) Gel Corporal Criógeno.",
          "d) Loción Tónica Astringente."
        ],
        answer: 1
      },
      {
        num: 13,
        text: "¿Qué principios activos contiene el Bálsamo Herbal Pédico y qué acción ejerce?",
        options: [
          "a) Hamamelis, manzanilla, milenrama y árnica; estimulante de la circulación periférica, astringente, suavizante y relajante.",
          "b) Ácido cítrico y microgránulos de polietileno; exfoliante mecánico.",
          "c) Aceite de zanahoria y betacarotenos; protector solar.",
          "d) Sulfato de cobre y formol; secante extremo."
        ],
        answer: 0
      },
      {
        num: 14,
        text: "¿Para qué tipo de casos está especialmente indicada la crema Instanal Lubricante Pédico?",
        options: [
          "a) Para pieles con micosis interdigital activa y maceración.",
          "b) Para masajes de piernas y pies cansados, doloridos y fríos, ya que aumenta el calor de la piel y activa la circulación periférica.",
          "c) Para secar la hiperhidrosis severa.",
          "d) Como paso previo al fresado con torno."
        ],
        answer: 1
      },
      {
        num: 15,
        text: "En el tratamiento domiciliario recomendado para la Onicomicosis con sedimento en forma de polvillo, ¿cómo se prepara el pediluvio?",
        options: [
          "a) 2 cucharadas de Sales Aromáticas en 2 litros de agua fría.",
          "b) 3 cucharadas de Loción Emoliente por litro de agua tibia-caliente durante 15 minutos, secar y cepillar con cepillo suave.",
          "c) 6 cucharadas de Querabland en 1 litro de agua durante 30 minutos.",
          "d) Agua con lavandina diluida al 10%."
        ],
        answer: 1
      },
      {
        num: 16,
        text: "¿Cuál es el tratamiento cosmiátrico indicado para la Uña Epidérmica (blanda y débil)?",
        options: [
          "a) Rebajar con fresón de acero y aplicar Pasta de Obturación.",
          "b) Aplicar Crema Nutritiva.",
          "c) Perforar la lámina y colocar Crema Atlética.",
          "d) Colocar cemento quirúrgico durante 48 horas."
        ],
        answer: 1
      },
      {
        num: 17,
        text: "Ante un Hematoma Subungueal doloroso de origen traumático confirmado, ¿qué crema se coloca tras eliminar la sangre coagulada y hacer antisepsia?",
        options: [
          "a) Crema Revitalizante (cubriendo luego con gasa y piel sintética).",
          "b) Crema Peeling Corporal.",
          "c) Gel Criógeno.",
          "d) Pasta de Obturación."
        ],
        answer: 0
      },
      {
        num: 18,
        text: "¿Qué se debe hacer si un paciente consulta por una mancha oscura debajo de la uña (posible hematoma subungueal) pero NO tiene certeza de haber sufrido un traumatismo?",
        options: [
          "a) Perforar igualmente con fresa de acero para drenar.",
          "b) No tocar y derivar al médico dermatólogo (puede tratarse de otra patología grave).",
          "c) Aplicar Querabland durante 10 minutos y raspar con bisturí.",
          "d) Cubrir con esmalte protector y citar en un mes."
        ],
        answer: 1
      },
      {
        num: 19,
        text: "¿Qué producto se utiliza para el cuidado de las manos del propio pedicuro en el tratamiento de Maniluvios creado por el Dr. Quaglia en 1965?",
        options: [
          "a) Solución emoliente tibia-caliente con exactamente 2 cucharadas de Sales Aromáticas (por su poder revulsivo, sin importar la cantidad de agua) durante 15 minutos, seguido de masajes con Crema Instanal.",
          "b) Baño de parafina caliente y exfoliación con piedra pómez.",
          "c) Inmersión en alcohol fino puro durante 5 minutos.",
          "d) Pediluvio con 6 cucharadas de Loción Emoliente y Crema Atlética."
        ],
        answer: 0
      },
      {
        num: 20,
        text: "En el tratamiento cosmiátrico del Papiloma Subungueal (verruga debajo de la uña), ¿cada cuántos días se repite el procedimiento en gabinete?",
        options: [
          "a) Cada 24 horas.",
          "b) Cada 3 días.",
          "c) Una vez al mes.",
          "d) Cada 15 días."
        ],
        answer: 1
      }
    ]
  },
  {
    shortTitle: "Bloque 2: Protocolos y Uñas",
    title: "Bloque 2: Protocolos de Atención, Onicopatologías y Masajes",
    questions: [
      {
        num: 21,
        text: "En la preparación del gabinete para un profesional DIESTRO, ¿cómo deben ubicarse la mesa del instrumental y la lámpara?",
        options: [
          "a) Mesa a la izquierda del experto y lámpara a la derecha.",
          "b) Mesa a la derecha del experto y lámpara a la izquierda (en zurdos se invierte).",
          "c) Ambas detrás del sillón del paciente.",
          "d) Mesa frente al paciente y lámpara sobre el taburete apoya-pie."
        ],
        answer: 1
      },
      {
        num: 22,
        text: "Durante la etapa de Interrogatorio, Inspección y Palpación, ¿qué patologías generales requieren especial atención en el interrogatorio y qué se evalúa en la palpación?",
        options: [
          "a) Interrogatorio: alergias estacionales; Palpación: longitud de los dedos.",
          "b) Interrogatorio: diabetes y problemas cardiovasculares; Palpación: temperatura de los pies, presencia de anomalías o edemas y pulso pédico.",
          "c) Interrogatorio: cirugías dentales; Palpación: grosor del talón.",
          "d) Interrogatorio: hábitos deportivos; Palpación: flexibilidad de la rodilla."
        ],
        answer: 1
      },
      {
        num: 23,
        text: "En la secuencia de atención, ¿cómo se realiza la humectación de las uñas en un profesional diestro?",
        options: [
          "a) Comenzando por el dedo gordo del pie derecho hasta el quinto dedo del pie izquierdo.",
          "b) Colocando una fina capa de algodón desde la uña del 5° dedo del pie izquierdo, en forma de abanico, hasta terminar en la uña del 5° dedo del pie derecho (en zurdos se invierte).",
          "c) Sumergiendo ambos pies juntos en un bol con Querabland puro.",
          "d) Aplicando Querabland directamente con los dedos sin usar algodón ni pinza."
        ],
        answer: 1
      },
      {
        num: 24,
        text: "¿En qué orden se realiza la humectación de helomas e hiperqueratosis?",
        options: [
          "a) Talones primero, luego plantares y por último dorsales.",
          "b) Zona dorsal del pie izquierdo, luego dorsal del pie derecho; plantares del pie izquierdo y luego derecho; finalizando con los talones en el mismo orden.",
          "c) Pie derecho completo primero y luego pie izquierdo completo.",
          "d) Únicamente donde el paciente manifieste dolor agudo."
        ],
        answer: 1
      },
      {
        num: 25,
        text: "En la secuencia de atención, ¿qué paso se realiza inmediatamente DESPUÉS de la humectación de uñas y mientras el ablandador sigue actuando sobre los helomas e hiperqueratosis?",
        options: [
          "a) El pulido final con torno.",
          "b) El masaje cosmetológico con crema.",
          "c) El corte y la higiene de las uñas (retirando los apósitos de una en una, empezando por el 5° dedo del pie izquierdo).",
          "d) La colocación de descargas y parches."
        ],
        answer: 2
      },
      {
        num: 26,
        text: "¿En qué casos está estrictamente contraindicado el uso del torno durante la atención pedicura?",
        options: [
          "a) Cuando el paciente tiene uñas engrosadas.",
          "b) Cuando el paciente tiene colocado un marcapasos.",
          "c) Cuando el paciente presenta hiperqueratosis en el talón.",
          "d) Cuando el paciente tiene pie plano de 1° grado."
        ],
        answer: 1
      },
      {
        num: 27,
        text: "En el paso D (Terminación de la atención - Aplicaciones cosmetológicas), ¿cómo se realiza el masaje en los dedos y en la zona plantar?",
        options: [
          "a) Dedos: en forma descendente hacia la punta; Zona plantar: con los nudillos en círculos.",
          "b) Dedos: en forma ascendente hacia el corazón (en forma de guante); Zona plantar: con los pulgares dirigidos hacia el talón, apoyando los cuatro dedos de cada mano cruzados sobre el empeine.",
          "c) Dedos: girando cada dedo con fuerza; Zona plantar: con el canto de la mano.",
          "d) No se realizan masajes en los dedos para no contaminar las uñas."
        ],
        answer: 1
      },
      {
        num: 28,
        text: "¿Cuál es el factor desencadenante principal de la Onicocriptosis (uña encarnada)?",
        options: [
          "a) La falta de vitaminas en la dieta.",
          "b) Un mal corte efectuado en el borde lateral de la uña (sumado a factores predisponentes como uña involuta, calzado estrecho o desviación de dedos).",
          "c) El uso de calzado abierto en verano.",
          "d) El crecimiento excesivamente rápido de la matriz ungueal."
        ],
        answer: 1
      },
      {
        num: 29,
        text: "En el protocolo de tratamiento de la Onicocriptosis, ¿con qué instrumental y en qué dirección se retira la espícula?",
        options: [
          "a) Se hace un pequeño corte inicial con alicate recto en el borde lateral y luego se introduce la gubia, cortando de forma suave pero firme desde la parte distal a la proximal, de una sola vez.",
          "b) Se arranca la espícula tirando hacia afuera con pinza diente de ratón.",
          "c) Se corta todo el borde frontal con alicate curvo hasta la matriz.",
          "d) Se lima la espícula desde arriba con disco de esmeril grueso."
        ],
        answer: 0
      },
      {
        num: 30,
        text: "Después de retirar la espícula en una Onicocriptosis y realizar antisepsia, ¿qué se coloca en el surco y cuándo se cita al paciente a control?",
        options: [
          "a) Una mecha de gasa con Crema Revitalizante cubierta con piel sintética o moleskin; se controla a las 24 o 48 horas según el grado.",
          "b) Alcohol puro y se deja descubierto sin control posterior.",
          "c) Crema Peeling y se controla a los 30 días.",
          "d) Cera depilatoria tibia para sellar el surco."
        ],
        answer: 0
      },
      {
        num: 31,
        text: "¿Qué es la Onicofosis y cuál es su mecanismo de producción más común?",
        options: [
          "a) Una infección por hongos en la matriz; causada por humedad.",
          "b) La producción de hiperqueratosis en el surco ungueal, causada por la presión convergente entre la uña y el dedo vecino, o entre el zapato y la uña.",
          "c) La caída completa de la uña; causada por un golpe.",
          "d) Manchas blancas en la uña; causadas por falta de calcio."
        ],
        answer: 1
      },
      {
        num: 32,
        text: "¿En qué se diferencia la Onicauxis de la Paquioniquia según el manual?",
        options: [
          "a) La onicauxis es el engrosamiento uniforme de toda la lámina ungueal (muy dura y generalmente con brillo); la paquioniquia es un aumento de espesor y consistencia hacia el borde libre (de origen congénito o por calzado corto).",
          "b) La onicauxis es causada por hongos y la paquioniquia por bacterias.",
          "c) La onicauxis afecta solo a niños y la paquioniquia solo a deportistas.",
          "d) Son exactamente la misma alteración congénita."
        ],
        answer: 0
      },
      {
        num: 33,
        text: "¿Cómo se distingue clínicamente una onicomicosis causada por Dermatofitos (Trichophyton rubrum) de una causada por Candida albicans?",
        options: [
          "a) Los dermatofitos comienzan por el borde distal, la uña pierde brillo, se deforma, se vuelve quebradiza y no forman onixis/perionixis previa; la Candida presenta formación previa de onixis/perionixis inflamatoria dolorosa y la uña conserva su brillo y dureza normal.",
          "b) La Candida nunca causa inflamación periungueal y los dermatofitos siempre producen pus.",
          "c) Los dermatofitos solo atacan las manos y la Candida solo los pies.",
          "d) No tienen ninguna diferencia clínica observable."
        ],
        answer: 0
      },
      {
        num: 34,
        text: "¿Cuál es la característica clínica distintiva de la Onicomicosis Filamentosa y cómo se aborda con el torno?",
        options: [
          "a) Tiñe toda la uña de negro; se rebaja por completo hasta el lecho.",
          "b) Se introduce por el borde libre sobre el lecho dérmico formando una línea filamentosa que termina en un punto blanco; se rebaja la uña y se perfora con cuidado exactamente donde aparece el punto blanco.",
          "c) Produce un olor fétido con caída inmediata de la cutícula; no se usa torno.",
          "d) Aparece únicamente tras usar esmalte rojo; se trata solo con Querabland."
        ],
        answer: 1
      },
      {
        num: 35,
        text: "¿Qué agentes causan habitualmente la Micosis de raíz y matriz en manos y pies?",
        options: [
          "a) En manos, líquidos alcalinos (lavandina, detergentes, tinturas) que ablandan la cutícula permitiendo el paso de microbios; en pies, andar descalzo en lugares públicos (clubes, ómnibus).",
          "b) El uso exclusivo de medias de algodón blanco.",
          "c) La exposición prolongada al sol.",
          "d) El corte recto de las uñas."
        ],
        answer: 0
      },
      {
        num: 36,
        text: "¿Qué son la Uña de Terry y la Uña mitad y mitad, y a qué patologías generales se asocian?",
        options: [
          "a) Ambas son variantes de onicomicosis superficial.",
          "b) La Uña de Terry (blanca con banda rosada distal) se asocia a cirrosis; la Uña mitad y mitad (mitad rosada y mitad blanca) suele darse en insuficiencias renales.",
          "c) Ambas son traumatismos por calzado apretado.",
          "d) La Uña de Terry indica falta de hierro y la mitad y mitad indica pie plano."
        ],
        answer: 1
      },
      {
        num: 37,
        text: "¿Qué es la Uña Hipocrática (o en vidrio de reloj) y qué indica?",
        options: [
          "a) Uña hundida en forma de cuchara; indica anemia leve.",
          "b) Uña redonda y convexa acompañada de dedos en palillo de tambor; obedece a trastornos respiratorios graves (asma, tuberculosis) o cardíacos.",
          "c) Uña punteada en dedal; indica psoriasis.",
          "d) Uña con un surco central en árbol de navidad; indica tic nervioso."
        ],
        answer: 1
      },
      {
        num: 38,
        text: "¿Cómo se diferencian los Surcos de Beau-Reil de la Distrofia de Heller?",
        options: [
          "a) Los surcos de Beau-Reil son estrías transversales por retraso en el crecimiento ungueal (infecciones, fiebre, traumatismos); la Distrofia de Heller es un surco longitudinal con estriaciones laterales en aspecto de 'árbol de navidad' por traumatismos reiterados (tics nerviosos).",
          "b) Los surcos de Beau-Reil son longitudinales y la Distrofia de Heller es transversal.",
          "c) Ambos son causados por hongos dermatofitos.",
          "d) Los surcos de Beau-Reil solo aparecen en los pies y la Distrofia de Heller solo en el dedo gordo."
        ],
        answer: 0
      },
      {
        num: 39,
        text: "¿Qué es la Exostosis Subungueal y cuál es la conducta correcta del pedicuro?",
        options: [
          "a) Una verruga debajo de la uña; se perfora y se aplica Crema Atlética cada 3 días.",
          "b) Una proliferación ósea en la falange distal del dedo gordo que levanta la uña (se transparenta rosado y empalidece al presionar); es muy dolorosa y su tratamiento es exclusivamente médico (cirugía por traumatólogo).",
          "c) Un callo blando en el surco; se exfolia con gubia fina.",
          "d) Una acumulación de pus; se drena con escalpelo."
        ],
        answer: 1
      },
      {
        num: 40,
        text: "¿A qué velocidad promedio crecen las uñas de los pies y por qué su crecimiento es más lento que el de las manos?",
        options: [
          "a) 10 mm cada 30 días; por menor irrigación.",
          "b) 3 mm cada 30 días; debido a que deben soportar la presión constante del calzado.",
          "c) 0,5 mm por año; porque carecen de matriz ungueal.",
          "d) 5 mm por semana; por el contacto con el suelo."
        ],
        answer: 1
      }
    ]
  },
  {
    shortTitle: "Bloque 3: Pedigrafía y Plantillas",
    title: "Bloque 3: Impresión Pedigráfica, Plantillas, Calzado y Código de Anomalías",
    questions: [
      {
        num: 41,
        text: "¿Cuál es la distribución del peso corporal en un pie descalzo (o plano) frente a un zapato con taco alto?",
        options: [
          "a) Descalzo: 70% talón y 30% antepié; Taco alto: 50% y 50%.",
          "b) Descalzo: 50% parte anterior y 50% parte posterior; Taco alto: 70% parte anterior y 30% parte posterior.",
          "c) Descalzo: 100% sobre los dedos; Taco alto: 100% sobre el calcáneo.",
          "d) No hay diferencia en la distribución de presión, solo cambia el ángulo del tobillo."
        ],
        answer: 1
      },
      {
        num: 42,
        text: "Según el manual, ¿qué altura y tipo de taco permite distribuir los puntos de apoyo de modo uniforme estimulando la circulación sanguínea local?",
        options: [
          "a) Taco aguja de 8 a 10 cm.",
          "b) Zapatos totalmente planos sin ningún tipo de elevación (0 cm).",
          "c) Zapatos de 4 a 5 cm de taco (tipo carretel).",
          "d) Plataformas rígidas de más de 7 cm."
        ],
        answer: 2
      },
      {
        num: 43,
        text: "¿Qué diferencia existe entre el Pie Griego, el Pie Egipcio y el Pie Romano?",
        options: [
          "a) La altura del arco longitudinal interno.",
          "b) La relación de longitud entre los dedos (especialmente el segundo dedo respecto al primero): en el griego el 2° dedo es más largo que el 1°; en el egipcio el 1° es el más largo y van decreciendo; en el romano los primeros dedos tienen casi la misma longitud (cuadrado).",
          "c) El tamaño del talón en relación con el tobillo.",
          "d) La presencia o ausencia de huesos sesamoideos."
        ],
        answer: 1
      },
      {
        num: 44,
        text: "En la fisiología de la marcha, ¿cuáles son las cuatro estaciones o fases en las que se descompone el paso?",
        options: [
          "a) Carga, arranque, oscilación y apoyo bipodálico.",
          "b) Supinación, pronación, salto y carrera.",
          "c) Flexión, extensión, rotación y reposo.",
          "d) Elevación, caída, deslizamiento y frenado."
        ],
        answer: 0
      },
      {
        num: 45,
        text: "En la dirección normal del paso, ¿cuánto se separa el talón del eje de la marcha y qué ángulo forma el eje del pie con dicho eje?",
        options: [
          "a) Se separa 15 cm y forma un ángulo de 45°.",
          "b) Se separa unos 5 o 6 cm y forma un ángulo de aproximadamente 15° (en marcha en extraversión supera los 45°).",
          "c) No se separa del eje (0 cm) y forma un ángulo de 90°.",
          "d) Se separa 10 cm hacia adentro formando un ángulo invertido."
        ],
        answer: 1
      },
      {
        num: 46,
        text: "¿Cómo se define el Triángulo de Sustentación en estática?",
        options: [
          "a) Por la unión de la tibia, el peroné y el astrágalo.",
          "b) Por los ejes de ambos pies y una línea imaginaria que une los extremos distales de los dedos gordos.",
          "c) Por el hueco plantar interno de ambos pies.",
          "d) Por las cabezas de los cinco metatarsianos de un solo pie."
        ],
        answer: 1
      },
      {
        num: 47,
        text: "¿Qué diferencia hay entre plantillas correctoras y plantillas compensadoras o de descanso?",
        options: [
          "a) Las correctoras se usan en adultos mayores y las compensadoras solo en bebés.",
          "b) Las correctoras buscan restablecer las relaciones osteoarticulares normales (en deformaciones reductibles); las compensadoras buscan lograr un mejor apoyo y reducir el dolor en posiciones viciosas.",
          "c) Las correctoras son blandas de goma espuma y las compensadoras son siempre metálicas.",
          "d) No hay diferencia funcional, solo cambia el nombre comercial."
        ],
        answer: 1
      },
      {
        num: 48,
        text: "En el Método de Freiberg (o Reacción de Hoffa) para tomar impresiones pedigráficas, ¿qué reacción química produce la huella amarronada?",
        options: [
          "a) Revelador fotográfico expuesto al sol y fijador.",
          "b) Pinceladas de tanino al 5% sobre el papel y una solución de percloruro de hierro, glicerina y alcohol fino aplicada en la planta del pie.",
          "c) Tinta china mezclada con agua oxigenada.",
          "d) Sulfato de cobre con crema nutritiva."
        ],
        answer: 1
      },
      {
        num: 49,
        text: "¿Cómo se realiza el Fotopodograma?",
        options: [
          "a) Se apoya el pie entintado sobre una goma y un rodillo.",
          "b) Se vela un papel fotográfico exponiéndolo al sol/luz, se pincela el pie con revelador, se apoya 30 a 40 segundos sobre la placa, se introduce en fijador y luego se lava con agua.",
          "c) Se saca una foto con flash debajo de un vidrio transparente.",
          "d) Se toma un molde en yeso de alto relieve."
        ],
        answer: 1
      },
      {
        num: 50,
        text: "¿Qué precaución debe tomar el pedicuro al tomar una impresión pedigráfica en personas obesas, mayores o mujeres embarazadas?",
        options: [
          "a) Hacerlas saltar sobre el pedígrafo con un solo pie.",
          "b) Ubicar el pie sobre el pedígrafo mientras el paciente está sentado y ayudarlo a incorporarse tomándolo firmemente de las muñecas con los dedos índice y pulgar.",
          "c) Tomar la impresión únicamente acostado en camilla.",
          "d) Dibujar manualmente los bordes con lapicera para corregir la mancha."
        ],
        answer: 1
      },
      {
        num: 51,
        text: "¿Por qué el pedicuro NUNCA debe efectuar correcciones manuales sobre la mancha pedigráfica?",
        options: [
          "a) Porque se arruina el rodillo entintador.",
          "b) Porque dificulta la interpretación del técnico ortopedista y provoca una mala confección de las plantillas.",
          "c) Porque el paciente puede sentir cosquillas y moverse.",
          "d) Porque la tinta es tóxica al contacto con la piel."
        ],
        answer: 1
      },
      {
        num: 52,
        text: "¿Cuál es la fórmula indicada en el manual para calcular el número de calzado a partir de la pedigrafía?",
        options: [
          "a) Medir desde el dedo más largo hasta el talón en centímetros y sumarle la mitad de esa medida (ej: 25 cm + 12,5 cm = 37,5 → N° 38).",
          "b) Multiplicar el largo del pie por 2 y restarle 10.",
          "c) Medir el ancho del antepié y sumarle 20.",
          "d) Medir desde el maléolo interno hasta el dedo gordo y sumarle 5."
        ],
        answer: 0
      },
      {
        num: 53,
        text: "¿Cómo debe prepararse el pie del paciente durante una semana ANTES de comenzar a usar plantillas anatómicas (tratamiento del Dr. Quaglia)?",
        options: [
          "a) Usando calzado dos números más grande sin medias.",
          "b) Pediluvio tibio-caliente con 2 cucharadas de sales aromáticas, masajes ascendentes con Crema Instanal, polvo desodorante en pies si transpiran y Calz'odor en calzado/plantillas.",
          "c) Aplicando Querabland todas las noches en toda la planta.",
          "d) Haciendo caminatas descalzo sobre pedregullo."
        ],
        answer: 1
      },
      {
        num: 54,
        text: "¿A partir de qué edad se utilizan por lo general elementos semirrígidos en las plantillas y cada cuánto tiempo deben controlarse?",
        options: [
          "a) Desde los 2 años; se controlan cada 2 años.",
          "b) A partir de los 15 años de edad (en niños de 2,5 a 4 años se usa base rígida); las plantillas deben controlarse cada 90 días (3 meses).",
          "c) A partir de los 50 años; se controlan una sola vez.",
          "d) Desde el nacimiento; se cambian cada semana."
        ],
        answer: 1
      },
      {
        num: 55,
        text: "Si al confeccionar una plantilla no se toma el patrón completo del calzado, ¿qué márgenes se dejan en el cierre periférico respecto a la pedigrafía?",
        options: [
          "a) 5 cm adelante de los dedos y 3 cm detrás del talón.",
          "b) Más o menos 2 cm por delante de la marcación de los dedos (puntera) y aproximadamente 0,5 cm por detrás del talón.",
          "c) Exactamente al ras sin ningún margen.",
          "d) 1 cm en los laterales y 4 cm en el talón."
        ],
        answer: 1
      },
      {
        num: 56,
        text: "En las impresiones pedigráficas patológicas, ¿cómo se observa la huella de un Pie Cavo de 3° y 4° grado?",
        options: [
          "a) El istmo (zona media) se ensancha ocupando todo el ancho del pie.",
          "b) Desaparece por completo la unión entre el antepié y el talón (la huella queda dividida en dos partes separadas, apoyando solo antepié y talón).",
          "c) El talón desaparece y solo marcan los dedos.",
          "d) La huella es idéntica a la del pie plano de 2° grado."
        ],
        answer: 1
      },
      {
        num: 57,
        text: "Según el Código de Anomalías de la ficha pedigráfica, ¿qué símbolo representa al Hallux Valgus o Juanete?",
        options: [
          "a) Un círculo (O).",
          "b) Un ángulo o flecha abierta hacia el lateral (como una 'V' acostada / < o >).",
          "c) Un cuadrado (□).",
          "d) Una cruz o numeral (#)."
        ],
        answer: 1
      },
      {
        num: 58,
        text: "En el Código de Anomalías del manual, ¿qué patología se registra con un cuadrado (□)?",
        options: [
          "a) Verruga.",
          "b) Callosidad o hiperqueratosis.",
          "c) Onicomicosis.",
          "d) Dedo en martillo."
        ],
        answer: 1
      },
      {
        num: 59,
        text: "En el Código de Anomalías, ¿cómo se diferencian el símbolo de Callo o Heloma y el de Verruga?",
        options: [
          "a) Callo o heloma se representa con un círculo vacío (O) y Verruga con un círculo con punto/relleno o asterisco (⊙ / *).",
          "b) Ambos se escriben con letras mayúsculas.",
          "c) Callo es un triángulo y Verruga es una línea recta.",
          "d) Callo es una 'X' y Verruga es un cuadrado."
        ],
        answer: 0
      },
      {
        num: 60,
        text: "En el Código de Anomalías, ¿qué símbolo identifica a la Onicomicosis?",
        options: [
          "a) Una línea vertical simple ( | ).",
          "b) Una doble cruz o grilla (#).",
          "c) Una letra 'U'.",
          "d) Un triángulo invertido."
        ],
        answer: 1
      }
    ]
  },
  {
    shortTitle: "Bloque 4: Anatomía y Piel",
    title: "Bloque 4: Anatomía, Histología de la Piel, Osteología, Artrología y Miología",
    questions: [
      {
        num: 61,
        text: "¿Cuáles son los cinco estratos de la epidermis ordenados desde la profundidad hacia la superficie?",
        options: [
          "a) Córneo, lúcido, granuloso, espinoso y basal.",
          "b) Basal (o germinativo), malpighiano (o espinoso), granuloso, lúcido y córneo.",
          "c) Hipodermis, dermis papilar, dermis reticular, basal y córneo.",
          "d) Gaseoso, líquido, lipídico, córneo y basal."
        ],
        answer: 1
      },
      {
        num: 62,
        text: "¿En qué estrato epidérmico encontramos los gránulos de queratohialina (pre-queratina) y dónde se observa el estrato lúcido?",
        options: [
          "a) Queratohialina en el estrato granuloso; estrato lúcido formado por 2 hileras de células aplanadas sin núcleo visible especialmente en palmas y plantas.",
          "b) Queratohialina en el estrato basal; estrato lúcido únicamente en las mucosas.",
          "c) Queratohialina en la hipodermis; estrato lúcido en el cuero cabelludo.",
          "d) Ambos se encuentran exclusivamente en las uñas."
        ],
        answer: 0
      },
      {
        num: 63,
        text: "¿Qué células de la dermis elaboran histamina (reacciones alérgicas) y heparina (anticoagulante)?",
        options: [
          "a) Fibroblastos.",
          "b) Mastocitos.",
          "c) Histiocitos.",
          "d) Melanocitos."
        ],
        answer: 1
      },
      {
        num: 64,
        text: "¿Cómo se nutre la epidermis si es un tejido avascular (carece de vasos sanguíneos)?",
        options: [
          "a) A través de las glándulas sudoríparas ecrinas.",
          "b) Por ósmosis desde la dermis, circulando los fluidos a través de los espacios intercelulares del estrato espinoso.",
          "c) Por absorción directa del oxígeno ambiental.",
          "d) Mediante los conductos sebáceos."
        ],
        answer: 1
      },
      {
        num: 65,
        text: "¿Por qué vía penetran principalmente las sustancias aplicadas sobre la piel (permeabilidad selectiva)?",
        options: [
          "a) Por los conductos sudoríparos ecrinos.",
          "b) Por vía transanexial, a través del folículo pilosebáceo (infundíbulo folicular → conducto sebáceo → glándula → dermis), siendo mayor la penetrabilidad en piel grasosa que en seca.",
          "c) Directamente atravesando los melanocitos.",
          "d) Únicamente por las uñas."
        ],
        answer: 1
      },
      {
        num: 66,
        text: "¿Cuál es la diferencia en el modo de secreción entre las glándulas sudoríparas ecrinas, las apocrinas y las glándulas sebáceas?",
        options: [
          "a) Ecrinas: sin destrucción celular; Apocrinas: con destrucción total o parcial de la célula; Sebáceas: holocrinas (se destruyen las células eliminándose junto con el sebo).",
          "b) Todas son holocrinas.",
          "c) Ecrinas: holocrinas; Sebáceas: sin destrucción celular.",
          "d) Apocrinas: solo en palmas y plantas; Sebáceas: abundantes en plantas de los pies."
        ],
        answer: 0
      },
      {
        num: 67,
        text: "¿Cuál es el pH promedio de la superficie cutánea normal y qué ocurre en las zonas intertriginosas (como entre los dedos de los pies)?",
        options: [
          "a) pH neutro de 7,0; entre los dedos baja a 2,0.",
          "b) pH francamente ácido de 5,5 (capacidad autoesterilizadora); en zonas intertriginosas donde no hay buena evaporación el pH se muestra mayor (más alcalino), favoreciendo hongos y bacterias.",
          "c) pH alcalino de 8,0 en todo el cuerpo.",
          "d) pH de 5,5 únicamente en el rostro y 9,0 en los pies."
        ],
        answer: 1
      },
      {
        num: 68,
        text: "¿Qué es la melanogénesis y cuál es la diferencia entre personas de piel oscura y piel clara respecto a los melanocitos?",
        options: [
          "a) Las personas de piel oscura tienen diez veces más melanocitos que las rubias.",
          "b) No tienen mayor número de melanocitos, sino que sus melanocitos son más activos en la producción de melanina (la cual tiene función fotoprotectora).",
          "c) Los melanocitos se ubican en el estrato córneo y se multiplican con el frío.",
          "d) La melanina es producida por los fibroblastos de la hipodermis."
        ],
        answer: 1
      },
      {
        num: 69,
        text: "¿Qué es la osteína y en qué proporción compone el tejido óseo junto con las sales calcáreas?",
        options: [
          "a) Es un lípido que representa el 80% del hueso.",
          "b) Es un prótido que constituye el 33% del tejido óseo, mientras que el 67% restante corresponde a sales calcáreas (fosfatos, carbonatos, etc.).",
          "c) Es una vitamina exclusiva de la médula amarilla.",
          "d) Es la membrana externa que recubre las articulaciones."
        ],
        answer: 1
      },
      {
        num: 70,
        text: "¿Qué función cumple el periostio y dónde NO está presente?",
        options: [
          "a) Produce glóbulos rojos y está solo en el centro de los huesos cortos.",
          "b) Es una membrana de tejido conectivo denso que recubre el hueso por fuera (nutrición, osificación y reparación de fracturas), estando ausente en las superficies articulares.",
          "c) Es el cartílago que forma el pabellón de la oreja.",
          "d) Une los músculos entre sí."
        ],
        answer: 1
      },
      {
        num: 71,
        text: "¿Qué huesos forman la segunda fila del tarso?",
        options: [
          "a) Calcáneo y astrágalo.",
          "b) Cuboides, escafoides (navicular) y las tres cuñas (1ª, 2ª y 3ª cuneiformes).",
          "c) Los cinco metatarsianos.",
          "d) Tibia, peroné y rótula."
        ],
        answer: 1
      },
      {
        num: 72,
        text: "¿Qué hueso del tarso recibe directamente el peso del cuerpo desde la tibia y lo transmite hacia el calcáneo?",
        options: [
          "a) El escafoides.",
          "b) El astrágalo.",
          "c) El cuboides.",
          "d) La primera cuña."
        ],
        answer: 1
      },
      {
        num: 73,
        text: "¿Dónde se encuentran ubicados los huesos sesamoideos del pie?",
        options: [
          "a) En el talón, detrás del tendón de Aquiles.",
          "b) Debajo de la cabeza del primer metatarsiano (son dos pequeños huesitos).",
          "c) Entre la tibia y el peroné.",
          "d) En la falange distal del quinto dedo."
        ],
        answer: 1
      },
      {
        num: 74,
        text: "¿Cómo se clasifican las articulaciones según su grado de movilidad y a qué grupo pertenecen todas las del miembro inferior?",
        options: [
          "a) Sinartrosis (inmóviles), Anfiartrosis (semimóviles) y Diartrosis (móviles); las del miembro inferior son todas diartrosis.",
          "b) Solo existen sinartrosis en el pie.",
          "c) Las del pie son todas anfiartrosis inmóviles.",
          "d) Enartrosis, sinartrosis y periostio."
        ],
        answer: 0
      },
      {
        num: 75,
        text: "Dentro de la clasificación de las Diartrosis, ¿qué género articular corresponde a la astrágalo-escafoidea, a las metatarsofalángicas y a la calcáneo-cuboidea?",
        options: [
          "a) Todas son artrodias de deslizamiento.",
          "b) Astrágalo-escafoidea: Enartrosis (todos los movimientos); Metatarsofalángicas: Condílea/Condilartrosis; Calcáneo-cuboidea: Encaje recíproco o silla de montar.",
          "c) Astrágalo-escafoidea: Troclear; Metatarsofalángicas: Trocoide.",
          "d) Ninguna tiene movilidad."
        ],
        answer: 1
      },
      {
        num: 76,
        text: "¿Qué diferencia hay entre supinación y pronación del pie?",
        options: [
          "a) Supinación: el pie rota apoyando su borde externo (las dos plantas se miran); Pronación: el pie rota apoyando su borde interno (las plantas miran hacia afuera).",
          "b) Supinación: llevar los dedos hacia arriba; Pronación: llevar los dedos hacia abajo.",
          "c) Son sinónimos de flexión dorsal.",
          "d) Supinación: apoyo del borde interno; Pronación: apoyo del borde externo."
        ],
        answer: 0
      },
      {
        num: 77,
        text: "¿Cuáles son las tres proteínas contráctiles presentes en las miofibrillas del tejido muscular?",
        options: [
          "a) Queratina, melanina y colágeno.",
          "b) Actina, miosina y tropomiosina.",
          "c) Elastina, reticulina y osteína.",
          "d) Albúmina, globulina y fibrina."
        ],
        answer: 1
      },
      {
        num: 78,
        text: "¿Qué es el tono muscular y qué sustancia de desecho produce fatiga muscular cuando se acumula por trabajo excesivo?",
        options: [
          "a) Es la parálisis total del músculo; produce urea.",
          "b) Es el estado de semicontracción permanente en que se encuentra el músculo cuando está relajado; la acumulación de ácido láctico origina fatiga muscular con sensación de pesadez y dolor.",
          "c) Es el crecimiento exagerado del tendón; produce ácido úrico.",
          "d) Es la elasticidad de la piel; produce colesterol."
        ],
        answer: 1
      },
      {
        num: 79,
        text: "¿Qué músculos conforman la capa superficial de la región posterior de la pierna?",
        options: [
          "a) Tibial anterior, extensor común de los dedos y peroneo anterior.",
          "b) Los dos gemelos, el sóleo y el plantar delgado.",
          "c) Peroneo lateral corto y peroneo lateral largo.",
          "d) Pedio y lumbricales."
        ],
        answer: 1
      },
      {
        num: 80,
        text: "¿Cuál es el único músculo ubicado en la región dorsal del pie?",
        options: [
          "a) El músculo pedio.",
          "b) El abductor del dedo gordo.",
          "c) El flexor corto plantar.",
          "d) El tibial posterior."
        ],
        answer: 0
      }
    ]
  },
  {
    shortTitle: "Bloque 5: Bioseguridad y Clínica",
    title: "Bloque 5: Ética, Instrumental, Afilado, Bioseguridad y Contraindicaciones Clínicas",
    questions: [
      {
        num: 81,
        text: "Según las normas éticas del Dr. Carlos Alberto Quaglia, ¿qué postura debe mantener el pedicuro respecto a los animales domésticos y al secreto profesional?",
        options: [
          "a) Puede tener mascotas en el gabinete si son tranquilas y comentar casos sin dar el apellido.",
          "b) Evitar acariciar animales domésticos delante del paciente y no tenerlos en el gabinete; todo lo que ocurra dentro del gabinete es secreto profesional ('escuchar todas las confesiones y no confesarse').",
          "c) Solo se permiten animales en sala de espera.",
          "d) El secreto profesional aplica únicamente si el paciente firma un contrato."
        ],
        answer: 1
      },
      {
        num: 82,
        text: "¿Cómo se prepara la piedra de afilar de dos caras abrasivas antes de utilizarla por primera vez?",
        options: [
          "a) Se sumerge en agua hirviendo durante 1 hora.",
          "b) Se prepara con anterioridad durante aproximadamente 36 horas aplicando Crema Nutritiva sobre la cara más fina, y al iniciar el trabajo se colocan unas gotas de aceite de máquina.",
          "c) Se lija con disco de esmeril grueso y se limpia con lavandina.",
          "d) No necesita ninguna preparación previa."
        ],
        answer: 1
      },
      {
        num: 83,
        text: "¿Cuál es la diferencia técnica al afilar un escalpelo frente a un palo de golf (o vientre de pez) sobre la piedra?",
        options: [
          "a) Ambos se afilan exactamente igual en línea recta hacia abajo.",
          "b) Escalpelo: piedra en posición vertical, deslizándolo en forma ascendente con pequeños movimientos circulares; Palo de golf: piedra en forma horizontal, deslizándolo en línea oblicua con movimientos circulares de un ángulo al otro y regresando en posición inversa.",
          "c) El palo de golf nunca se afila con piedra, solo con torno.",
          "d) El escalpelo se afila únicamente en el cuero del asentador."
        ],
        answer: 1
      },
      {
        num: 84,
        text: "¿Cómo se concluye todo trabajo de afilado de instrumental?",
        options: [
          "a) Sumergiendo el filo en ácido salicílico.",
          "b) Con el asentado: deslizando el instrumental en sentido contrario al movimiento realizado en la piedra, primero sobre la madera del asentador (con pasta de afilar) y luego sobre la superficie de cuero.",
          "c) Golpeando suavemente el filo contra la caja metálica.",
          "d) Pasándolo por el fresón de piedra blanca."
        ],
        answer: 1
      },
      {
        num: 85,
        text: "¿Cómo debe acondicionarse el interior de la caja metálica de instrumental (20x12x4 cm) y por qué?",
        options: [
          "a) Debe quedar completamente vacía y desnuda para que entre más instrumental.",
          "b) Forrar su interior con goma espuma de 3 mm de espesor recubierta en gasa de algodón o descartable, realizando separadores para que los instrumentos no se toquen entre sí y no se mellen ni pierdan filo.",
          "c) Rellenarla con algodón suelto embebido en alcohol.",
          "d) Guardarlos envueltos en papel de diario."
        ],
        answer: 1
      },
      {
        num: 86,
        text: "¿Cuál es el procedimiento obligatorio de bioseguridad con el instrumental en caso de producirse una herida durante la atención?",
        options: [
          "a) Pasarlo únicamente por el vaso Cruz Roja y seguir atendiendo al siguiente paciente.",
          "b) Lavar bien los instrumentos y luego esterilizarlos en el esterilizador.",
          "c) Limpiarlos con una toalla húmeda y guardarlos.",
          "d) Tirar todo el instrumental de acero inoxidable a la basura."
        ],
        answer: 1
      },
      {
        num: 87,
        text: "¿Para qué zonas específicas se utilizan el escalpelo, el palo de golf grande, el palo de golf chico (interdigital) y la cureta?",
        options: [
          "a) Escalpelo: helomas dorsales; Palo de golf grande: hiperqueratosis plantares; Palo de golf chico: helomas interdigitales (ojo de gallo); Cureta: higiene de las uñas.",
          "b) Escalpelo: higiene de uñas; Palo de golf grande: cortar uñas encarnadas; Cureta: exfoliar talones.",
          "c) Todos cumplen exactamente la misma función en cualquier parte del pie.",
          "d) Escalpelo: perforar uñas; Cureta: rebajar onicogrifosis."
        ],
        answer: 0
      },
      {
        num: 88,
        text: "¿Cómo se clasifican las tres medidas básicas de gubias y cuál es la función de cada una?",
        options: [
          "a) Ancha: para explorar; Mediana: para enuclear; Fina: para cortar uñas.",
          "b) Ancha: para extracción de espícula de uña encarnada; Mediana: para exploración (no debe afilarse); Fina: para enuclear helomas.",
          "c) Todas deben afilarse al máximo cada día y sirven solo para limpiar debajo de las uñas.",
          "d) Ancha: para talones; Mediana: para empeine; Fina: para dedos."
        ],
        answer: 1
      },
      {
        num: 89,
        text: "¿Por qué se aconseja obligatoriamente al profesional el uso de barbijo cuando utiliza el torno a 12.000 r.p.m.?",
        options: [
          "a) Para evitar el mal olor de los productos químicos.",
          "b) Debido al polvillo que, acompañado por bacterias y hongos, puede dañar las mucosas respiratorias y producir perjuicios a la salud del profesional.",
          "c) Porque lo exige únicamente la estética del uniforme.",
          "d) Para no respirar sobre las uñas recién esmaltadas."
        ],
        answer: 1
      },
      {
        num: 90,
        text: "En la Ficha Pedigráfica del paciente, ¿qué patologías o condiciones requieren una firma de conformidad específica del paciente antes de la atención?",
        options: [
          "a) Pie plano, pie cavo y juanetes.",
          "b) Hipotiroidismo, alteraciones cardíacas, hipertiroidismo, hemofilia y psoriasis (además de registrar marcapasos, hepatitis y diabetes con nivel de glucemia).",
          "c) Únicamente alergias alimentarias.",
          "d) Ninguna patología requiere firma en la ficha."
        ],
        answer: 1
      },
      {
        num: 91,
        text: "Ante un paciente que presenta queratosis totales en palmas o plantas, ¿cuál debe ser la conducta del pedicuro?",
        options: [
          "a) Exfoliar profundamente ambas plantas en una sola sesión.",
          "b) No intervenir y derivar al paciente al médico dermatólogo, ya que obedecen a trastornos orgánicos que exceden la competencia del pedicuro.",
          "c) Aplicar Querabland durante 30 minutos y usar disco de esmeril grueso.",
          "d) Indicar pediluvios con sales calientes todos los días."
        ],
        answer: 1
      },
      {
        num: 92,
        text: "¿Qué ocurre en el Granuloma (complicación de la onicocriptosis) y qué debe hacerse antes de intentar retirar la espícula?",
        options: [
          "a) Es una verruga viral; se cauteriza con ácido.",
          "b) La espícula penetra formando un foco séptico y un tejido de granulación (mamelón sangrante) que cubre parte de la uña; es necesario desinflamar previamente la zona (pediluvios con Loción Emoliente y Crema Atlética) antes de retirar la espícula, y si persiste la infección sin mejoría, derivar al médico dermatólogo.",
          "c) Se arranca el mamelón directamente con alicate curvo sin desinflamar.",
          "d) Se cubre con cemento quirúrgico durante 15 días sin tocar la uña."
        ],
        answer: 1
      },
      {
        num: 93,
        text: "¿Qué diferencia hay entre almohadillado y parche en pedicuría?",
        options: [
          "a) Son exactamente lo mismo.",
          "b) El almohadillado protege la piel ante el roce o presión modificando segmentos anatómicos (descarga); el parche actúa cubriendo la piel con fines protectores (ej. piel sintética o moleskin tras exfoliar una zona sensible).",
          "c) El almohadillado se usa solo en manos y el parche solo en talones.",
          "d) El parche está hecho de acero y el almohadillado de algodón."
        ],
        answer: 1
      },
      {
        num: 94,
        text: "¿Para qué se utiliza la Venda Metatarsal con Oliva y cómo se calcula su talle correcto?",
        options: [
          "a) Para corregir el pie equino; se mide el largo del pie.",
          "b) Para aliviar metatarsalgias (caída del arco transverso); se toma con un centímetro la medida de ancho por detrás de los metatarsianos y se resta 1 cm (ej: ancho 15-16 cm → N° 14).",
          "c) Para inmovilizar el tobillo tras un esguince; se mide la pantorrilla.",
          "d) Para separar el dedo gordo durante la noche."
        ],
        answer: 1
      },
      {
        num: 95,
        text: "¿Qué diferencia clínica existe entre un heloma (callo) y una queratosis?",
        options: [
          "a) La queratosis duele mucho y tiene núcleo profundo; el heloma nunca duele.",
          "b) La queratosis es un engrosamiento superficial de la capa córnea, difuso, amarillo sucio y no produce dolor por no estar adherido a tejidos subyacentes; el heloma es circunscrito, tiene núcleo cónico que penetra hacia abajo comprimiendo terminaciones nerviosas y provoca intenso dolor.",
          "c) Ambos son causados por el virus del papiloma humano.",
          "d) La queratosis solo aparece en los dedos y el heloma solo en los talones."
        ],
        answer: 1
      },
      {
        num: 96,
        text: "¿Cuál es la diferencia entre Pie Equino y Pie Talo?",
        options: [
          "a) En el pie equino el pie está en flexión plantar permanente apoyando casi solo el antepié (acortamiento del Tendón de Aquiles); en el pie talo el pie está en flexión dorsal permanente apoyando por el talón (estiramiento del Tendón de Aquiles).",
          "b) En el pie equino se apoya solo el talón y en el pie talo solo el borde externo.",
          "c) Ambos son sinónimos de pie plano de 4° grado.",
          "d) El pie equino solo afecta a bebés y el pie talo solo a deportistas."
        ],
        answer: 0
      },
      {
        num: 97,
        text: "¿A qué se denomina Ectrodactilia y qué aspecto adquiere el pie cuando es congénita?",
        options: [
          "a) Presencia de un 6° dedo en el borde externo.",
          "b) Ausencia de uno o varios dedos; cuando es congénita suelen faltar los tres dedos medios y el pie adquiere forma de 'pinza de cangrejo'.",
          "c) Unión de dos dedos por una membrana de piel.",
          "d) Desviación del quinto dedo por encima del cuarto."
        ],
        answer: 1
      },
      {
        num: 98,
        text: "¿Qué es la Metatarsalgia y cuál es su causa más frecuente?",
        options: [
          "a) Dolor en el talón por un espolón óseo.",
          "b) Dolor en el metatarso, causado mayormente por la caída del arco transverso metatarsal que comprime los filetes nerviosos entre las cabezas metatarsianas (o por calzado muy estrecho).",
          "c) Inflamación de la matriz de la uña del dedo gordo.",
          "d) Calambre en los músculos gemelos durante la noche."
        ],
        answer: 1
      },
      {
        num: 99,
        text: "¿Por qué el uso habitual de calzado de suela demasiado rígida y estrecha resulta perjudicial para la salud general del organismo?",
        options: [
          "a) Porque hace crecer las uñas hacia adentro en 24 horas.",
          "b) Porque comprime el pie en una posición antinatural y aplasta la 'suela de Lejars' (corazón plantar), anulando el bombeo venoso hacia la pierna y favoreciendo patologías circulatorias, traumatológicas y dermatológicas.",
          "c) Porque impide la sudoración normal de las glándulas sebáceas plantares.",
          "d) Porque debilita los huesos del cráneo."
        ],
        answer: 1
      },
      {
        num: 100,
        text: "Según la definición de la OMS citada en el manual, ¿cómo se define la salud y cuál es el rol del pedicuro como agente de salud?",
        options: [
          "a) La salud es únicamente la ausencia de dolor en los pies; el pedicuro solo cumple una función estética.",
          "b) La salud es el estado de completo bienestar físico, mental y social (y no solo la ausencia de enfermedad); el pedicuro cumple una función educativa, preventiva y de detección temprana de complicaciones (como diabetes, várices o arteriosclerosis) para derivar oportunamente al equipo médico.",
          "c) La salud depende exclusivamente de la medicación; el pedicuro reemplaza al médico clínico en el cuidado del pie.",
          "d) La salud es la capacidad de caminar descalzo sin lesiones."
        ],
        answer: 1
      }
    ]
  }
  // 👇 ACÁ VAMOS A IR AGREGANDO LOS BLOQUES 2, 3, 4 Y 5 UNO POR UNO
];