import React, { useState, useEffect } from 'react';
import { 
  BookOpen, PlayCircle, PieChart, CheckCircle2, 
  XCircle, ArrowLeft, Droplets, Waves, Info 
} from 'lucide-react';

// --- BASE DE DATOS DE PREGUNTAS (Reducida para optimización) ---
const RAW_QUESTIONS: any[] = [
  // TEMA 1: Importancia del agua
  [1, "¿Por qué el agua es considerada fundamental para la vida?", ["Porque tiene buen sabor", "Porque en ella ocurren los procesos bioquímicos vitales", "Porque sirve para navegar", "Porque refleja la luz solar"], 1],
  [1, "¿Qué porcentaje de la superficie de la Tierra está cubierta por agua aproximadamente?", ["50%", "71%", "90%", "30%"], 1],
  [1, "El agua actúa como regulador térmico. ¿Qué significa esto?", ["Que siempre está fría", "Que ayuda a mantener la temperatura del planeta y los seres vivos", "Que congela los océanos", "Que evapora los mares rápidamente"], 1],
  [1, "Sin agua, las plantas no podrían realizar la...", ["Respiración celular", "Fotosíntesis", "Digestión", "Circulación sanguínea"], 1],
  [1, "¿Qué afirmación es correcta sobre el agua y el cuerpo humano?", ["Somos 10% agua", "El agua no es necesaria a diario", "Más de la mitad de nuestro cuerpo está compuesto por agua", "El agua solo está en la sangre"], 2],

  // TEMA 2: Distribución
  [2, "La mayor parte del agua del planeta se encuentra en...", ["Lagos y ríos", "La atmósfera", "Los glaciares", "Los océanos y mares"], 3],
  [2, "¿Cómo se le llama al conjunto de toda el agua presente en la Tierra?", ["Atmósfera", "Litósfera", "Hidrósfera", "Biósfera"], 2],
  [2, "¿En qué estado se encuentra la mayor reserva de agua dulce del planeta?", ["Líquido", "Sólido (Hielo/Glaciares)", "Gaseoso", "Plasma"], 1],
  [2, "Las aguas subterráneas pertenecen a las...", ["Aguas oceánicas", "Aguas continentales", "Aguas atmosféricas", "Aguas saladas"], 1],
  [2, "El vapor de agua en la atmósfera representa una cantidad...", ["Mayor que la de los océanos", "Igual a la de los glaciares", "Muy pequeña en comparación al total", "Inexistente"], 2],

  // TEMA 3: Dulce vs Salada
  [3, "¿Cuál es la principal diferencia entre el agua dulce y el agua salada?", ["El color", "La cantidad de sales minerales disueltas", "La temperatura", "La profundidad"], 1],
  [3, "¿Qué porcentaje del total de agua del planeta corresponde a agua salada?", ["Aproximadamente 97%", "50%", "3%", "75%"], 0],
  [3, "El agua dulce se llama así porque...", ["Contiene azúcar", "No tiene absolutamente nada de sal", "Tiene una muy baja concentración de sales disueltas", "Es agua purificada artificialmente"], 2],
  [3, "¿Se puede beber directamente el agua de mar para hidratarnos?", ["Sí, siempre", "Sí, si se hierve un poco", "No, su alta salinidad deshidrata el cuerpo humano", "Solo si está muy fría"], 2],
  [3, "¿Dónde hay mayor cantidad de agua dulce congelada?", ["En los ríos", "En los océanos", "En los glaciares", "En la atmósfera"], 2],

  // TEMA 4: Características de masas de agua
  [4, "Masa de agua en movimiento constante sobre la superficie terrestre, generalmente desemboca en el mar o en un lago:", ["Glaciar", "Río", "Lago", "Napa subterránea"], 1],
  [4, "Son grandes acumulaciones de hielo que se encuentran en los polos y altas montañas:", ["Lagos", "Océanos", "Glaciares", "Mares"], 2],
  [4, "Cuerpo de agua dulce (generalmente) rodeado de tierra por todas partes:", ["Océano", "Golfo", "Lago", "Río"], 2],
  [4, "El agua subterránea se forma principalmente por...", ["Agua de mar que entra al continente", "Filtración del agua de lluvia a través de rocas permeables", "Erupciones volcánicas", "Derretimiento de océanos"], 1],
  [4, "¿Qué característica principal define a un océano?", ["Es agua dulce estancada", "Es una inmensa masa de agua salada que separa continentes", "Es agua sólida en movimiento", "Es agua subterránea"], 1],

  // TEMA 5: Reservas hídricas en Chile
  [5, "¿Dónde se concentran las mayores reservas de agua dulce (glaciares) en Chile?", ["En el norte grande", "En la zona central", "En la zona sur y austral (Campos de Hielo)", "En Rapa Nui"], 2],
  [5, "La reserva hídrica de Chile en la zona norte es...", ["Muy abundante", "Principalmente oceánica", "Escasa, predominando algunas aguas subterráneas y ríos de bajo caudal", "Inexistente"], 2],
  [5, "¿Qué son los 'Campos de Hielo' en Chile?", ["Zonas de patinaje", "Enormes reservas de agua dulce en forma de glaciares", "Lagos congelados artificialmente", "Océanos sólidos"], 1],
  [5, "En la zona central de Chile, ¿de dónde proviene gran parte del agua para riego y consumo en verano?", ["De la lluvia directa de verano", "Del deshielo cordillerano que alimenta los ríos", "De la desalinización obligatoria", "De los tsunamis"], 1],
  [5, "¿Por qué es importante proteger las zonas cordilleranas en Chile?", ["Para construir edificios", "Porque albergan glaciares y nacientes de ríos (reservas de agua)", "Porque ahí están las playas", "Para hacer minería libre"], 1],

  // TEMA 6: Diferencia entre océanos y lagos
  [6, "En cuanto a su extensión, podemos decir que...", ["Los lagos son inmensamente más grandes que los océanos", "Los océanos son enormes masas conectadas, mucho más grandes que los lagos", "Tienen el mismo tamaño", "Los océanos están rodeados de tierra"], 1],
  [6, "En cuanto a la salinidad, la regla general es:", ["Ambos son salados", "Ambos son dulces", "Océanos son salados, lagos son (en su mayoría) dulces", "Océanos son dulces, lagos salados"], 2],
  [6, "¿Qué masa de agua separa continentes?", ["El lago", "El río", "El glaciar", "El océano"], 3],
  [6, "En términos de profundidad máxima, ¿cuál es mayor?", ["Son iguales", "Los lagos", "Los océanos", "Depende de la lluvia"], 2],
  [6, "¿En cuál de los dos hay mayor diversidad general de flora y fauna en el planeta?", ["En los lagos", "En los océanos", "En los charcos", "Es exactamente igual"], 1],

  // TEMA 7: Presión, temperatura, luminosidad...
  [7, "A medida que descendemos a mayor profundidad en el océano, la luminosidad (luz)...", ["Aumenta", "Se mantiene igual", "Disminuye hasta desaparecer", "Se vuelve de color rojo"], 2],
  [7, "¿Qué es la presión bajo el agua?", ["La cantidad de sal", "El peso del agua que se encuentra por encima", "El calor del agua", "La velocidad de las corrientes"], 1],
  [7, "Si bajas 1000 metros en el océano, la temperatura del agua...", ["Será muy caliente", "Será mucho más baja (fría) que en la superficie", "Hervirá", "Será igual que arriba"], 1],
  [7, "La flora marina (plantas/algas) se desarrolla principalmente en...", ["Las profundidades oscuras", "La zona superficial donde llega la luz (luminosidad)", "El fondo de las fosas", "Solo en agua dulce"], 1],
  [7, "Relación directa: A MAYOR profundidad...", ["MAYOR presión, MENOR temperatura, MENOR luminosidad", "MENOR presión, MAYOR temperatura, MAYOR luminosidad", "Igual presión, Igual temperatura", "MAYOR presión, MAYOR temperatura, MAYOR luminosidad"], 0],

  // TEMA 8: Olas y Mareas
  [8, "¿Qué son principalmente las olas?", ["Corrientes submarinas", "Movimientos ondulatorios del agua superficial producidos por el viento", "Atracción de la luna", "Sismos en el fondo marino"], 1],
  [8, "¿Qué fuerza provoca principalmente las mareas en los océanos?", ["El viento fuerte", "La fuerza de atracción gravitacional de la Luna y el Sol", "Los tsunamis", "La rotación del núcleo de la Tierra"], 1],
  [8, "¿Qué es la Marea Viva (o pleamar máxima)?", ["Cuando no hay olas", "Cuando el Sol, la Tierra y la Luna se alinean, provocando la subida máxima del nivel del mar", "Cuando el mar se seca", "Cuando el agua se vuelve dulce"], 1],
  [8, "¿Qué es una Marea Muerta?", ["Un mar sin peces", "Cuando el nivel del mar apenas varía porque el Sol y la Luna forman un ángulo recto", "Cuando las olas son muy grandes", "Un derrame de petróleo"], 1],
  [8, "Las olas transportan energía, pero NO transportan a grandes distancias...", ["El sonido", "El movimiento", "El agua en sí misma (la masa de agua solo sube y baja circularmente)", "La luz"], 2],

  // TEMA 9: Corriente de Humboldt y El Niño
  [9, "¿Qué es una corriente marina?", ["Una ola gigante", "Masas de agua que se desplazan como 'ríos' dentro del océano", "Agua subterránea bajo la playa", "El vapor del mar"], 1],
  [9, "La Corriente de Humboldt que baña las costas de Chile es de aguas...", ["Cálidas y tropicales", "Muy dulces", "Frías", "Termales"], 2],
  [9, "¿En qué dirección se mueve principalmente la Corriente de Humboldt?", ["De norte a sur", "De sur a norte (desde la Antártica hacia el ecuador)", "De este a oeste", "En círculos pequeños"], 1],
  [9, "¿Por qué es importante la Corriente de Humboldt para la pesca?", ["Porque el agua fría es rica en nutrientes (plancton), atrayendo muchos peces", "Porque ahuyenta a los depredadores", "Porque el agua caliente hace crecer las algas", "Porque trae peces congelados"], 0],
  [9, "El fenómeno de 'El Niño' se caracteriza por...", ["Un enfriamiento extremo del mar", "Un calentamiento anormal de las aguas del Océano Pacífico", "La desaparición de la Luna", "El secado completo del océano"], 1],

  // TEMA 10: Actividades de uso del agua
  [10, "¿En qué actividad humana se utiliza la mayor cantidad de agua dulce a nivel mundial?", ["Consumo doméstico (casas)", "Industria tecnológica", "Agricultura y regadío", "Minería"], 2],
  [10, "El agua utilizada en nuestras casas para ducharnos, cocinar y lavar corresponde al uso...", ["Industrial", "Doméstico", "Agropecuario", "Recreativo"], 1],
  [10, "La actividad minera utiliza el agua principalmente para...", ["Regar los cerros", "Lavar minerales y procesos industriales de extracción", "Darle de beber a los peces", "Limpiar los camiones por estética"], 1],
  [10, "¿Qué actividad económica en los océanos depende directamente de la calidad del agua salada?", ["La agricultura", "La minería de cobre", "La pesca", "La construcción de casas"], 2],
  [10, "¿Cuál de los siguientes es un uso industrial del agua?", ["Lavar platos en casa", "Enfriar maquinarias y procesos en una fábrica", "Bañarse en la playa", "Regar el jardín"], 1],

  // TEMA 11: Contaminación del agua
  [11, "¿Qué es un derrame de petróleo (marea negra)?", ["Una actividad turística", "Un desastre ambiental que contamina el océano y mata la fauna", "Una forma de alimentar peces", "Un fenómeno natural provocado por la luna"], 1],
  [11, "Los pesticidas y fertilizantes químicos usados en exceso en la agricultura pueden...", ["Purificar las aguas subterráneas", "Hacer crecer más rápido a los peces", "Filtrarse en la tierra y contaminar fuentes de agua dulce", "Convertir el agua dulce en salada"], 2],
  [11, "¿Cuál de los siguientes objetos es uno de los mayores contaminantes de los océanos en la actualidad?", ["Rocas", "Hojas secas", "Plásticos (bolsas, botellas)", "Conchas marinas"], 2],
  [11, "Las 'aguas servidas' de las casas que se arrojan a un río sin ser tratadas...", ["Lo enriquecen con vitaminas", "Contaminan el agua con bacterias y desechos tóxicos", "No hacen ningún daño", "Se evaporan al instante"], 1],
  [11, "¿Qué son los relaves mineros?", ["Piscinas de agua potable", "Desechos líquidos y sólidos muy tóxicos de la minería que deben aislarse", "Fuentes de agua termal", "Ríos de la cordillera"], 1],

  // TEMA 12: Cuidado del agua
  [12, "¿Qué medida sencilla puedes tomar en casa para cuidar el agua?", ["Lavar el auto con la manguera abierta", "Dejar la llave abierta mientras te lavas los dientes", "Tomar duchas cortas de 3 a 5 minutos", "Regar el césped al mediodía bajo todo el sol"], 2],
  [12, "Si encuentras una llave goteando en tu casa, lo correcto es...", ["Ponerle un vaso debajo para siempre", "Ignorarla porque es muy poco", "Avisar a un adulto para repararla, ya que desperdicia mucha agua al mes", "Romper la llave"], 2],
  [12, "En la agricultura, una medida eficiente para cuidar el agua es...", ["Regar por inundación (llenar todo de agua)", "Implementar sistemas de riego por goteo", "Regar en las horas de mayor sol", "No regar nunca"], 1],
  [12, "Para proteger el agua de los ríos al ir de camping, debemos...", ["Dejar la basura en la orilla", "Lavar los platos con mucho lavalozas en el río", "Llevar nuestra basura y no echar detergentes al agua", "Bañar al perro con champú en el agua"], 2],
  [12, "¿A qué hora es más recomendable regar las plantas para evitar que el sol evapore el agua?", ["Al mediodía con mucho sol", "A las 3 de la tarde", "Temprano en la mañana o al atardecer", "Nunca"], 2]
];

