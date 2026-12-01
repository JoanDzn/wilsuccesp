'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { MoveHorizontal, Plus, Link2, CheckCircle2, AlertCircle } from 'lucide-react';
import { NEVERAND_DATA } from '@/data/neverandData';
import { OrganicUnderline, VerifiedCheck } from './VisualPrimitives';

export function BeforeAfterSection() {
  const { step1 } = NEVERAND_DATA;
  const [selectedProfileId, setSelectedProfileId] = useState(step1.profiles[0].id);
  const [selectedChannelId, setSelectedChannelId] = useState(
    step1.profiles[0].channels[0].id
  );
  const [splitPos, setSplitPos] = useState(48);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeProfile =
    step1.profiles.find((p) => p.id === selectedProfileId) ?? step1.profiles[0];
  const activeChannel =
    activeProfile.channels.find((c) => c.id === selectedChannelId) ??
    activeProfile.channels[0];

  const handleSelectProfile = (profileId: string) => {
    setSelectedProfileId(profileId);
    const nextProfile = step1.profiles.find((p) => p.id === profileId);
    if (nextProfile && nextProfile.channels.length > 0) {
      setSelectedChannelId(nextProfile.channels[0].id);
    }
    setSplitPos(48);
  };

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.max(8, Math.min(92, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="transformacion"
      className="bg-[#09090B] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-[600px]">
            <span className="nv-section-pill">{step1.badge}</span>

            <h2 className="mt-6 text-[34px] sm:text-[46px] lg:text-[52px] font-semibold tracking-[-0.045em] leading-[1.04] text-[#F5F6FA]">
              {step1.titleLine1}
              <br />
              {step1.titleLine2}{' '}
              <span className="relative inline-block pb-1.5">
                {step1.titleUnderline}
                <span className="absolute left-0 right-0 -bottom-1">
                  <OrganicUnderline />
                </span>
              </span>
            </h2>

            <ul className="mt-6 space-y-2.5 text-[15px] sm:text-[16px] leading-[1.45] text-[#A1A6B4]">
              {step1.bullets.map((bullet) => (
                <li key={bullet.bold} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0"
                  />
                  <span>
                    <strong className="font-semibold text-[#F5F6FA]">{bullet.bold}</strong>{' '}
                    <span className="text-[#60A5FA] font-semibold">→</span> {bullet.rest}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Selector de creadores reales en una sola fila */}
          <div className="flex flex-col lg:items-end gap-2.5 shrink-0">
            <span className="text-[12px] font-medium text-[#717787] tracking-[-0.01em]">
              Elige un creador real
            </span>
            <div
              role="tablist"
              aria-label="Seleccionar creador para comparar antes y después"
              className="flex items-center gap-2 sm:gap-2.5 flex-nowrap overflow-x-auto no-scrollbar py-1"
            >
              {step1.profiles.map((profile) => {
                const isSelected = profile.id === activeProfile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Ver transformación de ${profile.name}`}
                    onClick={() => handleSelectProfile(profile.id)}
                    className={`relative w-[54px] h-[54px] sm:w-[60px] sm:h-[60px] shrink-0 rounded-[15px] overflow-hidden transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-[#3B82F6] ring-offset-2 ring-offset-[#09090B] scale-[1.03]'
                        : 'opacity-65 grayscale hover:grayscale-0 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </button>
                );
              })}

              <a
                href="#servicios"
                className="w-[54px] h-[54px] sm:w-[60px] sm:h-[60px] shrink-0 rounded-[15px] flex flex-col items-center justify-center text-white text-[10px] font-semibold leading-tight text-center px-1 border border-[#93C5FD]/30 transition-transform hover:scale-[1.03]"
                style={{
                  background:
                    'radial-gradient(120% 160% at 50% 0%, #3B82F6 0%, #2563EB 50%, #1E3A8A 100%)',
                }}
              >
                <Plus className="w-4 h-4 mb-0.5" />
                <span>Servicios</span>
              </a>
            </div>
          </div>
        </div>

        {/* Barra de pestañas de canal + pista de arrastre */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Canales de comparación"
            className="inline-flex items-center gap-1 rounded-full bg-[#111218] p-1 border border-white/10 self-start overflow-x-auto max-w-full"
          >
            {activeProfile.channels.map((channel) => {
              const active = channel.id === activeChannel.id;
              return (
                <button
                  key={channel.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedChannelId(channel.id)}
                  className={`px-4 py-1.5 rounded-full text-[13px] sm:text-[14px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-[0_4px_14px_rgba(37,99,235,0.4)]'
                      : 'text-[#A1A6B4] hover:text-[#F5F6FA]'
                  }`}
                >
                  {channel.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[#A1A6B4]">
            <MoveHorizontal className="w-4 h-4 text-[#60A5FA]" />
            <span>Arrastra para comparar</span>
          </div>
        </div>

        {/* Marco estilo navegador con Comparador Interactivo Antes / Después */}
        <div className="mt-4 rounded-[26px] border border-white/14 bg-[#111218] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-6 h-11 bg-[#111218] border-b border-white/8">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#191B24] border border-white/8 px-4 py-1 text-[12px] font-medium text-[#A1A6B4] truncate max-w-[240px] sm:max-w-[360px]">
              <Link2 className="w-3 h-3 shrink-0 text-[#60A5FA]" />
              <span className="truncate">{activeChannel.url}</span>
            </div>
            <span className="text-[11px] font-semibold text-[#60A5FA] hidden sm:inline">
              {activeProfile.niche}
            </span>
          </div>

          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative select-none touch-none cursor-ew-resize min-h-[520px] sm:min-h-[540px] bg-[#0B0F1A] overflow-hidden"
          >
            {/* CAPA BASE: DESPUÉS (NEVERAND — azul noche profundo) */}
            <div className="absolute inset-0 bg-[#0B0F1A] text-[#F5F6FA] p-5 sm:p-9 flex flex-col justify-between">
              <div className="flex items-center justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] border border-[#60A5FA]/35 px-3.5 py-1 text-[12px] font-semibold text-white shadow">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                  {activeChannel.after.badge}
                </span>
              </div>

              <div className="max-w-[820px] mx-auto w-full my-auto py-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[3px] bg-gradient-to-tr from-[#1D4ED8] via-[#3B82F6] to-[#38BDF8] shrink-0">
                    <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#0B0F1A]">
                      <Image
                        src={activeProfile.avatar}
                        alt={activeProfile.name}
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.03em] text-white">
                        {activeProfile.handle.replace('@', '')}
                      </span>
                      <VerifiedCheck tone="blue" className="w-5 h-5" />
                      <span className="rounded-full bg-[#2563EB]/25 border border-[#60A5FA]/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#93C5FD]">
                        {activeChannel.after.statsLabel}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-[13px] text-white/80 tabular-nums">
                      <span>
                        <strong className="text-white font-semibold">
                          {activeChannel.after.followers}
                        </strong>
                      </span>
                      <span className="text-white/40">·</span>
                      <span>{activeChannel.after.following}</span>
                    </div>

                    <p className="mt-2.5 text-[14px] font-semibold text-white">
                      {activeChannel.after.bioTitle}
                    </p>
                    {activeChannel.after.bioLines.map((line) => (
                      <p key={line} className="text-[13px] text-[#A1A6B4] leading-snug mt-0.5">
                        {line}
                      </p>
                    ))}
                    <p className="mt-1.5 text-[13px] font-medium text-[#60A5FA]">
                      {activeChannel.after.linkText}
                    </p>
                  </div>
                </div>

                {/* Cuadrícula de piezas reales (Después) */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {activeChannel.after.thumbnails.map((thumb, idx) => (
                    <div
                      key={thumb.title}
                      className={`relative aspect-[16/10] rounded-xl overflow-hidden border border-white/12 bg-[#111218] ${
                        idx === 2 ? 'hidden sm:block' : ''
                      }`}
                    >
                      <Image
                        src={thumb.image}
                        alt={thumb.title}
                        fill
                        sizes="280px"
                        className="object-cover object-center brightness-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      <span className="absolute top-2 right-2 rounded-md bg-[#2563EB] px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-white tabular-nums">
                        {thumb.views}
                      </span>
                      <p className="absolute bottom-2 left-2.5 right-2.5 text-[11px] sm:text-[12px] font-semibold leading-tight text-white line-clamp-2">
                        {thumb.title}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeChannel.after.wins.map((win) => (
                    <span
                      key={win}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/15 border border-[#60A5FA]/25 px-3 py-1 text-[11px] sm:text-[12px] text-[#93C5FD]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{win}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CAPA RECORTADA: ANTES */}
            <div
              style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              className="absolute inset-0 bg-[#181920] text-[#D4D4D8] p-5 sm:p-9 flex flex-col justify-between"
            >
              <div className="flex items-center justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6FA] text-[#09090B] px-3.5 py-1 text-[12px] font-semibold shadow">
                  {activeChannel.before.badge}
                </span>
              </div>

              <div className="max-w-[820px] mx-auto w-full my-auto py-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-white/15 grayscale opacity-75 shrink-0">
                    <Image
                      src={activeProfile.avatar}
                      alt={`${activeProfile.name} antes`}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-white/75">
                        {activeProfile.handle.replace('@', '')}
                      </span>
                      <span className="rounded-full bg-white/8 border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#A1A6B4]">
                        {activeChannel.before.statsLabel}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-[13px] text-white/55 tabular-nums">
                      <span>{activeChannel.before.followers}</span>
                      <span className="text-white/25">·</span>
                      <span>{activeChannel.before.following}</span>
                    </div>

                    <p className="mt-2.5 text-[14px] font-medium text-white/75">
                      {activeChannel.before.bioTitle}
                    </p>
                    {activeChannel.before.bioLines.map((line) => (
                      <p key={line} className="text-[13px] text-white/45 leading-snug mt-0.5">
                        {line}
                      </p>
                    ))}
                    <p className="mt-1.5 text-[13px] text-white/40 underline decoration-white/25">
                      {activeChannel.before.linkText}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {activeChannel.before.thumbnails.map((thumb, idx) => (
                    <div
                      key={thumb.title}
                      className={`relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10 p-3 flex flex-col justify-between ${
                        idx === 2 ? 'hidden sm:flex' : ''
                      } ${
                        thumb.tone === 'busy'
                          ? 'bg-[#26252B]'
                          : thumb.tone === 'flat'
                            ? 'bg-[#20222A]'
                            : 'bg-[#1D1E24]'
                      }`}
                    >
                      <span className="self-end rounded bg-black/40 px-1.5 py-0.5 text-[10px] text-white/55 tabular-nums">
                        {thumb.views}
                      </span>
                      <p className="text-[11px] sm:text-[12px] font-medium text-white/60 leading-tight">
                        {thumb.title}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeChannel.before.issues.map((issue) => (
                    <span
                      key={issue}
                      className="inline-flex items-center gap-1.5 rounded-full bg-red-500/12 border border-red-400/28 px-3 py-1 text-[11px] sm:text-[12px] text-[#FCA5A5]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{issue}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Línea divisoria vertical + Tirador circular azul/negro */}
            <div
              aria-hidden="true"
              style={{ left: `${splitPos}%` }}
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#60A5FA] shadow-[0_0_18px_rgba(37,99,235,0.8)] -translate-x-1/2 z-20"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#2563EB] text-white border-2 border-[#F5F6FA] shadow-xl flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            <input
              type="range"
              min={8}
              max={92}
              value={Math.round(splitPos)}
              onChange={(e) => setSplitPos(Number(e.target.value))}
              aria-label="Comparar Antes y Después de la marca"
              className="sr-only"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
