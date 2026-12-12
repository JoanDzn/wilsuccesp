'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  Check,
  Info,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  QUALIFICATION_CONFIG,
  getWhatsAppUrl,
} from '@/data/neverandData';
import {
  MARKET_LABELS,
  OBJECTIVE_LABELS,
  REVENUE_LABELS,
  buildCalendarUrlWithPrefill,
  buildQualifiedLeadMessage,
  evaluateQualification,
  isSafeHttpsUrl,
  sanitizeField,
  type QualificationAnswers,
  type QualificationMarket,
  type QualificationObjective,
  type QualificationOutcome,
  type QualificationRevenue,
} from '@/lib/qualification';

const MODAL_EASE = [0.16, 1, 0.3, 1] as const;
const TOTAL_STEPS = 5;

const MARKET_OPTIONS: { id: QualificationMarket; label: string; hint: string }[] = [
  {
    id: 'venezuela',
    label: MARKET_LABELS.venezuela,
    hint: 'Consultoría comercial, dirección creativa y guiones para equipo interno.',
  },
  {
    id: 'internacional',
    label: MARKET_LABELS.internacional,
    hint: 'Ecosistema Done-For-You de YouTube, short-form y embudo orgánico.',
  },
];

const OBJECTIVE_OPTIONS: { id: QualificationObjective; label: string }[] = [
  { id: 'consultoria', label: OBJECTIVE_LABELS.consultoria },
  { id: 'dfy', label: OBJECTIVE_LABELS.dfy },
  { id: 'edicion_suelta', label: OBJECTIVE_LABELS.edicion_suelta },
];

const REVENUE_OPTIONS: { id: QualificationRevenue; label: string }[] = [
  { id: 'under_1500', label: REVENUE_LABELS.under_1500 },
  { id: '1500_4000', label: REVENUE_LABELS['1500_4000'] },
  { id: '4000_10000', label: REVENUE_LABELS['4000_10000'] },
  { id: 'over_10000', label: REVENUE_LABELS.over_10000 },
];

export interface QualificationModalProps {
  open: boolean;
  initialMarket: QualificationMarket;
  planName: string;
  onClose: () => void;
}

