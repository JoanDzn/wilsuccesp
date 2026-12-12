export type QualificationMarket = 'venezuela' | 'internacional';

export type QualificationObjective = 'consultoria' | 'dfy' | 'edicion_suelta';

export type QualificationRevenue =
  | 'under_1500'
  | '1500_4000'
  | '4000_10000'
  | 'over_10000';

export interface QualificationAnswers {
  fullName: string;
  profileUrl: string;
  market: QualificationMarket | '';
  objective: QualificationObjective | '';
  revenue: QualificationRevenue | '';
  contact: string;
  selectedPlanName?: string;
}

export type QualificationOutcome =
  | 'qualified_international'
  | 'qualified_local'
  | 'unqualified_editing'
  | 'unqualified_revenue';

export const REVENUE_LABELS: Record<QualificationRevenue, string> = {
  under_1500: 'Menos de $1,500 / mes',
  '1500_4000': 'Entre $1,500 y $4,000 / mes',
  '4000_10000': 'Entre $4,000 y $10,000 / mes',
  over_10000: 'Más de $10,000 / mes',
};

export const MARKET_LABELS: Record<QualificationMarket, string> = {
  venezuela: 'Negocio / Empresa en Venezuela',
  internacional: 'Marca Personal / Servicio Digital Internacional (EE. UU., Europa, Latam)',
};

export const OBJECTIVE_LABELS: Record<QualificationObjective, string> = {
  consultoria: 'Ordenar nuestra comunicación y dirigir a mi equipo interno (Consultoría / Dirección)',
  dfy: 'Delegar 100% la estrategia, guiones y edición (Done-For-You)',
  edicion_suelta: 'Solo busco edición de videos sueltos',
};

export function sanitizeField(value: string, maxLength: number): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}

export function isSafeHttpsUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Evalúa las respuestas del formulario según las 3 rutas de protección de agenda:
 * - Edición suelta -> Descalificación inmediata (Ruta 3a)
 * - Facturación < $1,500/mes -> No calificado aún (Ruta 3b)
 * - Internacional + > $4,000/mes -> Ruta 1 (Calificado Internacional)
 * - Venezuela + > $1,500/mes -> Ruta 2 (Calificado Local Venezuela)
 * - Internacional + $1,500–$4,000/mes -> Ruta 3b (No alcanza mínimo internacional)
 */
export function evaluateQualification(
  answers: Pick<QualificationAnswers, 'market' | 'objective' | 'revenue'>
): QualificationOutcome {
  if (answers.objective === 'edicion_suelta') {
    return 'unqualified_editing';
  }

  if (!answers.revenue || answers.revenue === 'under_1500') {
    return 'unqualified_revenue';
  }

  if (
    answers.market === 'internacional' &&
    (answers.revenue === '4000_10000' || answers.revenue === 'over_10000')
  ) {
    return 'qualified_international';
  }

  if (answers.market === 'venezuela') {
    return 'qualified_local';
  }

  return 'unqualified_revenue';
}

export function buildQualifiedLeadMessage(
  outcome: 'qualified_international' | 'qualified_local',
  answers: QualificationAnswers
): string {
  const tag =
    outcome === 'qualified_local'
      ? '[LEAD LOCAL CALIFICADO]'
      : '[LEAD INTERNACIONAL CALIFICADO]';

  const name = sanitizeField(answers.fullName, 100);
  const profile = sanitizeField(answers.profileUrl, 240);
  const contact = sanitizeField(answers.contact, 160);
  const market = answers.market ? MARKET_LABELS[answers.market] : 'No indicado';
  const objective = answers.objective ? OBJECTIVE_LABELS[answers.objective] : 'No indicado';
  const revenue = answers.revenue ? REVENUE_LABELS[answers.revenue] : 'No indicado';
  const planLine = answers.selectedPlanName
    ? ` · Plan de interés: ${sanitizeField(answers.selectedPlanName, 80)}`
    : '';

  return `${tag} Hola Neverand Agency, acabo de completar la aplicación${planLine}. Nombre: ${name} | Perfil: ${profile} | Mercado: ${market} | Objetivo: ${objective} | Facturación: ${revenue} | Contacto: ${contact}`;
}

export function buildCalendarUrlWithPrefill(
  baseCalendarUrl: string,
  answers: QualificationAnswers
): string | null {
  if (!isSafeHttpsUrl(baseCalendarUrl)) return null;
  try {
    const url = new URL(baseCalendarUrl.trim());
    const name = sanitizeField(answers.fullName, 100);
    const contact = sanitizeField(answers.contact, 160);
    if (name) url.searchParams.set('name', name);
    if (contact.includes('@')) url.searchParams.set('email', contact);
    return url.toString();
  } catch {
    return null;
  }
}
