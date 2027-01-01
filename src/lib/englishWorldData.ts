import { AgeStage } from '../types';

export type EnglishTerritoryId = 'family' | 'greetings' | 'body_habits' | 'colors_animals';

export type EnglishWordId =
  | 'mom'
  | 'dad'
  | 'baby'
  | 'brother'
  | 'sister'
  | 'grandma'
  | 'grandpa'
  | 'hello'
  | 'good_morning'
  | 'please'
  | 'thank_you'
  | 'i_love_you'
  | 'im_sorry'
  | 'hands'
  | 'teeth'
  | 'face'
  | 'wash_hands'
  | 'brush_teeth'
  | 'sleep'
  | 'red'
  | 'blue'
  | 'yellow'
  | 'green'
  | 'dog'
  | 'cat'
  | 'lion'
  | 'bird';

export interface EnglishWordDef {
  id: EnglishWordId;
  en: string;
  es: string;
  phonetic: string; // Friendly Spanish-reader pronunciation guide
  exampleEn: string;
  exampleEs: string;
  touchPromptEn: string;
  spellWord?: string; // Simple uppercase letters for ordering exercise (no spaces)
}

export interface EnglishPhrasePrompt {
  id: string;
  sentenceWithBlank: string; // e.g. "______, Mom!"
  options: string[];
  answer: string;
  translationEs: string;
}

export interface EnglishTeenDialogue {
  id: string;
  situationEs: string;
  lineEn: string;
  correctReplyEn: string;
  options: string[];
  translationEs: string;
}

export interface EnglishTerritoryDef {
  id: EnglishTerritoryId;
  order: number;
  titleEn: string;
  titleEs: string;
  subtitle: string;
  accent: string;
  gradient: string;
  words: EnglishWordDef[];
  phraseChallenges: EnglishPhrasePrompt[];
  teenDialogues: EnglishTeenDialogue[];
  earthMission: {
    title: string;
    tasks: Record<AgeStage, string>;
    badgeLabel: string;
  };
}

