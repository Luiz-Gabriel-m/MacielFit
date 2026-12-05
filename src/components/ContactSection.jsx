import { useState } from 'react';
import { CONTACT_INFO, OPENING_HOURS } from '../data/gymData.js';
import { ArrowRightIcon, CheckIcon, MapPinIcon, PhoneIcon } from './Icons.jsx';
import Reveal3D from './Reveal3D.jsx';

export default function ContactSection({ selectedPlan, onClearPlan }) {
  const [formState, setFormState] = useState({
    name: '',
    whatsapp: '',
    goal: 'Treinamento Híbrido (Musculação + Funcional)',
    period: 'Manhã (05h30 às 12h)',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.whatsapp.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      whatsapp: '',
      goal: 'Treinamento Híbrido (Musculação + Funcional)',
      period: 'Manhã (05h30 às 12h)',
    });
    if (onClearPlan) {
      onClearPlan();
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Olá, Maciel Fit! Meu nome é ${formState.name}. Quero agendar uma aula experimental no período da ${formState.period} (objetivo: ${formState.goal}${selectedPlan ? `, interesse no ${selectedPlan}` : ''}).`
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
                      rel="noreferrer"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>{' '}
                    ·{' '}
                    <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noreferrer">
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
                <h3>Solicitação pronta, {formState.name.split(' ')[0]}!</h3>
                <p>
                  Clique abaixo para enviar seu agendamento direto para o WhatsApp da{' '}
                  <strong>Maciel Fit ({CONTACT_INFO.phoneDisplay})</strong> ou aguarde nosso retorno.
                </p>
                {selectedPlan && (
                  <p className="contact-success__plan">
                    Interesse registrado: <strong>{selectedPlan}</strong>
                  </p>
                )}
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noreferrer"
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
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__header">
                  <h3>Reserve seu passe livre</h3>
                  <p>Preencha em menos de 30 segundos e garanta seu dia de treino na Maciel Fit.</p>
                  {selectedPlan && (
                    <div className="selected-plan-pill">
                      <span>
                        Plano selecionado: <strong>{selectedPlan}</strong>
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

                <label className="field">
                  <span>Seu nome completo</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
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
