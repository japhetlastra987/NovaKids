/**
 * Varied, empathetic, non-repeating dialogue banks for Estrellita and el Capitán.
 * Uses a rotating bag so consecutive lines rarely repeat.
 */

const lastPicked = new Map<string, number>();

function pickVaried(key: string, options: string[]): string {
  if (options.length === 0) return '';
  if (options.length === 1) return options[0];
  const prev = lastPicked.get(key) ?? -1;
  let idx = Math.floor(Math.random() * options.length);
  if (idx === prev) idx = (idx + 1) % options.length;
  lastPicked.set(key, idx);
  return options[idx];
}

export function estrellitaGreeting(name: string): string {
  return pickVaried('greet', [
    `¡Hola, ${name}! Qué alegría verte de nuevo en la estación.`,
    `¡Bienvenido, ${name}! Las estrellas brillan más cuando estás aquí.`,
    `¡Listo para una gran aventura, ${name}? Hoy vamos a descubrir cosas geniales.`,
    `¡Qué bueno tenerte a bordo, ${name}! Tu nave ya está calentando motores.`,
    `¡Hola, explorador ${name}! Vamos a aprender a tu ritmo, sin prisa y con gusto.`,
  ]);
}

export function estrellitaAvatarTap(name: string): string {
  return pickVaried('tap', [
    `¡Me encanta tu energía, ${name}! ¿A qué planeta despegamos?`,
    `¡Súper choque de manos espacial, ${name}!`,
    `¡Mis motores están listos y mi sonrisa también, ${name}!`,
    `¡Qué gusto saludarte, ${name}! Hoy puede ser un día de récord.`,
    `¡Aquí contigo siempre es divertido volar, ${name}!`,
  ]);
}

export function estrellitaCorrect(name: string, isFast: boolean): string {
  if (isFast) {
    return pickVaried('fastOk', [
      `¡Qué rapidez, ${name}! Tu mente brilla como un cometa.`,
      `¡Asombroso, ${name}! Respondiste veloz y con precisión.`,
      `¡Vaya reflejos, ${name}! Eso suma energía turbo para tu nave.`,
      `¡Impresionante, ${name}! Vas volando directo al bono de velocidad.`,
      `¡Súper bien hecho, ${name}! Tu concentración está al máximo.`,
    ]);
  }
  return pickVaried('ok', [
    `¡Muy bien, ${name}! Se nota que lo pensaste con calma.`,
    `¡Excelente trabajo, ${name}! Cada paso te hace más fuerte.`,
    `¡Exacto, ${name}! Me encanta cómo disfrutas aprender.`,
    `¡Bravo, ${name}! Lo lograste con mucha seguridad.`,
    `¡Genial, ${name}! Sigamos iluminando esta galaxia juntos.`,
  ]);
}

export function estrellitaGolden(name: string): string {
  return pickVaried('golden', [
    `¡Racha dorada, ${name}! Tu velocidad y puntería valen el doble de estrellas.`,
    `¡Estás imparable, ${name}! Activaste el modo dorado y el turbo para Carreras Lunares.`,
    `¡Guau, ${name}! Tres aciertos rápidos seguidos, las estrellas se multiplican.`,
  ]);
}

export function estrellitaTutorIntro(name: string): string {
  return pickVaried('tutor', [
    `No pasa nada, ${name}. Equivocarse es parte de descubrir. Vamos a verlo paso a paso.`,
    `Tranquilo, ${name}, congelé el reloj para ayudarte con calma. Mira esta pista.`,
    `Qué bueno que lo intentaste, ${name}. Revisemos el camino juntos antes del siguiente reto.`,
    `Respira hondo, ${name}. Aquí estoy contigo para que te salga cada vez más fácil.`,
  ]);
}

export function estrellitaHesitation(name: string): string {
  return pickVaried('doubt', [
    `Tómate tu tiempo, ${name}. Pausé el reloj para que miremos una pista amable juntos.`,
    `No hay prisa, ${name}. Cuando un reto se pone difícil, lo dividimos en pasitos pequeños.`,
    `Aquí sigo contigo, ${name}. Revisemos juntos cómo resolverlo sin presiones.`,
  ]);
}

export function captainRescueCall(name: string, reason: string): string {
  return pickVaried('rescue', [
    `¡Atención, ${name}! ${reason} Tranquilo, los mejores pilotos también corrigen el rumbo. Supera esta reparación y salvamos la misión.`,
    `Aquí el Capitán llamando a ${name}. ${reason} Confío en ti, tienes una última oportunidad de reparación para volver a volar.`,
    `¡Emergencia amigable, ${name}! ${reason} Respira, usa todo lo que sabes y repara la nave en este reto final.`,
  ]);
}

export function captainVictory(name: string, gotRaceBonus: boolean): string {
  if (gotRaceBonus) {
    return pickVaried('winBonus', [
      `¡Misión extraordinaria, ${name}! Además de tus estrellas, llevas Turbo Inicial cargado para Carreras Lunares.`,
      `¡Felicidades, piloto ${name}! Tu rapidez te regaló ventaja turbo y más cajas de poderes en la pista lunar.`,
    ]);
  }
  return pickVaried('win', [
    `¡Misión cumplida, ${name}! Conservaste energía de la nave, ve a girar la ruleta arcade.`,
    `¡Excelente esfuerzo, ${name}! Tu progreso ya quedó guardado y te espera un buen juego.`,
  ]);
}

export function captainRetry(name: string): string {
  return pickVaried('retry', [
    `Buen intento, ${name}. Cada práctica fortalece tu mente espacial, volvamos cuando estés listo.`,
    `No te desanimes, ${name}. Descansa un segundo, recarga escudos y lo lograremos juntos.`,
  ]);
}

export function estrellitaSocraticHint(name: string): string {
  return pickVaried('socratic', [
    `¡Buen intento, ${name}! ¿Qué pasaría si probamos esta otra pieza juntos?`,
    `Me gusta que lo intentaras, ${name}. Fíjate en la pista visual, ¿qué descubres?`,
    `¡Vas por buen camino, ${name}! Tu cerebro crece cada vez que pruebas una idea nueva.`,
    `Mira con calma, ${name}. ¿Qué cambiaría si observamos primero el dibujo o el número más pequeño?`,
  ]);
}

export function estrellitaEmotionAck(name: string, emotionLabel: string, needsCalm: boolean): string {
  if (needsCalm) {
    return `Gracias por contarme que sientes ${emotionLabel.toLowerCase()}, ${name}. Todas las emociones son bienvenidas. Respiremos juntos una vez para que tu mente esté tranquila.`;
  }
  return `Qué bonito saber que hoy sientes ${emotionLabel.toLowerCase()}, ${name}. ¡Vamos a explorar a tu ritmo!`;
}

export function estrellitaSocialPraise(name: string): string {
  return pickVaried('social', [
    `¡Qué corazón tan grande tienes, ${name}! Usaste lo que aprendiste para ayudar y ganaste puntos de Sinergia.`,
    `¡Así se trabaja en equipo, ${name}! Cuando ayudamos a otros, toda la galaxia brilla más.`,
    `¡Bravo, ${name}! Descubriste cómo compartir tu aprendizaje con amabilidad.`,
  ]);
}

