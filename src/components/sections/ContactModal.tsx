'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Mail, MapPin, Sparkles, X } from 'lucide-react';

interface ContactModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const ContactSection: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      if (onClose) onClose();
    }, 2800);
  };

  const formContent = (
    <div className="w-full">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 rounded-full bg-[#2D726D]/20 text-[#49b5ae] mx-auto flex items-center justify-center mb-6 border border-[#2D726D]/40 shadow-[0_0_25px_-5px_rgba(45,114,109,0.5)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-[#F4F1EA] mb-2">¡Mensaje enviado con éxito!</h3>
          <p className="text-[#a1a3a8] text-sm max-w-md mx-auto">
            Gracias por ponerte en contacto. Wilson revisará tu proyecto o solicitud creativa y se
            comunicará contigo a la brevedad.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs uppercase tracking-widest text-[#a1a3a8] font-semibold mb-2"
              >
                Nombre o Empresa
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej. Sarah Vance - PerkUp"
                className="w-full px-4 py-3 rounded-2xl bg-[#121317] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#6b6e78] focus-visible:outline-2 focus-visible:outline-[#49b5ae] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs uppercase tracking-widest text-[#a1a3a8] font-semibold mb-2"
              >
                Correo Electrónico
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="ejemplo@empresa.com"
                className="w-full px-4 py-3 rounded-2xl bg-[#121317] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#6b6e78] focus-visible:outline-2 focus-visible:outline-[#49b5ae] transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs uppercase tracking-widest text-[#a1a3a8] font-semibold mb-2"
            >
              Detalles del Proyecto o Consulta
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Describe el proyecto audiovisual, estilo de edición deseado, fechas estimadas o requerimientos de diseño..."
              className="w-full px-4 py-3 rounded-2xl bg-[#121317] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#6b6e78] focus-visible:outline-2 focus-visible:outline-[#49b5ae] transition-colors resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#6b6e78]">
              Respuesta en menos de 24h • 100% Confidencial
            </span>
            <Button
              type="submit"
              size="lg"
              variant="primary"
              icon={<Send className="w-4 h-4" />}
              className="w-full sm:w-auto"
            >
              Enviar Mensaje
            </Button>
          </div>
        </form>
      )}
    </div>
  );

  return (
    <>
      {/* Sección principal en página #contact */}
      <section id="contact" className="py-20 sm:py-28 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card padding="lg" borderGlow={true} className="border border-white/15 bg-[#16171c]/90">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <span className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-3">
                  Iniciemos una conversación
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F1EA] mb-4">
                  Construyamos algo memorable
                </h2>
                <p className="text-sm sm:text-base text-[#a1a3a8] leading-relaxed mb-8">
                  ¿Tienes en mente una producción audiovisual comercial, la edición cinematográfica
                  de una campaña o una consultoría de diseño visual? Hablemos.
                </p>

                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-[#F4F1EA]">
                    <div className="w-10 h-10 rounded-xl bg-[#2D726D]/20 text-[#49b5ae] flex items-center justify-center border border-[#2D726D]/30">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#a1a3a8]">Correo directo</div>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                        className="font-bold hover:text-[#e2a868] transition-colors"
                      >
                        {PORTFOLIO_DATA.personal.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[#F4F1EA]">
                    <div className="w-10 h-10 rounded-xl bg-[#e2a868]/20 text-[#e2a868] flex items-center justify-center border border-[#e2a868]/30">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#a1a3a8]">Disponibilidad</div>
                      <div className="font-bold">Remoto / Global • Consultoría inmediata</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">{formContent}</div>
            </div>
          </Card>
        </div>
      </section>

      {/* Modal flotante opcional (cuando es activado desde el Header) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#1a1b20] border border-white/15 p-6 sm:p-8 lg:p-10 text-[#F4F1EA] shadow-2xl"
            >
              <button
                onClick={onClose}
                aria-label="Cerrar modal de contacto"
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#a1a3a8] hover:text-[#F4F1EA] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs uppercase tracking-widest text-[#49b5ae] font-semibold">
                  Agendar Consulta
                </span>
                <h3 className="text-2xl font-bold mt-1 text-[#F4F1EA]">
                  Conecta directamente con Wilson
                </h3>
              </div>

              {formContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
