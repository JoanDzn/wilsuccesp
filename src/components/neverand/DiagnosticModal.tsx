'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, CheckCircle2, Check } from 'lucide-react';
import { NeverandLogo } from './NeverandLogo';
import { TactileCtaButton } from './VisualPrimitives';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PROFILE_OPTIONS = [
  {
    id: 'creator',
    title: 'Creador de contenido / YouTuber',
    desc: 'Quiero delegar edición de largo y corto formato para crecer más rápido.',
  },
  {
    id: 'founder',
    title: 'Fundador / Consultor / Infoproductor',
    desc: 'Busco convertir mi marca personal en un canal constante de clientes.',
  },
  {
    id: 'company',
    title: 'Marca o Empresa Digital',
    desc: 'Necesito consultoría, producción recurrente y estrategia orgánica.',
  },
];

const SERVICE_OPTIONS = [
  'Edición de contenido corto (Reels, TikTok, Shorts)',
  'Edición de contenido largo (YouTube, Podcast, VSL)',
  'Consultoría y mejora integral de marca',
  'Sistema completo (Marca + Largo + Corto)',
];

export function DiagnosticModal({ isOpen, onClose }: DiagnosticModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [profile, setProfile] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelUrl, setChannelUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const resetAndClose = () => {
    setStep(1);
    setProfile('');
    setSelectedServices([]);
    setName('');
    setEmail('');
    setChannelUrl('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="diagnostic-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-[560px] rounded-[28px] bg-[#111218] text-[#F5F6FA] border border-white/14 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <NeverandLogo variant="dark" size="sm" />
          <div className="flex items-center gap-3">
            {!submitted && (
              <span className="text-[12px] font-semibold text-[#A1A6B4] tabular-nums">
                Paso {step} de 3
              </span>
            )}
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Cerrar diagnóstico"
              className="w-8 h-8 rounded-full border border-white/12 bg-[#191B24] text-[#F5F6FA] hover:bg-[#2563EB] flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Barra de progreso azul */}
        {!submitted && (
          <div className="h-1 w-full bg-[#191B24]">
            <div
              className="h-full bg-[#2563EB] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-6 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/20 border border-[#60A5FA]/35 text-[#60A5FA] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3
                id="diagnostic-modal-title"
                className="mt-5 text-[24px] font-semibold tracking-[-0.03em] text-white"
              >
                ¡Recibimos tu diagnóstico, {name.split(' ')[0]}!
              </h3>
              <p className="mt-2.5 max-w-[400px] text-[14px] leading-[1.6] text-[#A1A6B4]">
                Nuestro equipo de estrategia y edición en Neverand Agency revisará tu marca y te
                escribirá a <strong className="text-white">{email}</strong> en menos de 24h con tu
                propuesta de sesión.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-7 rounded-xl bg-[#2563EB] text-white px-6 py-3 text-[14px] font-semibold hover:bg-[#3B82F6] transition-colors cursor-pointer"
              >
                Volver a Neverand Agency
              </button>
            </div>
          ) : step === 1 ? (
            <div>
              <h3
                id="diagnostic-modal-title"
                className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.035em] leading-tight text-white"
              >
                ¿Qué describe mejor tu proyecto hoy?
              </h3>
              <p className="mt-2 text-[14px] text-[#A1A6B4]">
                Así adaptamos la sesión estratégica a tu volumen de contenido y metas.
              </p>

              <div className="mt-6 space-y-3">
                {PROFILE_OPTIONS.map((opt) => {
                  const selected = profile === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setProfile(opt.id);
                        setStep(2);
                      }}
                      className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#3B82F6] bg-[#2563EB]/16'
                          : 'border-white/10 bg-[#171923] hover:border-[#60A5FA]/50 hover:bg-[#1C1F2B]'
                      }`}
                    >
                      <p className="text-[15px] font-semibold text-white">{opt.title}</p>
                      <p className="mt-0.5 text-[13px] text-[#A1A6B4]">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : step === 2 ? (
            <div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#A1A6B4] hover:text-white mb-3 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Atrás</span>
              </button>

              <h3
                id="diagnostic-modal-title"
                className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.035em] leading-tight text-white"
              >
                ¿Qué quieres delegar o mejorar con Neverand?
              </h3>
              <p className="mt-2 text-[14px] text-[#A1A6B4]">
                Puedes marcar una o varias áreas.
              </p>

              <div className="mt-5 space-y-2.5">
                {SERVICE_OPTIONS.map((service) => {
                  const checked = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                        checked
                          ? 'border-[#3B82F6] bg-[#2563EB]/16 text-white'
                          : 'border-white/10 bg-[#171923] text-[#F5F6FA] hover:border-white/25 hover:bg-[#1C1F2B]'
                      }`}
                    >
                      <span className="text-[14px] font-medium">{service}</span>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                            : 'bg-[#09090B] border-white/20'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <TactileCtaButton
                  size="lg"
                  className="w-full"
                  onClick={() => setStep(3)}
                >
                  Continuar al último paso
                </TactileCtaButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#A1A6B4] hover:text-white mb-3 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Atrás</span>
              </button>

              <h3
                id="diagnostic-modal-title"
                className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.035em] leading-tight text-white"
              >
                ¿Dónde te enviamos el diagnóstico?
              </h3>
              <p className="mt-2 text-[14px] text-[#A1A6B4]">
                Auditamos tu canal o marca antes de la llamada para ir directo al grano.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="nv-name"
                    className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#A1A6B4] mb-1.5"
                  >
                    Tu nombre o marca
                  </label>
                  <input
                    id="nv-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full rounded-xl border border-white/14 bg-[#171923] px-4 py-3 text-[14px] text-white placeholder:text-[#717787] focus:bg-[#09090B] focus:border-[#3B82F6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nv-email"
                    className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#A1A6B4] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="nv-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="carlos@tumarca.com"
                    className="w-full rounded-xl border border-white/14 bg-[#171923] px-4 py-3 text-[14px] text-white placeholder:text-[#717787] focus:bg-[#09090B] focus:border-[#3B82F6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nv-channel"
                    className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#A1A6B4] mb-1.5"
                  >
                    Instagram, YouTube o Web (opcional)
                  </label>
                  <input
                    id="nv-channel"
                    type="text"
                    value={channelUrl}
                    onChange={(e) => setChannelUrl(e.target.value)}
                    placeholder="@tumarca o youtube.com/@tucanal"
                    className="w-full rounded-xl border border-white/14 bg-[#171923] px-4 py-3 text-[14px] text-white placeholder:text-[#717787] focus:bg-[#09090B] focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="mt-6">
                <TactileCtaButton type="submit" size="lg" className="w-full">
                  Enviar y comprobar si encajo
                </TactileCtaButton>
                <p className="mt-3 text-center text-[12px] text-[#717787]">
                  Respuesta en menos de 24h · Sin compromiso
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