export function QualificationModal({
  open,
  initialMarket,
  planName,
  onClose,
}: QualificationModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <QualificationModalBody
          key={`${initialMarket}-${planName}`}
          initialMarket={initialMarket}
          planName={planName}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

interface QualificationModalBodyProps {
  initialMarket: QualificationMarket;
  planName: string;
  onClose: () => void;
}

function QualificationModalBody({
  initialMarket,
  planName,
  onClose,
}: QualificationModalBodyProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<QualificationOutcome | null>(null);
  const [answers, setAnswers] = useState<QualificationAnswers>({
    fullName: '',
    profileUrl: '',
    market: initialMarket,
    objective: '',
    revenue: '',
    contact: '',
    selectedPlanName: planName,
  });

  // Bloquea scroll del fondo y permite cerrar con Escape
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleNext = useCallback(() => {
    setError(null);

    if (step === 1) {
      const cleanName = sanitizeField(answers.fullName, 100);
      const cleanProfile = sanitizeField(answers.profileUrl, 240);
      if (cleanName.length < 2) {
        setError('Escribe tu nombre completo para continuar.');
        return;
      }
      if (cleanProfile.length < 2) {
        setError('Incluye tu enlace o @usuario de Instagram o YouTube.');
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!answers.market) {
        setError('Selecciona el mercado donde operas principalmente.');
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (!answers.objective) {
        setError('Selecciona tu objetivo principal.');
        return;
      }
      if (answers.objective === 'edicion_suelta') {
        setOutcome('unqualified_editing');
        return;
      }
      setStep(4);
      return;
    }

    if (step === 4) {
      if (!answers.revenue) {
        setError('Selecciona tu rango de facturación mensual actual.');
        return;
      }
      setStep(5);
      return;
    }

    if (step === 5) {
      const cleanContact = sanitizeField(answers.contact, 160);
      if (cleanContact.length < 5) {
        setError('Indica un WhatsApp (con código de país) o correo válido para confirmación.');
        return;
      }
      const nextAnswers: QualificationAnswers = {
        ...answers,
        fullName: sanitizeField(answers.fullName, 100),
        profileUrl: sanitizeField(answers.profileUrl, 240),
        contact: cleanContact,
      };
      setAnswers(nextAnswers);
      setOutcome(evaluateQualification(nextAnswers));
    }
  }, [step, answers]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleNext();
  };

  // URLs de salida validadas y seguras para cada ruta
  const intlCalendarHref = buildCalendarUrlWithPrefill(
    QUALIFICATION_CONFIG.internationalCalendarUrl,
    answers
  );
  const localCalendarHref = buildCalendarUrlWithPrefill(
    QUALIFICATION_CONFIG.localCalendarUrl,
    answers
  );
  const freeResourceHref = isSafeHttpsUrl(QUALIFICATION_CONFIG.freeResourceUrl)
    ? QUALIFICATION_CONFIG.freeResourceUrl
    : 'https://instagram.com/neverandagency';

  const qualifiedIntlHref =
    intlCalendarHref ??
    getWhatsAppUrl(buildQualifiedLeadMessage('qualified_international', answers));

  const qualifiedLocalHref =
    localCalendarHref ??
    getWhatsAppUrl(buildQualifiedLeadMessage('qualified_local', answers));

  // Si hay calendario externo real configurado, redirige automáticamente en Ruta 1 y Ruta 2
  useEffect(() => {
    if (!outcome) return;
    const autoRedirectUrl =
      outcome === 'qualified_international'
        ? intlCalendarHref
        : outcome === 'qualified_local'
          ? localCalendarHref
          : null;
    if (!autoRedirectUrl) return;

    const timer = window.setTimeout(() => {
      window.location.assign(autoRedirectUrl);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [outcome, intlCalendarHref, localCalendarHref]);

  const progressPct = outcome ? 100 : (step / TOTAL_STEPS) * 100;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="nv-qual-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1324]/55 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
    >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: MODAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[560px] rounded-[26px] bg-[var(--nv-card)] border border-[var(--nv-line)] shadow-[0_32px_80px_-24px_rgba(12,19,36,0.35)] overflow-hidden my-auto"
          >
            {/* Barra de progreso superior */}
            <div className="h-1 w-full bg-[var(--nv-bg-studio)]">
              <div
                className="h-full bg-[#1B64F2] transition-[width] duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="p-6 sm:p-8">
              {/* Cabecera del modal */}
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center rounded-full bg-[var(--nv-bg-studio)] border border-[var(--nv-line)] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--nv-accent)]">
                    {planName}
                  </span>
                  {!outcome && (
                    <p className="mt-2 text-[12px] font-medium text-[var(--nv-ink-3)] tabular-nums">
                      Paso {step} de {TOTAL_STEPS} · Evaluación rápida
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar formulario de aplicación"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--nv-line)] bg-[var(--nv-bg)] hover:bg-[var(--nv-bg-studio)] text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Contenido: Formulario paso a paso o Pantalla de resultado */}
              {!outcome ? (
                <form onSubmit={handleFormSubmit} className="mt-6" noValidate>
                  {step === 1 && (
                    <div>
                      <h3
                        id="nv-qual-title"
                        className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        Nombre completo y enlace a tu Instagram o canal de YouTube principal
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.55] text-[var(--nv-ink-2)]">
                        Nos sirve para auditar tu punto de partida antes de la llamada.
                      </p>

                      <div className="mt-5 space-y-3.5">
                        <div>
                          <label
                            htmlFor="nv-qual-name"
                            className="block text-[12.5px] font-medium text-[var(--nv-ink-soft)] mb-1.5"
                          >
                            Nombre completo
                          </label>
                          <input
                            id="nv-qual-name"
                            type="text"
                            autoFocus
                            required
                            maxLength={100}
                            value={answers.fullName}
                            onChange={(e) =>
                              setAnswers((prev) => ({ ...prev, fullName: e.target.value }))
                            }
                            placeholder="Ej. Carlos Mendoza"
                            className="w-full rounded-[14px] border border-[var(--nv-line-strong)] bg-[var(--nv-bg)] px-4 py-3 text-[14.5px] text-[var(--nv-ink)] placeholder:text-[var(--nv-ink-3)] focus:border-[#1B64F2] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="nv-qual-profile"
                            className="block text-[12.5px] font-medium text-[var(--nv-ink-soft)] mb-1.5"
                          >
                            Instagram o canal de YouTube principal
                          </label>
                          <input
                            id="nv-qual-profile"
                            type="text"
                            required
                            maxLength={240}
                            value={answers.profileUrl}
                            onChange={(e) =>
                              setAnswers((prev) => ({ ...prev, profileUrl: e.target.value }))
                            }
                            placeholder="Ej. @tuusuario o https://youtube.com/@tucanal"
                            className="w-full rounded-[14px] border border-[var(--nv-line-strong)] bg-[var(--nv-bg)] px-4 py-3 text-[14.5px] text-[var(--nv-ink)] placeholder:text-[var(--nv-ink-3)] focus:border-[#1B64F2] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3
                        id="nv-qual-title"
                        className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        ¿En qué mercado operas principalmente?
                      </h3>
                      <div className="mt-5 space-y-2.5" role="radiogroup" aria-labelledby="nv-qual-title">
                        {MARKET_OPTIONS.map((opt) => {
                          const selected = answers.market === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => {
                                setError(null);
                                setAnswers((prev) => ({ ...prev, market: opt.id }));
                              }}
                              className={`w-full text-left rounded-[16px] p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                                selected
                                  ? 'border-[#1B64F2] bg-[#1B64F2]/[0.05] shadow-[0_6px_18px_-10px_rgba(27,100,242,0.35)]'
                                  : 'border-[var(--nv-line)] bg-[var(--nv-bg)] hover:border-[var(--nv-line-strong)]'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                  selected
                                    ? 'border-[#1B64F2] bg-[#1B64F2] text-white'
                                    : 'border-[var(--nv-line-strong)] bg-white'
                                }`}
                              >
                                {selected && <Check className="w-3 h-3" strokeWidth={3} />}
                              </span>
                              <span>
                                <span className="block text-[14.5px] font-semibold text-[var(--nv-ink)] leading-[1.35]">
                                  {opt.label}
                                </span>
                                <span className="mt-1 block text-[12.5px] leading-[1.45] text-[var(--nv-ink-2)]">
                                  {opt.hint}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h3
                        id="nv-qual-title"
                        className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        ¿Cuál es tu objetivo principal hoy con el contenido?
                      </h3>
                      <div className="mt-5 space-y-2.5" role="radiogroup" aria-labelledby="nv-qual-title">
                        {OBJECTIVE_OPTIONS.map((opt) => {
                          const selected = answers.objective === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => {
                                setError(null);
                                setAnswers((prev) => ({ ...prev, objective: opt.id }));
                              }}
                              className={`w-full text-left rounded-[16px] p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                                selected
                                  ? 'border-[#1B64F2] bg-[#1B64F2]/[0.05] shadow-[0_6px_18px_-10px_rgba(27,100,242,0.35)]'
                                  : 'border-[var(--nv-line)] bg-[var(--nv-bg)] hover:border-[var(--nv-line-strong)]'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                  selected
                                    ? 'border-[#1B64F2] bg-[#1B64F2] text-white'
                                    : 'border-[var(--nv-line-strong)] bg-white'
                                }`}
                              >
                                {selected && <Check className="w-3 h-3" strokeWidth={3} />}
                              </span>
                              <span className="text-[14px] font-medium leading-[1.45] text-[var(--nv-ink)]">
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <h3
                        id="nv-qual-title"
                        className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        Para asegurar que el retorno de inversión tenga sentido para ambos, ¿en qué rango de facturación mensual se encuentra tu negocio actualmente?
                      </h3>
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="radiogroup" aria-labelledby="nv-qual-title">
                        {REVENUE_OPTIONS.map((opt) => {
                          const selected = answers.revenue === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => {
                                setError(null);
                                setAnswers((prev) => ({ ...prev, revenue: opt.id }));
                              }}
                              className={`w-full text-left rounded-[15px] p-3.5 border transition-all cursor-pointer flex items-center gap-2.5 ${
                                selected
                                  ? 'border-[#1B64F2] bg-[#1B64F2]/[0.05] shadow-[0_6px_18px_-10px_rgba(27,100,242,0.35)]'
                                  : 'border-[var(--nv-line)] bg-[var(--nv-bg)] hover:border-[var(--nv-line-strong)]'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                  selected
                                    ? 'border-[#1B64F2] bg-[#1B64F2] text-white'
                                    : 'border-[var(--nv-line-strong)] bg-white'
                                }`}
                              >
                                {selected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                              </span>
                              <span className="text-[13.5px] font-medium text-[var(--nv-ink)] tabular-nums">
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div>
                      <h3
                        id="nv-qual-title"
                        className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        WhatsApp o Correo de contacto
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.55] text-[var(--nv-ink-2)]">
                        Lo usaremos únicamente para confirmar tu evaluación y coordinar el siguiente paso.
                      </p>

                      <div className="mt-5">
                        <label
                          htmlFor="nv-qual-contact"
                          className="block text-[12.5px] font-medium text-[var(--nv-ink-soft)] mb-1.5"
                        >
                          WhatsApp (con código de país) o correo electrónico
                        </label>
                        <input
                          id="nv-qual-contact"
                          type="text"
                          autoFocus
                          required
                          maxLength={160}
                          value={answers.contact}
                          onChange={(e) =>
                            setAnswers((prev) => ({ ...prev, contact: e.target.value }))
                          }
                          placeholder="Ej. +58 412 123 4567 o tu@correo.com"
                          className="w-full rounded-[14px] border border-[var(--nv-line-strong)] bg-[var(--nv-bg)] px-4 py-3 text-[14.5px] text-[var(--nv-ink)] placeholder:text-[var(--nv-ink-3)] focus:border-[#1B64F2] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="mt-3.5 text-[13px] font-medium text-[var(--nv-danger)]">
                      {error}
                    </p>
                  )}

                  <div className="mt-7 flex items-center justify-between gap-3 pt-4 border-t border-[var(--nv-line)]">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setStep((prev) => Math.max(1, prev - 1));
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13.5px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] hover:bg-[var(--nv-bg-studio)] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Atrás</span>
                      </button>
                    ) : (
                      <span className="text-[12px] text-[var(--nv-ink-3)]">
                        Toma menos de 45 segundos
                      </span>
                    )}

                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-6 py-2.5 text-[14px] font-medium tracking-[-0.01em] shadow-[0_8px_22px_-8px_rgba(27,100,242,0.5)] transition-colors cursor-pointer"
                    >
                      <span>{step === TOTAL_STEPS ? 'Enviar aplicación' : 'Continuar'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-6" data-qualification-outcome={outcome}>
                  {/* RUTA 1: Calificado Internacional (Internacional + > $4,000/mes) */}
                  {outcome === 'qualified_international' && (
                    <div>
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#1B64F2]/12 text-[#1B64F2]">
                        <CalendarCheck2 className="w-5 h-5" />
                      </span>
                      <h3
                        id="nv-qual-title"
                        className="mt-4 text-[22px] font-bold tracking-[-0.025em] leading-[1.2] text-[var(--nv-ink)]"
                      >
                        Tu perfil califica para una llamada estratégica (15–20 min).
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--nv-ink-2)]">
                        {intlCalendarHref
                          ? 'Te estamos redirigiendo automáticamente al calendario para elegir horario. También puedes abrirlo ahora mismo:'
                          : 'Hemos precalificado tu perfil internacional. Pulsa abajo para confirmar tu horario de llamada estratégica por canal directo:'}
                      </p>

                      <div className="mt-5 rounded-2xl bg-[var(--nv-bg-studio)] border border-[var(--nv-line)] p-4 text-[12.5px] text-[var(--nv-ink-2)] space-y-1">
                        <p>
                          <strong className="text-[var(--nv-ink)]">Perfil:</strong> {answers.fullName} ({answers.profileUrl})
                        </p>
                        <p>
                          <strong className="text-[var(--nv-ink)]">Facturación:</strong>{' '}
                          {answers.revenue ? REVENUE_LABELS[answers.revenue] : ''}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                        <a
                          href={qualifiedIntlHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-6 py-3 text-[14px] font-medium shadow-[0_10px_26px_-8px_rgba(27,100,242,0.5)] transition-colors"
                        >
                          <span>
                            {intlCalendarHref
                              ? 'Ir al calendario estratégico'
                              : 'Agendar llamada estratégica'}
                          </span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <button
                          type="button"
                          onClick={onClose}
                          className="w-full sm:w-auto rounded-full px-5 py-3 text-[13.5px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] hover:bg-[var(--nv-bg-studio)] transition-colors cursor-pointer"
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  )}

                  {/* RUTA 2: Calificado Local Venezuela (Venezuela + > $1,500/mes) */}
                  {outcome === 'qualified_local' && (
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#1B64F2]/12 text-[#1B64F2]">
                          <MessageCircle className="w-5 h-5" />
                        </span>
                        <span className="rounded-full bg-[#1B64F2]/10 border border-[#1B64F2]/25 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--nv-accent)]">
                          [LEAD LOCAL CALIFICADO]
                        </span>
                      </div>

                      <h3
                        id="nv-qual-title"
                        className="mt-4 text-[22px] font-bold tracking-[-0.025em] leading-[1.2] text-[var(--nv-ink)]"
                      >
                        Tu empresa califica para diagnóstico comercial en Venezuela.
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--nv-ink-2)]">
                        {localCalendarHref
                          ? 'Te redirigimos a nuestro calendario de diagnóstico local. También puedes entrar directo aquí:'
                          : 'Abre el chat directo en WhatsApp con tu ficha precalificada para coordinar el diagnóstico de tu empresa:'}
                      </p>

                      <div className="mt-5 rounded-2xl bg-[var(--nv-bg-studio)] border border-[var(--nv-line)] p-4 text-[12.5px] text-[var(--nv-ink-2)] space-y-1">
                        <p>
                          <strong className="text-[var(--nv-ink)]">Empresa / Perfil:</strong> {answers.fullName} ({answers.profileUrl})
                        </p>
                        <p>
                          <strong className="text-[var(--nv-ink)]">Facturación:</strong>{' '}
                          {answers.revenue ? REVENUE_LABELS[answers.revenue] : ''}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                        <a
                          href={qualifiedLocalHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-6 py-3 text-[14px] font-medium shadow-[0_10px_26px_-8px_rgba(27,100,242,0.5)] transition-colors"
                        >
                          <span>
                            {localCalendarHref
                              ? 'Agendar diagnóstico local'
                              : 'Abrir WhatsApp [LEAD LOCAL CALIFICADO]'}
                          </span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <button
                          type="button"
                          onClick={onClose}
                          className="w-full sm:w-auto rounded-full px-5 py-3 text-[13.5px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] hover:bg-[var(--nv-bg-studio)] transition-colors cursor-pointer"
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  )}

                  {/* RUTA 3A: Descalificación amable — Solo edición de videos sueltos */}
                  {outcome === 'unqualified_editing' && (
                    <div>
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[var(--nv-bg-studio)] border border-[var(--nv-line)] text-[var(--nv-ink-2)]">
                        <Info className="w-5 h-5" />
                      </span>
                      <h3
                        id="nv-qual-title"
                        className="mt-4 text-[21px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        Gracias por tu interés en Neverand.
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--nv-ink-2)]">
                        En Neverand no vendemos edición aislada sin sistema estratégico. Te invitamos a seguir nuestro contenido gratuito mientras escalas tu estructura.
                      </p>

                      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                        <a
                          href={freeResourceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--nv-ink)] hover:bg-[#1F2937] text-white px-6 py-3 text-[14px] font-medium transition-colors"
                        >
                          <span>{QUALIFICATION_CONFIG.freeResourceLabel}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <button
                          type="button"
                          onClick={onClose}
                          className="w-full sm:w-auto rounded-full px-5 py-3 text-[13.5px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] hover:bg-[var(--nv-bg-studio)] transition-colors cursor-pointer"
                        >
                          Volver a la página
                        </button>
                      </div>
                    </div>
                  )}

                  {/* RUTA 3B: No calificado aún por facturación (sin calendario) */}
                  {outcome === 'unqualified_revenue' && (
                    <div>
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[var(--nv-bg-studio)] border border-[var(--nv-line)] text-[var(--nv-ink-2)]">
                        <Info className="w-5 h-5" />
                      </span>
                      <h3
                        id="nv-qual-title"
                        className="mt-4 text-[21px] font-bold tracking-[-0.025em] leading-[1.25] text-[var(--nv-ink)]"
                      >
                        Gracias por aplicar.
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--nv-ink-2)]">
                        Por el momento nuestros sistemas requieren una base de facturación mayor para garantizar rentabilidad. Mientras tanto, revisa nuestra guía y contenido gratuito para seguir escalando tu negocio.
                      </p>

                      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                        <a
                          href={freeResourceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--nv-ink)] hover:bg-[#1F2937] text-white px-6 py-3 text-[14px] font-medium transition-colors"
                        >
                          <span>{QUALIFICATION_CONFIG.freeResourceLabel}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <button
                          type="button"
                          onClick={onClose}
                          className="w-full sm:w-auto rounded-full px-5 py-3 text-[13.5px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] hover:bg-[var(--nv-bg-studio)] transition-colors cursor-pointer"
                        >
                          Volver a la página
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
    </motion.div>
  );
}
