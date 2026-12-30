/**
 * Warm, affectionate, natural everyday Spanish dialogues for Estrellita & el Capitán.
 * Short, simple, kid-friendly phrases — zero technical words or robotic phrasing.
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
    `¡Hola, ${name}! Qué alegría verte hoy.`,
    `¡Ya llegaste, ${name}! Vamos a jugar juntos.`,
    `¡Qué emoción saludarte, ${name}! ¿A dónde volamos hoy?`,
    `¡Qué gusto tenerte aquí, ${name}! Tu nave te estaba esperando.`,
  ]);
}

export function estrellitaAvatarTap(name: string): string {
  return pickVaried('tap', [
    `¡Choca esos cinco, ${name}!`,
    `¡Qué sonrisa tan bonita, ${name}!`,
    `¡Qué alegría jugar contigo, ${name}!`,
    `¡Me encanta volar contigo, ${name}!`,
  ]);
}

export function estrellitaCorrect(name: string, isFast: boolean): string {
  if (isFast) {
    return pickVaried('fastOk', [
      `¡Guau, ${name}! ¡Qué rápido lo hiciste!`,
      `¡Súper bien, ${name}! ¡Eso fue genial!`,
      `¡Bravo, ${name}! ¡Vas volando!`,
      `¡Qué mente tan brillante tienes, ${name}!`,
    ]);
  }
  return pickVaried('ok', [
    `¡Muy bien, ${name}! Lo lograste.`,
    `¡Bravo, ${name}! ¡Qué buena idea!`,
    `¡Excelente, ${name}! Me encantó.`,
    `¡Súper, ${name}! Sigamos jugando.`,
  ]);
}

export function estrellitaGolden(name: string): string {
  return pickVaried('golden', [
    `¡Yupi, ${name}! ¡Ahora tus estrellas valen el doble!`,
    `¡Qué racha tan increíble, ${name}! ¡Brillas muchísimo!`,
  ]);
}

export function estrellitaTutorIntro(name: string): string {
  return pickVaried('tutor', [
    `Con calma, ${name}. Lo miramos juntos, sin prisa.`,
    `No pasa nada, ${name}. Vamos a probar otra vez.`,
    `Qué bueno que lo intentaste, ${name}. Mira esta pista.`,
  ]);
}

export function estrellitaHesitation(name: string): string {
  return pickVaried('doubt', [
    `Tómate tu tiempo, ${name}. Aquí estoy contigo.`,
    `Sin prisa, ${name}. Te muestro una ayudita.`,
  ]);
}

export function captainRescueCall(name: string, _reason: string): string {
  return pickVaried('rescue', [
    `¡Oye, ${name}! Te recargué la nave para seguir jugando juntos.`,
    `¡Aquí estoy, ${name}! Respira suave y seguimos sin prisa.`,
  ]);
}

export function captainVictory(name: string, gotRaceBonus: boolean): string {
  if (gotRaceBonus) {
    return pickVaried('winBonus', [
      `¡Lo lograste, ${name}! ¡Te ganaste turbo para las carreras!`,
      `¡Bravo, ${name}! Tu nave ya tiene súper turbo.`,
    ]);
  }
  return pickVaried('win', [
    `¡Qué gran trabajo, ${name}! Ahora vamos a jugar.`,
    `¡Lo hiciste muy bien, ${name}!`,
  ]);
}

export function captainRetry(name: string): string {
  return pickVaried('retry', [
    `¡Buen intento, ${name}! Cuando quieras volvemos a probar.`,
    `Muy bien intentado, ${name}. ¡Tú puedes!`,
  ]);
}

export function estrellitaSocraticHint(name: string): string {
  return pickVaried('socratic', [
    `¡Buen intento, ${name}! ¿Y si miramos esta otra pieza?`,
    `¡Casi, ${name}! ¿Qué pasa si pruebas otra vez?`,
    `Me gusta que lo intentes, ${name}. Mira el dibujo.`,
  ]);
}

export function estrellitaEmotionAck(name: string, emotionLabel: string, needsCalm: boolean): string {
  if (needsCalm) {
    return `Gracias por contarme, ${name}. Respiremos despacito juntos antes de empezar.`;
  }
  return `Qué bonito que sientas ${emotionLabel.toLowerCase()}, ${name}. ¡Vamos a jugar!`;
}

export function estrellitaSocialPraise(name: string): string {
  return pickVaried('social', [
    `¡Qué buen corazón tienes, ${name}! Gracias por ayudar.`,
    `¡Así se hace, ${name}! Juntos todo es más bonito.`,
  ]);
}
