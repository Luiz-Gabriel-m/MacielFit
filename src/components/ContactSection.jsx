import { useRef, useState } from 'react';
import { CONTACT_INFO, OPENING_HOURS } from '../data/gymData.js';
import { ArrowRightIcon, CheckIcon, MapPinIcon, PhoneIcon } from './Icons.jsx';
import Reveal3D from './Reveal3D.jsx';

const MAX_ATTEMPTS_PER_WINDOW = 3;
const RATE_WINDOW_MS = 60_000;

function sanitizeText(value, maxLen) {
  return Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code >= 32 && code !== 127 && ch !== '<' && ch !== '>';
    })
    .join('')
    .trim()
    .slice(0, maxLen);
}

export default function ContactSection({ selectedPlan, onClearPlan }) {
  const [formState, setFormState] = useState({
    name: '',
    whatsapp: '',
    goal: 'Treinamento Híbrido (Musculação + Funcional)',
    period: 'Manhã (05h30 às 12h)',
    website: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const submitTimestampsRef = useRef([]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setErrorMessage('');
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Silent honeypot guard against automated spam bots
    if (formState.website) {
      setSubmitted(true);
      return;
    }

    const now = Date.now();
    submitTimestampsRef.current = submitTimestampsRef.current.filter(
      (ts) => now - ts < RATE_WINDOW_MS
    );
    if (submitTimestampsRef.current.length >= MAX_ATTEMPTS_PER_WINDOW) {
      setErrorMessage('Muitas tentativas seguidas. Aguarde 1 minuto e tente novamente.');
      return;
    }

    const cleanName = sanitizeText(formState.name, 80);
    const digits = formState.whatsapp.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setErrorMessage('Informe seu nome completo.');
      return;
    }

    if (digits.length < 10 || digits.length > 13) {
      setErrorMessage('Informe um número de WhatsApp válido com DDD.');
      return;
    }

    submitTimestampsRef.current.push(now);
    setFormState((prev) => ({ ...prev, name: cleanName }));
    setErrorMessage('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage('');
    setFormState({
      name: '',
      whatsapp: '',
      goal: 'Treinamento Híbrido (Musculação + Funcional)',
      period: 'Manhã (05h30 às 12h)',
      website: '',
    });
    if (onClearPlan) {
      onClearPlan();
    }
  };

  const safeName = sanitizeText(formState.name, 80);
  const safePlan = sanitizeText(selectedPlan || '', 60);
  const whatsappMessage = encodeURIComponent(
    `Olá, Maciel Fit! Meu nome é ${safeName}. Quero agendar uma aula experimental no período da ${formState.period} (objetivo: ${formState.goal}${safePlan ? `, interesse no ${safePlan}` : ''}).`
  );
  const directWhatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${whatsappMessage}`;

  return (
    <section id="contato" className="section section--alt">
      <div className="container">
        <div className="contact-grid">
          <Reveal3D variant="up">
            <div className="contact-info">
              <span className="eyebrow">Venha Treinar Conosco · {CONTACT_INFO.city}</span>
              <h2 className="section-title">
                Agende sua <span className="gold">aula experimental gratuita</span>
              </h2>
              <p className="section-subtitle">
                Venha conhecer o espaço em {CONTACT_INFO.city} e faça um treino gratuito. Também
                aceitamos <strong>Wellhub (Gympass Basic+)</strong>.
              </p>

              <div className="info-cards">
                <div className="info-card">
                  <div className="info-card__icon">
                    <MapPinIcon />
                  </div>
                  <div>
                    <h3>Localização</h3>
                    <p>{CONTACT_INFO.address}</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-card__icon">
                    <PhoneIcon />
                  </div>
                  <div>
                    <h3>WhatsApp & Instagram</h3>
                    <p>
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>{' '}
                      ·{' '}
                      <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
                        {CONTACT_INFO.instagramHandle}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="hours-box">
                <h3>Horário de Funcionamento</h3>
                <ul>
                  {OPENING_HOURS.map((row) => (
                    <li key={row.days}>
                      <span>{row.days}</span>
                      <strong>{row.hours}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal3D>

          <Reveal3D variant="flip" delay={100}>
            <div className="contact-card">
              {submitted ? (
                <div className="contact-success" role="status">
                  <div className="contact-success__icon">
                    <CheckIcon />
                  </div>
                  <h3>Solicitação pronta, {safeName.split(' ')[0]}!</h3>
                  <p>
                    Clique abaixo para enviar seu agendamento direto para o WhatsApp da{' '}
                    <strong>Maciel Fit ({CONTACT_INFO.phoneDisplay})</strong> ou aguarde nosso
                    retorno.
                  </p>
                  {safePlan && (
                    <p className="contact-success__plan">
                      Interesse registrado: <strong>{safePlan}</strong>
                    </p>
                  )}
                  <a
                    href={directWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--gold"
                  >
                    Confirmar no WhatsApp
                    <ArrowRightIcon />
                  </a>
                  <button type="button" className="btn btn--outline" onClick={handleReset}>
                    Fazer novo agendamento
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form__header">
                    <h3>Reserve seu passe livre</h3>
                    <p>
                      Preencha em menos de 30 segundos e garanta seu dia de treino na Maciel Fit.
                    </p>
                    {safePlan && (
                      <div className="selected-plan-pill">
                        <span>
                          Plano selecionado: <strong>{safePlan}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={onClearPlan}
                          aria-label="Remover plano selecionado"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Honeypot field hidden from human users */}
                  <div className="sr-honeypot" aria-hidden="true">
                    <label>
                      <span>Website</span>
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formState.website}
                        onChange={handleChange}
                      />
                    </label>
                  </div>

                  <label className="field">
                    <span>Seu nome completo</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      maxLength={80}
                      required
                      placeholder="Digite seu nome"
                      value={formState.name}
                      onChange={handleChange}
                    />
                  </label>

                  <label className="field">
                    <span>WhatsApp com DDD</span>
                    <input
                      type="tel"
                      name="whatsapp"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={20}
                      required
                      placeholder="(35) 90000-0000"
                      value={formState.whatsapp}
                      onChange={handleChange}
                    />
                  </label>

                  <div className="field-row">
                    <label className="field">
                      <span>Objetivo principal</span>
                      <select name="goal" value={formState.goal} onChange={handleChange}>
                        <option>Treinamento Híbrido (Musculação + Funcional)</option>
                        <option>Hipertrofia / Ganho de massa</option>
                        <option>Emagrecimento e definição</option>
                        <option>Saúde e qualidade de vida</option>
                      </select>
                    </label>

                    <label className="field">
                      <span>Melhor horário</span>
                      <select name="period" value={formState.period} onChange={handleChange}>
                        <option>Manhã (05h30 às 12h)</option>
                        <option>Tarde (12h às 17h)</option>
                        <option>Noite (17h às 21h)</option>
                        <option>Sábado (07h às 13h)</option>
                      </select>
                    </label>
                  </div>

                  {errorMessage && (
                    <p className="contact-form__error" role="alert">
                      {errorMessage}
                    </p>
                  )}

                  <button type="submit" className="btn btn--gold btn--full">
                    Agendar Aula Experimental
                    <ArrowRightIcon />
                  </button>

                  <p className="contact-form__note">
                    Sem compromisso. Você conhece toda a academia em {CONTACT_INFO.city} e treina
                    gratuitamente no primeiro dia.
                  </p>
                </form>
              )}
            </div>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
