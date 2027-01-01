# -*- coding: utf-8 -*-
"""Hilo 1: el pan. Sale de las semanas ya revisadas. Lo único que no está en
ellas es la revolución verde (último paso), que se apoya en estas fuentes:
- Discurso de entrega del Nobel de la Paz a Norman Borlaug (1970):
  https://www.nobelprize.org/prizes/peace/1970/ceremony-speech/
  (y su biografía en el mismo sitio, para 1944 y la Fundación Rockefeller)
- Prabhu Pingali, «Green Revolution: Impacts, limits, and the path ahead»,
  PNAS (2012): https://pmc.ncbi.nlm.nih.gov/articles/PMC3411969/
- CIMMYT, historia de los trigos de tallo corto (Pitic 62 y Penjamo 62):
  https://www.cimmyt.org/?p=34553
  (los trigos de tallo corto salieron en 1962, después del autoabastecimiento de 1956)
"""

HILO = {
    "id": "pan",
    "titulo": "El pan",
    "bajada": "Qué comió la gente, quién lo sembró y quién decidió a quién le tocaba.",
    "intro": "En el museo de Nápoles hay un pan de hace casi dos mil años. Está negro, hecho carbón. Alguien lo marcó en ocho porciones antes de hornearlo y le puso un sello con un nombre: Céler, esclavo de Quinto Granio Vero. Salió de Herculano, que el Vesubio enterró en el año 79.\nPara que ese pan existiera, alguien tuvo que sembrar, cosechar, moler y amasar, y alguien se quedó con una parte en cada paso. Este hilo sigue esa cadena desde los primeros sembrados hasta las semillas de laboratorio. A veces será trigo, y otras veces arroz, maíz o papa. En cada parada conviene hacer las mismas preguntas: quién lo trabajó, quién lo guardó y quién se quedó sin comer.",
    "pasos": [
        {
            "h": "Un pasto que ya no suelta el grano",
            "r": "Hace unos 14.400 años, en el nordeste de Jordania, alguien quemó la comida en un fogón. Era una especie de pan chato, hecho con trigo silvestre y tubérculos. Nadie sembraba todavía: el pan es más viejo que los campos.\nEl trigo silvestre deja caer sus semillas solo. Algunas plantas nacen con una falla y las retienen, y esas eran las que llegaban a la casa de quien cortaba con hoz. Al volver a sembrarlas durante cientos de años, la gente terminó con un trigo que no puede vivir sin ella. Con el arroz, en China, pasó algo parecido, y en México un pasto de granos durísimos se fue haciendo maíz.\nSembrar permitió que hubiera más gente. También la ató a pocas plantas y a la próxima cosecha. Y el cereal tiene una ventaja que va a pesar en todo lo que sigue: se puede guardar.",
            "semanas": [5],
        },
        {
            "h": "El que guarda el grano, manda",
            "r": "Lo que se guarda también se cuenta. Hace unos cinco mil años, en Uruk, en el actual Irak, una tablilla de barro anotó unos 135.000 litros de cebada a cargo de Kushim, que puede ser una persona o un cargo. Los templos y los palacios pagaban en raciones. Mil años después, a una tejedora de esa misma región le tocaban, por lo común, treinta litros de cebada por mes.\nEn Egipto, el faraón juntaba parte de las cosechas y la repartía entre soldados, templos y albañiles. Hacia 1157 a. C. la ración dejó de llegar a los artesanos que hacían las tumbas reales. Soltaron las herramientas, pasaron los puestos de guardia y se sentaron detrás de un templo. Es la huelga más antigua que conocemos por escrito.\nA los pocos días les pagaron el mes atrasado, pero la falta siguió. Semanas después el visir, el funcionario más alto después del rey, mandó decir que los depósitos estaban vacíos. Con el granero lleno, el faraón podía mover piedras enormes; vacío, hasta los que cavaban su tumba dejaban de trabajar.",
            "semanas": [6, 7],
        },
        {
            "h": "Roma come trigo de otros",
            "r": "Los egipcios siguieron llenando graneros, pero ya no para un faraón. Con el Imperio romano, una parte de su trigo se iba como impuesto a una ciudad del otro lado del mar. Roma rondaba el millón de habitantes y los campos de alrededor no alcanzaban. Llevar grano en carreta era carísimo; en barco, barato.\nEl Estado lo repartía gratis a unos 200.000 ciudadanos varones. Ese servicio se llamaba annona. Otra parte la traían comerciantes por su cuenta, y cuánto pesaba cada una se discute hace tiempo.\nEl pan de las ciudades también tenía su trastienda. En Pompeya apareció una panadería con rejas en las ventanas y una sola salida, a la casa del dueño. El director de la excavación cree que ahí encerraban a personas esclavizadas. Ellas echaban el trigo y unos burros con los ojos tapados hacían girar la piedra.",
            "semanas": [19],
        },
        {
            "h": "Arroz, semilla y préstamo",
            "r": "China tenía un problema parecido al de Roma: una capital enorme que comía de lejos. Kaifeng, con cerca de un millón de habitantes, recibía por canal el arroz del sur. Ahí el Estado, además de mover el grano, se metió en cómo se sembraba.\nEn 1012, con una sequía dura, el emperador hizo repartir una semilla traída de Champa, en el actual Vietnam. Maduraba rápido y aguantaba mejor la falta de agua. Ayudó, aunque hay historiadores que creen que se le atribuye demasiado.\nQuedaba el peor momento del año: la primavera, cuando se acababa el grano viejo y el nuevo recién asomaba. El campesino caía entonces en manos del prestamista. En 1069 el ministro Wang Anshi propuso que prestara el Estado, al veinte por ciento. Sus rivales contestaron que eso era endeudar al pobre, y que servían más los graneros públicos, que compran barato y venden cuando falta.",
            "semanas": [32],
        },
        {
            "h": "Depósitos en la montaña, sequía en el lago",
            "r": "Del otro lado del océano, sin trigo ni contacto con China, otros Estados llegaron también al granero. En los Andes la gente ya sabía hacer chuño: papa helada de noche, pisada y secada al sol, que dura años. Los incas la guardaron a escala de imperio, junto con maíz y carne seca, en depósitos en fila. Cerca de la ciudad de Salta hay más de 1.700. Los llenaba el trabajo que cada comunidad le debía al Estado. Servían para el ejército y para los regalos del Inca; cuánto le llegaba a la gente en un mal año se discute.\nEn Tenochtitlan, la ciudad mexica, se vio el límite. Hacia 1454, tras una larga sequía, el rey abrió los graneros del tributo. Según el cronista Diego Durán, cada día entraban canoas cargadas de tamales. La reserva duró un año. Después el rey dio una última comida y dejó ir a la gente.\nHubo padres que entregaron un hijo por un cestito de maíz.",
            "semanas": [42, 41],
        },
        {
            "h": "Las semillas cruzan el mar",
            "r": "Hasta acá, las plantas de América y las del resto del mundo no se habían cruzado. Después de 1492 se mezclaron, en los mismos barcos que llevaron la conquista y las pestes. A América llegaron el trigo, las vacas y las ovejas, que en México se metían en los sembrados de maíz y los arruinaban.\nEn el otro sentido viajó lo que campesinos de México y de los Andes habían criado durante miles de años. Los portugueses llevaron la mandioca del Brasil al África: aguanta la sequía y se puede dejar bajo tierra hasta que haga falta. Allá se sembraron mandioca y maíz en los mismos siglos en que los barcos se llevaban a millones de personas esclavizadas. En el sur de China, hacia 1594, según el relato más repetido, un gobernador hizo plantar batatas después de una mala cosecha.\nLa papa tardó más. Dos economistas calcularon que explica cerca de un cuarto del aumento de población del Viejo Mundo entre 1700 y 1900.",
            "semanas": [49, 55],
        },
        {
            "h": "París: el precio de un pan",
            "r": "En las ciudades de Europa, sin embargo, mucha gente seguía pendiente de una sola cosa: cuánto costaba el pan. En agosto de 1788, con mala cosecha, uno de casi dos kilos valía 9 sueldos en París. En febrero de 1789 valía 14 y medio. El historiador George Rudé calculó que, en los peores meses, un obrero habría tenido que gastar en pan hasta 88 de cada 100 monedas que ganaba.\nEl 5 de octubre, las vendedoras del mercado entraron a la municipalidad a buscar pan y armas, y caminaron bajo la lluvia hasta Versalles. Exigieron harina. Al día siguiente volvieron con el rey, que ya no vivió más en su palacio.\nLos artesanos de la tumba del faraón habían pedido su ración. Las mujeres de París pidieron pan y se llevaron al rey a la ciudad. Más tarde, en los años del Terror, el gobierno fijó un precio máximo. La revolución tuvo muchas otras razones, pero ese día la marcha empezó por el pan.",
            "semanas": [66],
        },
        {
            "h": "Irlanda: la papa negra",
            "r": "La papa que había viajado desde los Andes terminó siendo casi la única comida de unos tres millones de irlandeses, los más pobres. Con un poco de leche era una dieta bastante sana. El peligro era no tener otra.\nEn 1845 llegó el tizón, una enfermedad que pudre la planta, y en 1846 se llevó casi toda la cosecha. Irlanda se gobernaba desde Londres, donde muchos políticos creían que, si el Estado no tocaba los precios, la comida llegaría sola. Hubo ollas populares que daban más de tres millones de raciones por día, y el gobierno las cerró en septiembre de 1847. Después, para comer, había que internarse en un asilo.\nMurió cerca de un millón de personas, y por lo menos otro millón emigró. En París había faltado pan que se pudiera pagar. Acá falló la planta, y a eso se le sumó lo que el gobierno hizo y dejó de hacer.",
            "semanas": [69],
        },
        {
            "h": "La India: el trigo sale, el hambre queda",
            "r": "Las mismas ideas viajaron a la India británica. En 1876 no llegó el monzón, el viento que trae la lluvia, al sur y al oeste. El grano se fue a las nubes y el que vivía de un jornal dejó de comer. El Estado daba comida a cambio de picar piedra, y en 1877 recortó la ración a 450 gramos de grano por día y una moneda chica. El doctor Cornish, jefe de sanidad de Madrás, protestó, y unos meses después la volvieron a subir. Mientras tanto, seguían saliendo barcos con trigo indio para Inglaterra.\nPara esa hambruna los cálculos van de 5,5 a 8,2 millones de muertos, y hay más altos. Hubo otras dos antes de 1900.\nRecién en la década de 1880 hubo reglas escritas para detectar la falta y actuar antes.",
            "semanas": [73],
        },
        {
            "h": "El trigo argentino, en tierra de otro",
            "r": "Ese mercado mundial del grano tenía otra punta en la pampa. Entre 1888 y 1910, lo sembrado con maíz, trigo y lino pasó de 1,6 a 11,8 millones de hectáreas. Era tierra que el Estado les había quitado a los pueblos indígenas, y buena parte ya tenía dueño cuando bajaron los inmigrantes. Por eso el chacarero solía alquilar.\nEn junio de 1912, unos dos mil agricultores se juntaron en Alcorta, Santa Fe. La cosecha había sido buena y seguían debiendo. Hicieron huelga y pidieron pagar menos y contratos más largos.\nDesde 1946 el Estado se puso en el medio: un organismo, el IAPI, compraba la cosecha, hasta 1949 a más o menos la mitad del precio mundial, la vendía afuera y con la diferencia daba crédito a la industria. El pan quedaba barato en la ciudad y el chacarero cobraba menos. Después vinieron precios más bajos y dos sequías. En el invierno de 1952, el país del trigo comió un pan oscuro, mezclado con mijo.",
            "semanas": [89, 114],
        },
        {
            "h": "El Estado se lleva la cosecha",
            "r": "Volvamos veinte años atrás, a la Unión Soviética de Stalin. También ahí el campo tenía que pagar las fábricas, pero no se parece a lo anterior: el Estado fijaba una cuota de grano y la sacaba por la fuerza, aunque la gente se quedara sin comer. En Ucrania, las brigadas buscaron casa por casa. A fines de 1932 se ordenó entregar hasta la semilla, y en enero de 1933 se frenó a los que escapaban. En Ucrania murieron cerca de 3,9 millones de personas, según el cálculo más usado; otros van de 2,6 a 5. En Kazajistán, donde el Estado les sacó los animales a los pastores, murió alrededor de un millón y medio.\nEn China, durante el Gran Salto Adelante de Mao, cada jefe anunciaba una cosecha mayor que la del vecino, y el Estado cobraba sobre esos números inventados. Entre 1959 y 1961 murieron decenas de millones: los cálculos más usados van de 15 a 45.\nEn los dos países se exportó grano en medio del hambre. Avisar era peligroso, y el que avisaba quedaba como enemigo o como flojo.",
            "semanas": [94, 103],
        },
        {
            "h": "Semillas nuevas, preguntas viejas",
            "r": "Quedaba otro camino: que cada hectárea diera más. Desde 1944, el estadounidense Norman Borlaug trabajó en México, en un programa del gobierno y la Fundación Rockefeller, para conseguir trigos que rindieran más. En 1956 el país ya no necesitaba traerlo de afuera. Después llegó un trigo de tallo corto, que aguantaba mucho fertilizante sin quebrarse. La India, que lo probó en los sesenta, tuvo en 1968 una cosecha récord. Con el arroz se hizo algo parecido en las Filipinas. Se lo llamó **revolución verde**.\nEn unos cincuenta años, los países en desarrollo triplicaron sus cereales con apenas un 30 % más de tierra. El África al sur del Sahara quedó en buena medida afuera. Hubo costos: agua y suelos gastados, químicos que se escurren y mujeres campesinas a las que casi no les llegó la técnica nueva.\nLa semilla tampoco lo era todo. En Xiaogang, una aldea china que había perdido a 67 de sus 175 vecinos en la hambruna, los campesinos se repartieron la tierra en secreto entre 1978 y 1979. La cosecha siguiente fue muy buena.",
            "semanas": [129, 124],
        },
    ],
    "tabla": {
        "head": ["Dónde y cuándo", "Qué se comía", "De quién dependía", "Qué pasó cuando faltó"],
        "rows": [
            ["Egipto, hacia 1157 a. C.", "cereal de la ración", "el faraón y los templos", "los artesanos dejaron el trabajo"],
            ["Tenochtitlan, hacia 1454", "maíz", "el rey, con el tributo", "se abrieron los graneros; duraron un año"],
            ["París, 1789", "pan de trigo", "el precio, que subió más de la mitad en seis meses", "las mujeres marcharon a Versalles"],
            ["Irlanda, 1846", "papa", "dueños de la tierra, mercado y gobierno de Londres", "cerca de un millón de muertos y otro tanto que emigró"],
            ["Ucrania, 1932-1933", "cereal", "el Estado soviético, por cuota", "se siguió cobrando y se cerró el paso a los que huían"],
            ["Argentina, 1952", "pan de trigo mezclado con mijo", "el Estado, a través del IAPI", "el gobierno cambió de rumbo y apoyó más al campo"],
            ["Lo que se repite", "uno o dos cultivos que sostienen casi todo", "el que guarda, cobra o compra suele pesar más que el que siembra", "casi siempre, los más pobres son los primeros en quedarse sin comer"],
        ],
    },
    "discusion": "La primera pelea es por el comienzo. Para V. Gordon Childe, sembrar fue una revolución que nos hizo crecer. Jared Diamond lo llamó el peor error de la historia, porque trajo enfermedad y desigualdad. James C. Scott cree que la trampa vino después, con Estados que vivían de cobrar cereal.\nLa segunda es por las hambrunas: cuánto pesa la falta de comida y cuánto lo que hacen los que mandan. En Irlanda, Mary E. Daly pone primero la pérdida de la papa; James S. Donnelly responde que después de 1847 había suficiente, y que aun así el gobierno había cerrado las ollas. En la India, Mike Davis culpa a la política imperial. Tirthankar Roy da más peso a un Estado pobre y mal informado, y al tren que después ayudó. Amartya Sen propone mirar quién tiene con qué comprar y quién tiene peso para reclamar.\nSobre China, Frank Dikötter cuenta al menos 45 millones de muertos, y Cormac Ó Gráda cree que los totales más altos están mal calculados. Los dos responsabilizan al Gran Salto. Sobre Ucrania se discute si hubo intención de genocidio; el hambre y la responsabilidad de Stalin están probadas.",
    "pensar": (
        "Pensá en lo que comiste hoy: ¿quién lo sembró, quién lo guardó o lo transportó, y quién decidió cuánto costaba?\n"
        "Cuando sube el precio de la comida, ¿qué le toca hacer al Estado, al que produce y al que vende? ¿Qué caso de este hilo te ayuda a pensarlo, y en qué se diferencia del tuyo?"
    ),
}
