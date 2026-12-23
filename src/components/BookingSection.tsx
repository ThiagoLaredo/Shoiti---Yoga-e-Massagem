import {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  Clock,
  Download,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import {
  AOY_ASSETS,
  buildWhatsAppUrl,
  PRACTICE_FORMATS,
  PracticeFormat,
  STUDIO_CONTACT,
  TIME_SLOTS,
} from '../data/studioData';
import {trackEvent} from '../lib/analytics';

export interface ConfirmedBooking {
  id: string;
  modality: 'yoga' | 'massagem';
  formatId: string;
  formatName: string;
  duration: string;
  dateISO: string;
  dateLabel: string;
  time: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'aoy_shoiti_bookings_v2';

interface BookingSectionProps {
  selectedModality: 'yoga' | 'massagem';
  onModalityChange: (modality: 'yoga' | 'massagem') => void;
}

function getUpcomingDates(count = 10): {iso: string; weekday: string; dayMonth: string}[] {
  const days: {iso: string; weekday: string; dayMonth: string}[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  const weekdayFormatter = new Intl.DateTimeFormat('pt-BR', {weekday: 'short'});
  const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
  });

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      const iso = `${y}-${m}-${d}`;
      const weekdayRaw = weekdayFormatter.format(cursor).replace('.', '');
      const weekday = weekdayRaw.charAt(0).toUpperCase() + weekdayRaw.slice(1);
      const dayMonth = dateFormatter.format(cursor).replace('.', '');
      days.push({iso, weekday, dayMonth});
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

function downloadICS(booking: ConfirmedBooking) {
  const [year, month, day] = booking.dateISO.split('-').map(Number);
  const [hour, minute] = booking.time.split(':').map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  const durationMinutes = booking.modality === 'yoga' ? 60 : 80;
  const end = new Date(start.getTime() + durationMinutes * 60000);

  const formatICSDate = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const location =
    booking.formatId === 'yoga-presencial-grupo'
      ? `${STUDIO_CONTACT.location} — Aula Presencial em Grupo (local enviado na confirmação)`
      : booking.modality === 'yoga'
        ? 'Aula Online Particular ao Vivo (1:1)'
        : `${STUDIO_CONTACT.location} — Atendimento Presencial (local enviado na confirmação)`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AOY Art of Yoga//Shoiti Agendamento//PT-BR',
    'BEGIN:VEVENT',
    `UID:${booking.id}@aoy.art.br`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${booking.formatName} — Shoiti (AOY)`,
    `DESCRIPTION:Reserva confirmada (${booking.id}). Instagram: ${STUDIO_CONTACT.instagram}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `aoy-shoiti-${booking.dateISO}-${booking.time.replace(':', '')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function BookingSection({
  selectedModality,
  onModalityChange,
}: BookingSectionProps) {
  const availableDates = useMemo(() => getUpcomingDates(10), []);
  const formatsForModality = useMemo(
    () => PRACTICE_FORMATS.filter((f) => f.modality === selectedModality),
    [selectedModality],
  );

  const [selectedFormatId, setSelectedFormatId] = useState<string>(
    formatsForModality[0].id,
  );
  const [selectedDateISO, setSelectedDateISO] = useState<string>(
    availableDates[0].iso,
  );
  const [selectedTime, setSelectedTime] = useState<string>('09:30');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<ConfirmedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ConfirmedBooking[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const firstFormat = PRACTICE_FORMATS.find(
      (item) => item.modality === selectedModality,
    );
    if (firstFormat) {
      setSelectedFormatId(firstFormat.id);
    }
    setErrorMessage('');
  }, [selectedModality]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBookings]);

  const activeFormat: PracticeFormat =
    PRACTICE_FORMATS.find((item) => item.id === selectedFormatId) ??
    formatsForModality[0];

  const isSlotTaken = (dateISO: string, time: string) => {
    return savedBookings.some(
      (item) => item.dateISO === dateISO && item.time === time,
    );
  };

  useEffect(() => {
    if (isSlotTaken(selectedDateISO, selectedTime)) {
      const nextFree = TIME_SLOTS.find(
        (slot) => !isSlotTaken(selectedDateISO, slot),
      );
      setSelectedTime(nextFree ?? '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDateISO, savedBookings]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedPhone = clientPhone.trim();

    if (!selectedTime) {
      setErrorMessage('Selecione um horário disponível para continuar.');
      return;
    }
    if (trimmedName.length < 3) {
      setErrorMessage('Informe seu nome completo para registrar a reserva.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Informe um endereço de e-mail válido.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setErrorMessage('Informe um número de WhatsApp válido.');
      return;
    }
    if (isSlotTaken(selectedDateISO, selectedTime)) {
      setErrorMessage('Este horário já está reservado. Escolha outro.');
      return;
    }

    const chosenDate = availableDates.find((d) => d.iso === selectedDateISO);
    const newBooking: ConfirmedBooking = {
      id: `AOY-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      modality: selectedModality,
      formatId: activeFormat.id,
      formatName: activeFormat.name,
      duration: activeFormat.duration,
      dateISO: selectedDateISO,
      dateLabel: chosenDate
        ? `${chosenDate.weekday}, ${chosenDate.dayMonth}`
        : selectedDateISO,
      time: selectedTime,
      clientName: trimmedName,
      clientEmail: trimmedEmail,
      clientPhone: trimmedPhone,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    setSavedBookings((prev) => [newBooking, ...prev]);
    setConfirmedBooking(newBooking);
    trackEvent('booking_request_created', {
      modality: newBooking.modality,
      format: newBooking.formatId,
    });
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setNotes('');
  };

  const buildBookingWhatsAppLink = (booking: ConfirmedBooking) => {
    const parts = [
      `Olá, Shoiti! Fiz uma pré-reserva pelo site (${booking.id}):`,
      `• Prática: ${booking.formatName} (${booking.duration})`,
      `• Data: ${booking.dateLabel} às ${booking.time}`,
      `• Nome: ${booking.clientName}`,
      `• E-mail: ${booking.clientEmail}`,
      `• WhatsApp: ${booking.clientPhone}`,
    ];
    if (booking.notes) {
      parts.push(`• Observação: ${booking.notes}`);
    }
    parts.push('Pode confirmar a disponibilidade?');
    return buildWhatsAppUrl(parts.join('\n'));
  };

  const handleCancelSaved = (id: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.id !== id));
    if (confirmedBooking?.id === id) {
      setConfirmedBooking(null);
    }
  };

  return (
    <section
      id="agendamento"
      className="relative overflow-hidden py-16 sm:py-24 px-6 border-t border-[#D5DDD0] bg-[#FFFFFF]"
    >
      <img
        src={AOY_ASSETS.pinceladaCarimboSecoPreto}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none absolute -top-24 -right-24 w-[760px] sm:w-[1060px] max-w-none -rotate-6 opacity-[0.035]"
      />
      <img
        src={AOY_ASSETS.pinceladaArcoAbertoPreto}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none absolute -bottom-24 -left-24 w-[780px] sm:w-[1080px] max-w-none rotate-6 opacity-[0.035]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: minimal instructions */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#565E55]">
                Agendamento
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-[2.75rem] font-normal leading-[1.12] text-[#171A17] text-balance">
                Reserve sua aula ou sessão
              </h2>
            </div>

            <div className="pt-4 border-t border-[#D5DDD0] space-y-4 text-sm text-[#454C44]">
              <div
                className={`p-4 rounded-lg bg-[#EBF0E8] border border-[#D5DDD0] border-l-4 border-l-[#70C3DC] transition-opacity duration-150 ${
                  selectedModality === 'yoga' ? 'opacity-100' : 'opacity-75'
                }`}
              >
                <p className="font-medium text-[#171A17]">
                  Yoga · Online (1:1) &amp; Grupo
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#454C44]">
                  Aulas particulares online ao vivo ou turmas presenciais em
                  grupo. Link ou local enviado após a confirmação.
                </p>
              </div>
              <div
                className={`p-4 rounded-lg bg-[#EBF0E8] border border-[#D5DDD0] border-l-4 border-l-[#FFBA47] transition-opacity duration-150 ${
                  selectedModality === 'massagem' ? 'opacity-100' : 'opacity-75'
                }`}
              >
                <p className="font-medium text-[#171A17]">
                  Massagem Presencial · 1h20
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#454C44]">
                  Thai Massagem, Lomi Lomi ou as duas combinadas. Atendimento
                  presencial com local confirmado na reserva.
                </p>
              </div>
            </div>

            {savedBookings.length > 0 && (
              <div className="pt-6 border-t border-[#D5DDD0]">
                <p className="text-xs font-medium tracking-wide text-[#565E55] mb-3">
                  Reservas salvas ({savedBookings.length})
                </p>
                <ul className="space-y-2.5">
                  {savedBookings.map((booking) => (
                    <li
                      key={booking.id}
                      className="flex items-start justify-between gap-3 p-3 bg-[#EBF0E8] border border-[#D5DDD0] rounded-md text-xs"
                    >
                      <div>
                        <p className="font-medium text-[#171A17]">
                          {booking.formatName}
                        </p>
                        <p className="mt-1 text-[#454C44] tabular-nums">
                          {booking.dateLabel} · {booking.time} · {booking.id}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelSaved(booking.id)}
                        aria-label={`Cancelar reserva ${booking.id}`}
                        className="p-1.5 text-[#565E55] hover:text-[#991B1B] transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: interactive scheduling interface */}
          <div className="lg:col-span-8 bg-[#EBF0E8] border border-[#D5DDD0] rounded-xl p-6 sm:p-10">
            {confirmedBooking ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-full bg-[#171A17] flex items-center justify-center shrink-0 ${
                      confirmedBooking.modality === 'yoga'
                        ? 'text-[#70C3DC]'
                        : 'text-[#FFBA47]'
                    }`}
                  >
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#454C44] tracking-wide">
                      Pré-reserva registrada · {confirmedBooking.id}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#171A17]">
                      Envie no WhatsApp para confirmar com o Shoiti
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-[#D5DDD0] text-sm">
                  <div>
                    <span className="text-xs text-[#565E55]">Prática</span>
                    <p className="mt-1 font-medium text-[#171A17]">
                      {confirmedBooking.formatName}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#565E55]">
                      Data e horário
                    </span>
                    <p className="mt-1 font-medium text-[#171A17] tabular-nums">
                      {confirmedBooking.dateLabel} às {confirmedBooking.time}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#565E55]">Duração</span>
                    <p className="mt-1 font-medium text-[#171A17] tabular-nums">
                      {confirmedBooking.duration}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#565E55]">Formato</span>
                    <p className="mt-1 font-medium text-[#171A17]">
                      {confirmedBooking.formatId === 'yoga-presencial-grupo'
                        ? 'Presencial em grupo · Pipa (RN)'
                        : confirmedBooking.modality === 'yoga'
                          ? 'Online ao vivo (1:1)'
                          : 'Presencial · Pipa (RN) / sob consulta'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildBookingWhatsAppLink(confirmedBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        source: 'booking_confirmation',
                        modality: confirmedBooking.modality,
                      })
                    }
                    className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#171A17] rounded-md transition-colors duration-150 whitespace-nowrap ${
                      confirmedBooking.modality === 'yoga'
                        ? 'bg-[#70C3DC] hover:bg-[#5AB2CE]'
                        : 'bg-[#FFBA47] hover:bg-[#F2AA32]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirmar pelo WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => downloadICS(confirmedBooking)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#EBF0E8] bg-[#171A17] hover:bg-[#2B302B] rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>Salvar na agenda (.ics)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#171A17] border border-[#B9C4B3] bg-[#FFFFFF] hover:bg-[#DFE5DC] rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    Agendar outro horário
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Step 1: Modality segmented switch */}
                <div>
                  <label className="block text-xs font-medium text-[#565E55] mb-3">
                    01. Escolha a prática
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-[#DCE3D7] rounded-lg">
                    <button
                      type="button"
                      onClick={() => onModalityChange('yoga')}
                      className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors duration-150 text-left sm:text-center whitespace-nowrap ${
                        selectedModality === 'yoga'
                          ? 'bg-[#70C3DC] text-[#171A17] shadow-xs'
                          : 'text-[#454C44] hover:text-[#171A17]'
                      }`}
                    >
                      Aulas de Yoga
                    </button>
                    <button
                      type="button"
                      onClick={() => onModalityChange('massagem')}
                      className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors duration-150 text-left sm:text-center whitespace-nowrap ${
                        selectedModality === 'massagem'
                          ? 'bg-[#FFBA47] text-[#171A17] shadow-xs'
                          : 'text-[#454C44] hover:text-[#171A17]'
                      }`}
                    >
                      Massagem Presencial
                    </button>
                  </div>
                </div>

                {/* Step 2: Session format */}
                <div>
                  <label className="block text-xs font-medium text-[#565E55] mb-3">
                    02. Técnica e formato
                  </label>
                  <div
                    className={`grid grid-cols-1 gap-4 ${
                      formatsForModality.length === 3
                        ? 'sm:grid-cols-3'
                        : 'sm:grid-cols-2'
                    }`}
                  >
                    {formatsForModality.map((format) => {
                      const isActive = format.id === selectedFormatId;
                      return (
                        <button
                          key={format.id}
                          type="button"
                          onClick={() => setSelectedFormatId(format.id)}
                          className={`p-4 rounded-lg border text-left transition-colors duration-150 flex flex-col justify-between ${
                            isActive
                              ? `bg-[#FFFFFF] border-[#171A17] border-t-4 ring-1 ring-[#171A17] ${
                                  selectedModality === 'yoga'
                                    ? 'border-t-[#70C3DC]'
                                    : 'border-t-[#FFBA47]'
                                }`
                              : 'bg-[#FFFFFF]/70 border-[#D5DDD0] hover:border-[#99A693]'
                          }`}
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-sm font-medium text-[#171A17]">
                                {format.name}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#565E55] tabular-nums">
                              {format.duration} · {format.formatLabel}
                            </p>
                          </div>
                          <p className="mt-2.5 text-xs leading-relaxed text-[#454C44]">
                            {format.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Date & time selection */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7">
                    <label className="flex items-center gap-2 text-xs font-medium text-[#565E55] mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>03. Data</span>
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {availableDates.map((date) => {
                        const isSelected = date.iso === selectedDateISO;
                        return (
                          <button
                            key={date.iso}
                            type="button"
                            onClick={() => {
                              setSelectedDateISO(date.iso);
                              setErrorMessage('');
                            }}
                            className={`py-2.5 px-1.5 sm:px-2 min-h-[54px] rounded-md border text-center transition-colors duration-150 ${
                              isSelected
                                ? 'bg-[#171A17] text-[#EBF0E8] border-[#171A17]'
                                : 'bg-[#FFFFFF] text-[#171A17] border-[#D5DDD0] hover:border-[#8E9B88]'
                            }`}
                          >
                            <span
                              className={`block text-[11px] ${
                                isSelected ? 'text-[#EBF0E8]/75' : 'text-[#565E55]'
                              }`}
                            >
                              {date.weekday}
                            </span>
                            <span className="mt-0.5 block text-xs font-medium tabular-nums">
                              {date.dayMonth}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <label className="flex items-center gap-2 text-xs font-medium text-[#565E55] mb-3">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Horário</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const taken = isSlotTaken(selectedDateISO, slot);
                        const isSelected = slot === selectedTime && !taken;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={taken}
                            onClick={() => {
                              setSelectedTime(slot);
                              setErrorMessage('');
                            }}
                            className={`py-2.5 px-3 min-h-[44px] rounded-md border text-xs font-medium tabular-nums transition-colors duration-150 ${
                              taken
                                ? 'bg-[#DCE3D7] text-[#788276] border-[#D5DDD0] cursor-not-allowed line-through'
                                : isSelected
                                  ? 'bg-[#171A17] text-[#EBF0E8] border-[#171A17]'
                                  : 'bg-[#FFFFFF] text-[#171A17] border-[#D5DDD0] hover:border-[#8E9B88]'
                            }`}
                          >
                            {taken ? `${slot} · Ocupado` : slot}
                          </button>
                        );
                      })}
                    </div>
                    {!selectedTime && (
                      <p className="mt-2 text-xs text-[#991B1B]">
                        Todos os horários desta data já foram pré-reservados.
                        Escolha outro dia.
                      </p>
                    )}
                  </div>
                </div>

                {/* Step 4: Client information */}
                <div className="pt-2 border-t border-[#D5DDD0] space-y-4">
                  <p className="text-xs font-medium text-[#565E55]">
                    04. Seus dados
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#171A17] mb-1.5"
                      >
                        Nome completo
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Seu nome"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium text-[#171A17] mb-1.5"
                      >
                        E-mail
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="voce@email.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#171A17] mb-1.5"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="(00) 99999-0000"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#171A17] mb-1.5"
                    >
                      Observação (opcional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex: cidade atual, foco corporal ou dúvidas sobre a sessão"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs font-medium"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#454C44] tabular-nums">
                    {activeFormat.name} · {activeFormat.duration}
                  </p>
                  <button
                    type="submit"
                    className={`px-6 py-3 text-sm font-medium text-[#171A17] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      selectedModality === 'yoga'
                        ? 'bg-[#70C3DC] hover:bg-[#5AB2CE] focus-visible:ring-[#70C3DC]'
                        : 'bg-[#FFBA47] hover:bg-[#F2AA32] focus-visible:ring-[#FFBA47]'
                    }`}
                  >
                    Confirmar agendamento
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