const MIX_DATA = [
  "El 71% de nuestro planeta está cubierto por...|Tierra|Agua|Hielo|Nubes|1",
  "La hidrósfera está compuesta por el agua en estado...|Solo líquido|Solo sólido|Líquido, sólido y gaseoso|Líquido y gas|2",
  "¿En qué estado se encuentra el agua de un glaciar?|Líquido|Gaseoso|Sólido (hielo)|Vapor|2",
  "¿Dónde encontramos agua en estado gaseoso?|En los ríos|En la atmósfera (vapor de agua)|En los océanos|En el agua subterránea|1",
  "Verdadero o Falso: Los océanos son masas inmensas de agua salada.|Falso, son de agua dulce|Verdadero|Son de agua sólida|Son subterráneos|1",
  "¿Qué tipo de masa de agua separa a los continentes?|Un lago gigante|Un río muy largo|Un océano|Un glaciar|2",
  "En los lagos, el agua se encuentra rodeada de...|Hielo|Fuego|Tierra por todas partes|Más océanos|2",
  "Si comparamos la cantidad de agua dulce y salada en la Tierra...|Hay muchísima más agua salada (97,5%) que dulce|Hay la misma cantidad|Hay más agua dulce|El agua salada no existe|0",
  "Para que las plantas puedan hacer fotosíntesis necesitan...|Solo tierra|Agua y luz solar|Solo viento|Agua salada|1",
  "¿Qué función cumple el agua en la temperatura del planeta?|Hace que todo se congele|Actúa como un regulador térmico, manteniendo el clima estable|Hace que el planeta hierva|No tiene relación con la temperatura|1"
];

