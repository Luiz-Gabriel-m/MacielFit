import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gymHero from './assets/gym-hero.jpg';
import BrandLogo from './components/BrandLogo.jsx';
import ContactSection from './components/ContactSection.jsx';
import { ArrowRightIcon, CheckIcon } from './components/Icons.jsx';
import InteractiveFX from './components/InteractiveFX.jsx';
import Navbar from './components/Navbar.jsx';
import Preloader from './components/Preloader.jsx';
import Reveal3D from './components/Reveal3D.jsx';
import RunnersSection from './components/RunnersSection.jsx';
import Scroll3DStage from './components/Scroll3DStage.jsx';
import SpacesSection from './components/SpacesSection.jsx';
import Tilt3DCard from './components/Tilt3DCard.jsx';
import { CONTACT_INFO, NAV_LINKS, PLANS } from './data/gymData.js';
import { unlockUiAudio } from './utils/uiSounds.js';
import './App.css';

const Exercise3DSection = lazy(() => import('./components/Exercise3DSection.jsx'));
const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [videoMuted, setVideoMuted] = useState(true);
  const heroRef = useRef(null);
  const videoRef = useRef(null);

  // Pausa o vídeo automaticamente quando o Hero sai da tela para economizar GPU/CPU
  useEffect(() => {
    const heroEl = heroRef.current;
    const videoEl = videoRef.current;
    if (!heroEl || !videoEl) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          videoEl.play().catch(() => {});
        } else if (!videoEl.paused) {
          videoEl.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const handleIntroReveal = useCallback(() => {
    unlockUiAudio();
    const videoEl = videoRef.current;
    if (videoEl && videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  }, []);

  const toggleSound = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !videoMuted;
    videoEl.muted = nextMuted;
    setVideoMuted(nextMuted);
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  };

  const handleChoosePlan = (planName) => {
    setSelectedPlan(planName);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page">
      <InteractiveFX />
      <Preloader onReveal={handleIntroReveal} />
      <Scroll3DStage />
      <Navbar />

      <main className="main-layer">
        {/* HERO CLEAN COM VÍDEO OFICIAL DA ACADEMIA NO FUNDO */}
        <section id="inicio" ref={heroRef} className="hero hero--clean">
          <div className="hero__media" aria-hidden="true">
            <video
              ref={videoRef}
              className="hero__video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={gymHero}
            >
              <source src="/videos/hero_video.mp4" type="video/mp4" />
            </video>
            <div className="hero__overlay hero__overlay--clean" />
          </div>

          <div className="container hero__content hero__content--clean">
            <div className="hero__copy">
              <span className="eyebrow">{CONTACT_INFO.shortAddress}</span>
              <h1 className="hero__title">
                SEU PRÓXIMO NÍVEL <span className="gold">COMEÇA AQUI.</span>
              </h1>
              <p className="hero__subtitle">
                Equipamentos modernos, acompanhamento de perto e uma comunidade que treina junto.
              </p>

              <div className="hero__actions">
                <a href="#contato" className="btn btn--gold">
                  Aula Experimental Grátis
                  <ArrowRightIcon />
                </a>
                <a href="#treino-3d" className="btn btn--outline">
                  Ver Treino em 3D
                </a>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="hero-sound-btn"
            onClick={toggleSound}
            aria-label={videoMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
          >
            {videoMuted ? 'Som: Off' : 'Som: On'}
          </button>

          <a href="#estrutura" className="hero__scroll-cue" aria-label="Rolar para conhecer o espaço">
            <span />
          </a>
        </section>

        {/* NOSSO ESPAÇO */}
        <SpacesSection />

        {/* ABA INTERATIVA DE EXERCÍCIO EM 3D (LAZY LOADED) */}
        <Suspense
          fallback={
            <section id="treino-3d" className="section section--alt">
              <div className="container">
                <div className="exercise3d-fallback">Carregando simulação 3D...</div>
              </div>
            </section>
          }
        >
          <Exercise3DSection />
        </Suspense>

        {/* COMUNIDADE RUNNERS */}
        <RunnersSection />

        {/* PLANOS & WELLHUB */}
        <section id="planos" className="section section--alt">
          <div className="container">
            <Reveal3D>
              <div className="section-header section-header--center">
                <span className="eyebrow">Planos & Wellhub</span>
                <h2 className="section-title">
                  COMECE NA <span className="gold">MACIEL FIT</span>
                </h2>
              </div>
            </Reveal3D>

            <div className="plans-grid">
              {PLANS.map((plan, idx) => {
                const isNumericPrice = /^\d+$/.test(plan.price);
                return (
                  <Reveal3D key={plan.id} delay={idx * 70} variant="up">
                    <Tilt3DCard
                      as="article"
                      className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}
                      intensity={plan.featured ? 7 : 5}
                    >
                      <div className="plan-card__header">
                        <span className="plan-badge">{plan.badge}</span>
                        <h3>{plan.name}</h3>
                        <p>{plan.description}</p>
                      </div>

                      <div className="plan-card__price">
                        {isNumericPrice && <span className="plan-card__currency">R$</span>}
                        <strong className="plan-card__amount">{plan.price}</strong>
                        {plan.cents && <span className="plan-card__cents">{plan.cents}</span>}
                        <span className="plan-card__period">{plan.period}</span>
                      </div>

                      <ul className="plan-card__features">
                        {plan.features.map((feat) => (
                          <li key={feat}>
                            <span className="check-badge">
                              <CheckIcon />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        className={`btn btn--full ${plan.featured ? 'btn--gold' : 'btn--outline'}`}
                        onClick={() => handleChoosePlan(plan.name)}
                      >
                        {plan.cta}
                        <ArrowRightIcon />
                      </button>
                    </Tilt3DCard>
                  </Reveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTATO & AULA EXPERIMENTAL */}
        <ContactSection selectedPlan={selectedPlan} onClearPlan={() => setSelectedPlan('')} />
      </main>

      {/* FOOTER MINIMALISTA */}
      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <BrandLogo size="md" />
            <p>{CONTACT_INFO.address}</p>
          </div>

          <div className="footer__links">
            <h4>Navegação</h4>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__cta">
            <h4>Contato Direto</h4>
            <p>
              <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noreferrer">
                <strong>{CONTACT_INFO.instagramHandle}</strong>
              </a>{' '}
              · {CONTACT_INFO.phoneDisplay}
            </p>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn--gold"
            >
              Chamar no WhatsApp
              <ArrowRightIcon />
            </a>
          </div>
        </div>

        <div className="container footer__bottom">
          <span>
            © {CURRENT_YEAR} Studio Maciel · Maciel Fit Academia · {CONTACT_INFO.city}.
          </span>
          <span>Seu treino é aqui</span>
        </div>
      </footer>
    </div>
  );
}