export const ENGLISH_TERRITORIES: EnglishTerritoryDef[] = [
  {
    id: 'family',
    order: 1,
    titleEn: 'My Family',
    titleEs: 'Mi Familia',
    subtitle: 'Aprende a nombrar con cariño a las personas que Dios puso en tu hogar.',
    accent: '#fbbf24',
    gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.24) 0%, rgba(15, 23, 42, 0.92) 100%)',
    words: [
      {
        id: 'mom',
        en: 'Mom',
        es: 'Mamá',
        phonetic: 'mom',
        exampleEn: 'I love you, Mom!',
        exampleEs: '¡Te amo, mamá!',
        touchPromptEn: 'Touch Mom!',
        spellWord: 'MOM',
      },
      {
        id: 'dad',
        en: 'Dad',
        es: 'Papá',
        phonetic: 'dad',
        exampleEn: 'Thank you, Dad!',
        exampleEs: '¡Gracias, papá!',
        touchPromptEn: 'Touch Dad!',
        spellWord: 'DAD',
      },
      {
        id: 'baby',
        en: 'Baby',
        es: 'Bebé',
        phonetic: 'béi-bi',
        exampleEn: 'The baby is sleeping.',
        exampleEs: 'El bebé está durmiendo.',
        touchPromptEn: 'Touch Baby!',
        spellWord: 'BABY',
      },
      {
        id: 'brother',
        en: 'Brother',
        es: 'Hermano',
        phonetic: 'bró-der',
        exampleEn: 'My brother is kind.',
        exampleEs: 'Mi hermano es amable.',
        touchPromptEn: 'Touch Brother!',
      },
      {
        id: 'sister',
        en: 'Sister',
        es: 'Hermana',
        phonetic: 'sís-ter',
        exampleEn: 'My sister shares with me.',
        exampleEs: 'Mi hermana comparte conmigo.',
        touchPromptEn: 'Touch Sister!',
      },
      {
        id: 'grandma',
        en: 'Grandma',
        es: 'Abuela',
        phonetic: 'gránd-ma',
        exampleEn: 'Hello, Grandma!',
        exampleEs: '¡Hola, abuela!',
        touchPromptEn: 'Touch Grandma!',
      },
      {
        id: 'grandpa',
        en: 'Grandpa',
        es: 'Abuelo',
        phonetic: 'gránd-pa',
        exampleEn: 'Good morning, Grandpa!',
        exampleEs: '¡Buenos días, abuelo!',
        touchPromptEn: 'Touch Grandpa!',
      },
    ],
    phraseChallenges: [
      {
        id: 'fam_p1',
        sentenceWithBlank: 'I love you, ____!',
        options: ['Mom', 'Dog', 'Blue'],
        answer: 'Mom',
        translationEs: '¡Te amo, mamá!',
      },
      {
        id: 'fam_p2',
        sentenceWithBlank: 'Thank you, ____!',
        options: ['Yellow', 'Dad', 'Sleep'],
        answer: 'Dad',
        translationEs: '¡Gracias, papá!',
      },
    ],
    teenDialogues: [
      {
        id: 'fam_t1',
        situationEs: 'Tu mamá te preparó la comida con cariño. ¿Qué le dices en inglés?',
        lineEn: 'Mom: Dinner is ready!',
        correctReplyEn: 'Thank you, Mom! I really appreciate it.',
        options: [
          'Thank you, Mom! I really appreciate it.',
          'Give me that now.',
          'No, I am busy.',
        ],
        translationEs: '¡Gracias, mamá! De verdad lo aprecio.',
      },
      {
        id: 'fam_t2',
        situationEs: 'Tu papá llega cansado del trabajo. ¿Cómo lo saludas con respeto?',
        lineEn: 'Dad: Hi, how was your day?',
        correctReplyEn: 'Good evening, Dad! Thank you for working so hard for us.',
        options: [
          'Good evening, Dad! Thank you for working so hard for us.',
          'Whatever, Dad.',
          'I need money.',
        ],
        translationEs: '¡Buenas tardes, papá! Gracias por trabajar tanto por nosotros.',
      },
    ],
    earthMission: {
      title: 'Misión en la Tierra: My Family',
      badgeLabel: 'Amor y Gratitud',
      tasks: {
        bebes: 'Señala a mamá o papá y sonríe mientras mamá dice: "I love you!".',
        inicial: 'Dale un abrazo fuerte a mamá o papá y di: "I love you, Mom!" o "I love you, Dad!".',
        primaria_baja: 'Ve con tu mamá y dile "I love you, Mom!" con un abrazo fuerte.',
        primaria_alta: 'Saluda a cada miembro de tu familia hoy usando su nombre en inglés y dale las gracias a tus papás.',
        adolescentes: 'Expresa gratitud genuina a tus padres en inglés: "Thank you for everything you do for our family."',
      },
    },
  },
  {
    id: 'greetings',
    order: 2,
    titleEn: 'Magic Words & Greetings',
    titleEs: 'Palabras Mágicas y Saludos',
    subtitle: 'Palabras de respeto, bondad y gratitud para bendecir a todos cada día.',
    accent: '#38bdf8',
    gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.24) 0%, rgba(15, 23, 42, 0.92) 100%)',
    words: [
      {
        id: 'hello',
        en: 'Hello',
        es: 'Hola',
        phonetic: 'je-lóu',
        exampleEn: 'Hello, friend!',
        exampleEs: '¡Hola, amigo!',
        touchPromptEn: 'Touch Hello!',
        spellWord: 'HELLO',
      },
      {
        id: 'good_morning',
        en: 'Good morning',
        es: 'Buenos días',
        phonetic: 'gud mór-ning',
        exampleEn: 'Good morning, Dad!',
        exampleEs: '¡Buenos días, papá!',
        touchPromptEn: 'Touch Good morning!',
      },
      {
        id: 'please',
        en: 'Please',
        es: 'Por favor',
        phonetic: 'plis',
        exampleEn: 'Water, please.',
        exampleEs: 'Agua, por favor.',
        touchPromptEn: 'Touch Please!',
      },
      {
        id: 'thank_you',
        en: 'Thank you',
        es: 'Gracias',
        phonetic: 'zank yu',
        exampleEn: 'Thank you, Mom!',
        exampleEs: '¡Gracias, mamá!',
        touchPromptEn: 'Touch Thank you!',
      },
      {
        id: 'i_love_you',
        en: 'I love you',
        es: 'Te amo',
        phonetic: 'ay lov yu',
        exampleEn: 'I love you, my family.',
        exampleEs: 'Te amo, familia mía.',
        touchPromptEn: 'Touch I love you!',
      },
      {
        id: 'im_sorry',
        en: "I'm sorry",
        es: 'Lo siento / Perdón',
        phonetic: 'aim só-ri',
        exampleEn: "I'm sorry. Please forgive me.",
        exampleEs: 'Lo siento. Por favor, perdóname.',
        touchPromptEn: "Touch I'm sorry!",
      },
    ],
    phraseChallenges: [
      {
        id: 'gr_p1',
        sentenceWithBlank: '____, Mom!',
        options: ['Thank you', 'Cat', 'Green'],
        answer: 'Thank you',
        translationEs: '¡Gracias, mamá!',
      },
      {
        id: 'gr_p2',
        sentenceWithBlank: 'Water, ____.',
        options: ['Lion', 'please', 'sleep'],
        answer: 'please',
        translationEs: 'Agua, por favor.',
      },
    ],
    teenDialogues: [
      {
        id: 'gr_t1',
        situationEs: 'Le hablaste con impaciencia a tu hermano y quieres reconciliarte.',
        lineEn: 'Brother: That really hurt my feelings.',
        correctReplyEn: "I'm sorry for raising my voice. Will you forgive me?",
        options: [
          "I'm sorry for raising my voice. Will you forgive me?",
          "It wasn't my fault.",
          'Leave me alone.',
        ],
        translationEs: 'Lo siento por levantar la voz. ¿Me perdonas?',
      },
      {
        id: 'gr_t2',
        situationEs: 'Alguien te presta sus apuntes en clase. ¿Cómo respondes con cortesía?',
        lineEn: 'Classmate: Here are my notes for the exam.',
        correctReplyEn: 'Thank you so much! I will return them tomorrow.',
        options: [
          'Thank you so much! I will return them tomorrow.',
          'Put them on the desk.',
          'I guess these work.',
        ],
        translationEs: '¡Muchas gracias! Te los devuelvo mañana.',
      },
    ],
    earthMission: {
      title: 'Misión en la Tierra: Words of Kindness',
      badgeLabel: 'Respeto y Cortesía',
      tasks: {
        bebes: 'Saluda con la manita mientras mamá dice "Hello!".',
        inicial: 'Di "Thank you!" cuando te den agua o comida hoy.',
        primaria_baja: 'Di "Thank you!" en inglés cuando te den tu comida y "Please" al pedir algo.',
        primaria_alta: 'Si hoy cometes un error o contestas sin paciencia, practica decir "I\'m sorry" con respeto.',
        adolescentes: 'Usa "Good morning", "Please" y "Thank you" con al menos tres personas hoy, empezando por tu familia.',
      },
    },
  },
  {
    id: 'body_habits',
    order: 3,
    titleEn: 'My Body & Habits',
    titleEs: 'Mi Cuerpo y Hábitos',
    subtitle: 'Conecta el inglés con el cuidado diario de tu salud en Mi Día de Cadete.',
    accent: '#34d399',
    gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.24) 0%, rgba(15, 23, 42, 0.92) 100%)',
    words: [
      {
        id: 'hands',
        en: 'Hands',
        es: 'Manos',
        phonetic: 'jands',
        exampleEn: 'Wash your hands.',
        exampleEs: 'Lava tus manos.',
        touchPromptEn: 'Touch Hands!',
        spellWord: 'HANDS',
      },
      {
        id: 'teeth',
        en: 'Teeth',
        es: 'Dientes',
        phonetic: 'tiz',
        exampleEn: 'Brush your teeth.',
        exampleEs: 'Cepilla tus dientes.',
        touchPromptEn: 'Touch Teeth!',
        spellWord: 'TEETH',
      },
      {
        id: 'face',
        en: 'Face',
        es: 'Cara',
        phonetic: 'féis',
        exampleEn: 'Wash your face.',
        exampleEs: 'Lava tu cara.',
        touchPromptEn: 'Touch Face!',
        spellWord: 'FACE',
      },
      {
        id: 'wash_hands',
        en: 'Wash hands',
        es: 'Lavar manos',
        phonetic: 'uósh jands',
        exampleEn: 'I wash my hands before eating.',
        exampleEs: 'Lavo mis manos antes de comer.',
        touchPromptEn: 'Touch Wash hands!',
      },
      {
        id: 'brush_teeth',
        en: 'Brush teeth',
        es: 'Cepillar dientes',
        phonetic: 'brash tiz',
        exampleEn: 'I brush my teeth every day.',
        exampleEs: 'Cepillo mis dientes todos los días.',
        touchPromptEn: 'Touch Brush teeth!',
      },
      {
        id: 'sleep',
        en: 'Sleep',
        es: 'Dormir',
        phonetic: 'slip',
        exampleEn: 'Good night! Time to sleep.',
        exampleEs: '¡Buenas noches! Hora de dormir.',
        touchPromptEn: 'Touch Sleep!',
        spellWord: 'SLEEP',
      },
    ],
    phraseChallenges: [
      {
        id: 'bh_p1',
        sentenceWithBlank: 'Wash your ____ before lunch.',
        options: ['hands', 'lion', 'yellow'],
        answer: 'hands',
        translationEs: 'Lava tus manos antes de almorzar.',
      },
      {
        id: 'bh_p2',
        sentenceWithBlank: 'I ____ my teeth every night.',
        options: ['brush', 'blue', 'dog'],
        answer: 'brush',
        translationEs: 'Cepillo mis dientes cada noche.',
      },
    ],
    teenDialogues: [
      {
        id: 'bh_t1',
        situationEs: 'Quieres recordar tus hábitos saludables por la noche.',
        lineEn: 'Parent: Are you ready for bed?',
        correctReplyEn: 'Yes, I already brushed my teeth and I am ready to sleep.',
        options: [
          'Yes, I already brushed my teeth and I am ready to sleep.',
          'I will stay on my phone all night.',
          'No, I forgot everything.',
        ],
        translationEs: 'Sí, ya me cepillé los dientes y estoy listo para dormir.',
      },
    ],
    earthMission: {
      title: 'Misión en la Tierra: Healthy Habits',
      badgeLabel: 'Cuidado y Disciplina',
      tasks: {
        bebes: 'Antes de comer, toca tus manitas mientras escuchas "Hands!".',
        inicial: 'Di "Wash hands!" cuando te laves las manos antes de comer.',
        primaria_baja: 'Hoy repite en voz alta "Wash hands!" y "Brush teeth!" mientras cumples tus hábitos en casa.',
        primaria_alta: 'Enséñale a un familiar dos hábitos saludables en inglés y márcalos en Mi Día de Cadete.',
        adolescentes: 'Antes de dormir, agradece a Dios en inglés: "Thank you, Lord, for a good day. Good night."',
      },
    },
  },
  {
    id: 'colors_animals',
    order: 4,
    titleEn: 'Colors & Animals',
    titleEs: 'Colores y Animales',
    subtitle: 'Explora los colores y animales de la Creación de Dios en inglés.',
    accent: '#c084fc',
    gradient: 'linear-gradient(135deg, rgba(192, 132, 252, 0.24) 0%, rgba(15, 23, 42, 0.92) 100%)',
    words: [
      {
        id: 'red',
        en: 'Red',
        es: 'Rojo',
        phonetic: 'red',
        exampleEn: 'The apple is red.',
        exampleEs: 'La manzana es roja.',
        touchPromptEn: 'Touch Red!',
        spellWord: 'RED',
      },
      {
        id: 'blue',
        en: 'Blue',
        es: 'Azul',
        phonetic: 'blu',
        exampleEn: 'The sky is blue.',
        exampleEs: 'El cielo es azul.',
        touchPromptEn: 'Touch Blue!',
        spellWord: 'BLUE',
      },
      {
        id: 'yellow',
        en: 'Yellow',
        es: 'Amarillo',
        phonetic: 'yé-lou',
        exampleEn: 'The sun is yellow.',
        exampleEs: 'El sol es amarillo.',
        touchPromptEn: 'Touch Yellow!',
      },
      {
        id: 'green',
        en: 'Green',
        es: 'Verde',
        phonetic: 'grin',
        exampleEn: 'The tree is green.',
        exampleEs: 'El árbol es verde.',
        touchPromptEn: 'Touch Green!',
        spellWord: 'GREEN',
      },
      {
        id: 'dog',
        en: 'Dog',
        es: 'Perro',
        phonetic: 'dog',
        exampleEn: 'The dog is happy.',
        exampleEs: 'El perro está feliz.',
        touchPromptEn: 'Touch Dog!',
        spellWord: 'DOG',
      },
      {
        id: 'cat',
        en: 'Cat',
        es: 'Gato',
        phonetic: 'cat',
        exampleEn: 'The cat is soft.',
        exampleEs: 'El gato es suave.',
        touchPromptEn: 'Touch Cat!',
        spellWord: 'CAT',
      },
      {
        id: 'lion',
        en: 'Lion',
        es: 'León',
        phonetic: 'lái-on',
        exampleEn: 'The lion is strong.',
        exampleEs: 'El león es fuerte.',
        touchPromptEn: 'Touch Lion!',
        spellWord: 'LION',
      },
      {
        id: 'bird',
        en: 'Bird',
        es: 'Pájaro',
        phonetic: 'berd',
        exampleEn: 'The bird sings.',
        exampleEs: 'El pájaro canta.',
        touchPromptEn: 'Touch Bird!',
        spellWord: 'BIRD',
      },
    ],
    phraseChallenges: [
      {
        id: 'ca_p1',
        sentenceWithBlank: 'The sky is ____.',
        options: ['blue', 'cat', 'sleep'],
        answer: 'blue',
        translationEs: 'El cielo es azul.',
      },
      {
        id: 'ca_p2',
        sentenceWithBlank: 'The ____ sings in the tree.',
        options: ['bird', 'red', 'face'],
        answer: 'bird',
        translationEs: 'El pájaro canta en el árbol.',
      },
    ],
    teenDialogues: [
      {
        id: 'ca_t1',
        situationEs: 'Conversas con alguien sobre la belleza de la naturaleza.',
        lineEn: 'Friend: Look at the green trees and the blue sky!',
        correctReplyEn: 'God created everything with amazing order and beauty.',
        options: [
          'God created everything with amazing order and beauty.',
          'I do not care about colors.',
          'That is boring.',
        ],
        translationEs: 'Dios creó todo con un orden y una belleza asombrosos.',
      },
    ],
    earthMission: {
      title: 'Misión en la Tierra: Color Hunt',
      badgeLabel: 'Curiosidad',
      tasks: {
        bebes: 'Busca con mamá algo rojo ("Red!") y algo azul ("Blue!") en la sala.',
        inicial: 'Encuentra un juguete o fruta de color amarillo y di "¡Yellow!".',
        primaria_baja: 'Busca en casa un objeto Red, Blue, Yellow y Green y di su nombre en voz alta.',
        primaria_alta: 'Describe dos animales que viste hoy (o en un libro) usando un color y un adjetivo en inglés.',
        adolescentes: 'Escribe tres oraciones sencillas en inglés agradeciendo por la variedad de colores y vida en la tierra.',
      },
    },
  },
];