MIX_DATA.forEach((line) => {
  const parts = line.split("|");
  RAW_QUESTIONS.push([13, parts[0], [parts[1], parts[2], parts[3], parts[4]], parseInt(parts[5])]);
});

const QUESTIONS = RAW_QUESTIONS.map((q, idx) => ({
  id: idx,
  topicId: q[0],
  text: q[1],
  options: q[2],
  correct: q[3]
}));

const TOPICS = [
  { id: 1, title: "Importancia del agua", icon: <Droplets/> },
  { id: 2, title: "Distribución del agua", icon: <PieChart/> },
  { id: 3, title: "Agua dulce y salada", icon: <ArrowLeft className="rotate-45" /> },
  { id: 4, title: "Características de masas", icon: <BookOpen/> },
  { id: 5, title: "Reservas en Chile", icon: <Info/> },
  { id: 6, title: "Océanos vs Lagos", icon: <ArrowLeft className="-rotate-45" /> },
  { id: 7, title: "Presión, Temp. y Luz", icon: <ArrowLeft className="rotate-90" /> },
  { id: 8, title: "Olas y Mareas", icon: <Waves/> },
  { id: 9, title: "Corriente de Humboldt", icon: <PlayCircle/> },
  { id: 10, title: "Actividades y uso", icon: <BookOpen/> },
  { id: 11, title: "Contaminación", icon: <XCircle/> },
  { id: 12, title: "Medidas de cuidado", icon: <CheckCircle2/> }
];

const CONCEPTS_POOL = [
  { id: 1, term: "Hidrósfera", def: "Conjunto del agua presente sobre y bajo la superficie de la Tierra." },
  { id: 2, term: "Agua Dulce", def: "Agua con muy baja concentración de sales (ríos, lagos, glaciares)." },
  { id: 3, term: "Agua Salada", def: "Agua con alta concentración de sales minerales, presente en océanos y mares." },
  { id: 4, term: "Glaciares", def: "Grandes masas de agua dulce en estado sólido (hielo)." },
  { id: 5, term: "Corriente de Humboldt", def: "Masa de agua fría que viaja de sur a norte por la costa de Chile." },
  { id: 6, term: "Mareas", def: "Ascenso y descenso del nivel del mar por atracción de la Luna y el Sol." },
  { id: 7, term: "Olas", def: "Movimientos ondulatorios del agua superficial causados por el viento." },
  { id: 8, term: "Océanos", def: "Inmensas masas de agua salada que separan los continentes." },
  { id: 9, term: "Lagos", def: "Cuerpos de agua (generalmente dulce) rodeados de tierra por todas partes." },
  { id: 10, term: "Aguas Subterráneas", def: "Agua dulce que se filtra y acumula bajo la superficie terrestre (napas)." },
  { id: 11, term: "Evaporación", def: "Proceso donde el agua líquida se transforma en vapor por el calor del sol." },
  { id: 12, term: "Condensación", def: "Proceso donde el vapor de agua se enfría y forma nubes." },
  { id: 13, term: "Precipitación", def: "Caída de agua desde la atmósfera como lluvia, nieve o granizo." },
  { id: 14, term: "El Niño", def: "Fenómeno climático de calentamiento anormal de las aguas del Océano Pacífico." },
  { id: 15, term: "La Niña", def: "Fenómeno climático de enfriamiento anormal de las aguas del Océano Pacífico." },
  { id: 16, term: "Presión Acuática", def: "Peso que ejerce la masa de agua sobre los cuerpos sumergidos." },
  { id: 17, term: "Luminosidad", def: "Cantidad de luz solar en el agua, la cual disminuye con la profundidad." },
  { id: 18, term: "Flora Marina", def: "Plantas y algas acuáticas que viven principalmente en zonas iluminadas." },
  { id: 19, term: "Fauna Abisal", def: "Animales adaptados a vivir en las profundidades oscuras y de alta presión." },
  { id: 20, term: "Campos de Hielo", def: "Enormes reservas de agua dulce congelada en el sur de Chile." },
  { id: 21, term: "Riego por Goteo", def: "Sistema agrícola eficiente que ahorra agua entregándola directo a la raíz." },
  { id: 22, term: "Central Hidroeléctrica", def: "Planta que utiliza la fuerza del agua de los ríos para generar electricidad." },
  { id: 23, term: "Aguas Servidas", def: "Aguas residuales o sucias provenientes del uso doméstico o industrial." },
  { id: 24, term: "Marea Negra", def: "Desastre ambiental causado por el derrame de petróleo en el océano." },
  { id: 25, term: "Relaves Mineros", def: "Desechos líquidos y sólidos muy tóxicos de la minería." },
  { id: 26, term: "Pleamar", def: "Momento en que la marea alcanza su nivel más alto (marea alta)." },
  { id: 27, term: "Bajamar", def: "Momento en que la marea alcanza su nivel más bajo (marea baja)." },
  { id: 28, term: "Regulador Térmico", def: "Capacidad del agua para mantener estable la temperatura del planeta." },
  { id: 29, term: "Uso Doméstico", def: "Utilización del agua en los hogares para beber, cocinar y aseo personal." },
  { id: 30, term: "Uso Industrial", def: "Utilización del agua en fábricas para enfriar máquinas o procesos." }
];

export default function App() {
  const [view, setView] = useState('menu');
  const [currentTopic, setCurrentTopic] = useState<any>(null);
  const [globalSeen, setGlobalSeen] = useState<number[]>([]);

  const renderView = () => {
    switch (view) {
      case 'menu': return <Menu setView={setView} />;
      case 'study': return <StudyMaterial goBack={() => setView('menu')} />;
      case 'topics': return <TopicSelection onSelect={(t: any) => { setCurrentTopic(t); setView('quiz'); }} goBack={() => setView('menu')} />;
      case 'quiz': return <Quiz topic={currentTopic} goBack={() => setView('topics')} />;
      case 'global': return <GlobalQuiz seen={globalSeen} setSeen={setGlobalSeen} goBack={() => setView('menu')} />;
      default: return <Menu setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-cyan-600 text-white p-4 shadow-md flex items-center gap-3">
        <Waves className="w-8 h-8" />
        <h1 className="text-2xl font-bold">El Agua en la Tierra - 5º Básico</h1>
      </header>
      <main className="p-4 md:p-8 max-w-6xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
}

function Menu({ setView }: { setView: (v: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 mt-10">
      <h2 className="text-3xl font-bold text-center text-cyan-800 mb-6">¿Qué deseas hacer hoy?</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <button onClick={() => setView('study')} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition flex flex-col items-center gap-4 border-t-4 border-emerald-400">
          <BookOpen className="w-16 h-16 text-emerald-500" />
          <h3 className="text-xl font-bold">Modo Estudio</h3>
          <p className="text-center text-sm text-slate-500">Gráficos interactivos de distribución y juego de Unir Conceptos.</p>
        </button>

        <button onClick={() => setView('topics')} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition flex flex-col items-center gap-4 border-t-4 border-blue-400">
          <PlayCircle className="w-16 h-16 text-blue-500" />
          <h3 className="text-xl font-bold">Cuestionario por Tema</h3>
          <p className="text-center text-sm text-slate-500">12 temas, 5 preguntas por sección. Estudia ordenadamente.</p>
        </button>

        <button onClick={() => setView('global')} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition flex flex-col items-center gap-4 border-t-4 border-purple-400">
          <Droplets className="w-16 h-16 text-purple-500" />
          <h3 className="text-xl font-bold">Prueba Global</h3>
          <p className="text-center text-sm text-slate-500">Desafío aleatorio (Pool de preguntas sin repetir).</p>
        </button>
      </div>
    </div>
  );
}

function StudyMaterial({ goBack }: { goBack: () => void }) {
  const [tab, setTab] = useState('chart');

  return (
    <div className="animate-in fade-in">
      <button onClick={goBack} className="flex items-center gap-2 text-cyan-600 font-bold mb-4 hover:underline">
        <ArrowLeft className="w-5 h-5"/> Volver al Menú
      </button>

      <div className="flex gap-4 mb-6 border-b pb-2">
        <button onClick={() => setTab('chart')} className={`px-4 py-2 font-bold rounded-t-lg ${tab === 'chart' ? 'bg-cyan-100 text-cyan-800' : 'text-slate-500'}`}>
          Gráfico Distribución
        </button>
        <button onClick={() => setTab('match')} className={`px-4 py-2 font-bold rounded-t-lg ${tab === 'match' ? 'bg-cyan-100 text-cyan-800' : 'text-slate-500'}`}>
          Unir Conceptos
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        {tab === 'chart' ? <InteractiveChart /> : <MatchConcepts />}
      </div>
    </div>
  );
}

function InteractiveChart() {
  const [info, setInfo] = useState({ title: "Selecciona una porción", desc: "Pincha en el gráfico para ver detalles.", id: '' });

  const data = [
    { id: 'salt', title: "Agua Salada (97.5%)", desc: "Forma los océanos y mares. Tiene alta concentración de sales y no es apta para el consumo directo humano ni agricultura tradicional.", color: "#3b82f6", dash: "97.5 2.5", offset: "0" },
    { id: 'fresh', title: "Agua Dulce (2.5%)", desc: "Fundamental para la vida terrestre. De este pequeño porcentaje, casi el 70% está congelada en glaciares, cerca de un 30% es subterránea y menos del 1% es superficial (ríos y lagos).", color: "#10b981", dash: "2.5 97.5", offset: "-97.5" }
  ];

  return (
    <div className="flex flex-col md:flex-row items-center gap-8 justify-center">
      <div className="w-64 h-64 relative group">
        <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90 rounded-full bg-slate-100 shadow-inner">
          <circle r="16" cx="16" cy="16" fill="none" 
            stroke={data[0].color} strokeWidth="32" strokeDasharray={data[0].dash} 
            onClick={() => setInfo(data[0])} className="hover:opacity-80 transition cursor-pointer" />
          <circle r="16" cx="16" cy="16" fill="none" 
            stroke={data[1].color} strokeWidth="32" strokeDasharray={data[1].dash} strokeDashoffset={data[1].offset}
            onClick={() => setInfo(data[1])} className="hover:opacity-80 transition cursor-pointer" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <span className="bg-white/80 p-1 rounded text-xs font-bold shadow">Pincha</span>
        </div>
      </div>
      <div className="max-w-sm bg-slate-50 p-6 rounded-lg border-2 border-dashed border-slate-300 min-h-[160px]">
        <h3 className="font-bold text-xl mb-2 text-cyan-800">{info.title}</h3>
        <p className="text-slate-600">{info.desc}</p>
        {info.id === 'fresh' && (
          <div className="mt-4 text-sm font-semibold text-emerald-700 bg-emerald-100 p-2 rounded">
            Desglose Agua Dulce:<br/>🧊 69% Glaciares<br/>🚰 30% Subterránea<br/>🏞️ 1% Lagos/Ríos
          </div>
        )}
      </div>
    </div>
  );
}

function MatchConcepts() {
  const [selLeft, setSelLeft] = useState<any>(null);
  const [selRight, setSelRight] = useState<any>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [leftCol, setLeftCol] = useState<any[]>([]);
  const [rightCol, setRightCol] = useState<any[]>([]);

  const startNewRound = () => {
    // Seleccionar 6 conceptos al azar de la base de 30
    const shuffledPool = [...CONCEPTS_POOL].sort(() => 0.5 - Math.random());
    const selected = shuffledPool.slice(0, 6);
    
    // Mezclar las columnas izquierda y derecha independientemente
    setLeftCol([...selected].map(c => ({ id: c.id, text: c.term })).sort(() => 0.5 - Math.random()));
    setRightCol([...selected].map(c => ({ id: c.id, text: c.def })).sort(() => 0.5 - Math.random()));
    
    // Reiniciar selecciones
    setMatched([]);
    setSelLeft(null);
    setSelRight(null);
  };

  // Iniciar la primera ronda al cargar el componente
  useEffect(() => {
    startNewRound();
  }, []);

  const handleSelect = (side: 'left' | 'right', item: any) => {
    if (matched.includes(item.id)) return;
    
    if (side === 'left') {
      setSelLeft(item);
      if (selRight) checkMatch(item.id, selRight.id);
    } else {
      setSelRight(item);
      if (selLeft) checkMatch(selLeft.id, item.id);
    }
  };

  const checkMatch = (lId: number, rId: number) => {
    if (lId === rId) {
      setMatched(prev => [...prev, lId]);
      setSelLeft(null);
      setSelRight(null);
    } else {
      setTimeout(() => {
        setSelLeft(null);
        setSelRight(null);
      }, 600);
    }
  };

  const getBtnClass = (item: any, side: 'left' | 'right') => {
    let base = "p-3 rounded-lg border text-sm font-semibold transition text-left w-full shadow-sm ";
    if (matched.includes(item.id)) return base + "bg-emerald-100 border-emerald-500 text-emerald-800 opacity-50 cursor-not-allowed";
    if (selLeft?.id === item.id && side === 'left') return base + "bg-blue-100 border-blue-500 text-blue-800 shadow-md transform scale-105";
    if (selRight?.id === item.id && side === 'right') return base + "bg-purple-100 border-purple-500 text-purple-800 shadow-md transform scale-105";
    return base + "bg-white hover:bg-slate-50 hover:border-slate-400";
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-cyan-800">Une el concepto con su definición</h3>
        {matched.length === 6 && <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-bounce">¡Todo Correcto! 🎉</span>}
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-3">
          <h4 className="font-bold text-slate-500 text-center">Concepto</h4>
          {leftCol.map((c: any) => (
            <button key={`l-${c.id}`} onClick={() => handleSelect('left', c)} className={getBtnClass(c, 'left')}>
              {c.text}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          <h4 className="font-bold text-slate-500 text-center">Definición</h4>
          {rightCol.map((c: any) => (
            <button key={`r-${c.id}`} onClick={() => handleSelect('right', c)} className={getBtnClass(c, 'right')}>
              {c.text}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex justify-center">
        <button onClick={startNewRound} className="px-6 py-3 bg-cyan-100 text-cyan-800 rounded-lg hover:bg-cyan-200 font-bold text-sm flex items-center gap-2 transition-colors shadow-sm border border-cyan-300">
          <PlayCircle className="w-5 h-5" /> Jugar con nuevos conceptos
        </button>
      </div>
    </div>
  );
}

function TopicSelection({ onSelect, goBack }: { onSelect: (t: any) => void, goBack: () => void }) {
  return (
    <div className="animate-in fade-in">
      <button onClick={goBack} className="flex items-center gap-2 text-cyan-600 font-bold mb-6 hover:underline">
        <ArrowLeft className="w-5 h-5"/> Volver al Menú
      </button>
      
      <h2 className="text-2xl font-bold text-cyan-800 mb-6">Selecciona una tarjeta para empezar (5 preguntas c/u)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {TOPICS.map(topic => (
          <button 
            key={topic.id} 
            onClick={() => onSelect(topic)}
            className="bg-white border border-slate-200 p-6 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition text-left flex flex-col items-center gap-3 group"
          >
            <div className="bg-cyan-50 p-4 rounded-full text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition">
              {topic.icon}
            </div>
            <div className="font-bold text-slate-700 text-center">
              <span className="text-xs font-bold text-slate-400 block mb-1">TEMA {topic.id}</span>
              {topic.title}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Quiz({ topic, goBack }: { topic: any, goBack: () => void }) {
  const topicQs = QUESTIONS.filter(q => q.topicId === topic.id);
  const [qs] = useState([...topicQs].sort(() => 0.5 - Math.random()));
  
  return <QuizEngine title={`Test: ${topic.title}`} questions={qs} onFinish={goBack} />;
}

function GlobalQuiz({ seen, setSeen, goBack }: { seen: number[], setSeen: (s: number[]) => void, goBack: () => void }) {
  const [roundQs, setRoundQs] = useState<any[]>([]);
  
  useEffect(() => {
    let available = QUESTIONS.filter(q => !seen.includes(q.id));
    
    if (available.length < 10) {
      alert("¡Increíble! Has dado la vuelta a la base completa de preguntas. Reiniciando ciclo...");
      setSeen([]);
      available = QUESTIONS;
    }
    
    const selection = [...available].sort(() => 0.5 - Math.random()).slice(0, 10);
    setRoundQs(selection);
  }, [seen, setSeen]);

  const handleFinishRound = (viewedIds: number[]) => {
    setSeen([...seen, ...viewedIds]);
    goBack();
  };

  if (roundQs.length === 0) return <div className="text-center p-10 font-bold text-slate-500">Cargando preguntas...</div>;

  return (
    <QuizEngine 
      title={`Prueba Global (Partida Aleatoria - Quedan ${QUESTIONS.length - seen.length} nuevas)`} 
      questions={roundQs} 
      onFinish={() => handleFinishRound(roundQs.map(q => q.id))} 
    />
  );
}

function QuizEngine({ title, questions, onFinish }: { title: string, questions: any[], onFinish: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const q = questions[currentIndex];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedIdx(idx);
    setIsAnswered(true);
    
    if (idx === q.correct) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(c => c + 1);
      setSelectedIdx(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg mx-auto text-center animate-in zoom-in">
        <h2 className="text-3xl font-bold text-cyan-800 mb-2">¡Completado!</h2>
        <p className="text-slate-500 mb-6">{title}</p>
        
        <div className="flex justify-center items-center mb-6">
          <div className={`w-32 h-32 rounded-full border-8 flex items-center justify-center text-4xl font-black 
            ${percentage >= 60 ? 'border-emerald-400 text-emerald-600 bg-emerald-50' : 'border-orange-400 text-orange-600 bg-orange-50'}`}>
            {score}/{questions.length}
          </div>
        </div>
        
        <p className="font-bold text-xl mb-8">
          {percentage >= 80 ? '¡Excelente trabajo! 🌟' : 
           percentage >= 60 ? '¡Buen trabajo! Vas por buen camino. 👍' : 
           'Hay que repasar un poco más. ¡Tú puedes! 📚'}
        </p>

        <button onClick={onFinish} className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg shadow hover:bg-cyan-700 transition w-full">
          Volver
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onFinish} className="text-slate-400 hover:text-slate-700 font-bold text-sm">✕ Salir del Test</button>
        <span className="font-bold text-cyan-600 bg-cyan-100 px-3 py-1 rounded-full text-sm">
          Pregunta {currentIndex + 1} / {questions.length}
        </span>
      </div>
      
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border-t-4 border-cyan-500">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">{title}</h2>
        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8">{q.text}</h3>
        
        <div className="space-y-3">
          {q.options.map((opt: string, idx: number) => {
            let btnClass = "w-full text-left p-4 rounded-lg border-2 font-medium transition duration-200 ";
            
            if (!isAnswered) {
              btnClass += "bg-white border-slate-200 hover:border-cyan-400 hover:bg-cyan-50 text-slate-700";
            } else {
              if (idx === q.correct) {
                btnClass += "bg-emerald-100 border-emerald-500 text-emerald-800"; // Correcta
              } else if (idx === selectedIdx) {
                btnClass += "bg-red-100 border-red-500 text-red-800"; // Incorrecta seleccionada
              } else {
                btnClass += "bg-white border-slate-200 text-slate-400 opacity-50"; // Otras
              }
            }

            return (
              <button 
                key={idx} 
                onClick={() => handleSelect(idx)}
                className={btnClass}
                disabled={isAnswered}
              >
                <div className="flex justify-between items-center">
                  <span>{opt}</span>
                  {isAnswered && idx === q.correct && <CheckCircle2 className="text-emerald-600" />}
                  {isAnswered && idx === selectedIdx && idx !== q.correct && <XCircle className="text-red-600" />}
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-8 flex justify-end animate-in slide-in-from-bottom-2">
            <button 
              onClick={nextQuestion}
              className="bg-slate-800 text-white font-bold py-3 px-8 rounded-lg shadow hover:bg-slate-700 transition flex items-center gap-2"
            >
              {currentIndex + 1 === questions.length ? 'Ver Resultados' : 'Siguiente Pregunta'}
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
