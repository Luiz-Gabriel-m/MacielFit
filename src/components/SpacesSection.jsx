import { useState } from 'react';
import gymCardio from '../assets/gym-cardio.webp';
import gymMusculacao from '../assets/gym-musculacao.webp';
import gymStudio from '../assets/gym-studio.webp';
import { GYM_SPACES } from '../data/gymData.js';
import { ArrowRightIcon, CheckIcon } from './Icons.jsx';
import Reveal3D from './Reveal3D.jsx';

const SPACE_IMAGES = {
  musculacao: gymMusculacao,
  cardio: gymCardio,
  studio: gymStudio,
};

export default function SpacesSection() {
  const [activeId, setActiveId] = useState(GYM_SPACES[0].id);
  const activeSpace = GYM_SPACES.find((space) => space.id === activeId) ?? GYM_SPACES[0];

  return (
    <section id="estrutura" className="section">
      <div className="container">
        <Reveal3D>
          <div className="section-header section-header--center">
            <span className="eyebrow">Nosso Espaço</span>
            <h2 className="section-title">
              ESTRUTURA <span className="gold">MODERNA</span> PARA EVOLUIR
            </h2>
          </div>
        </Reveal3D>

        <div className="spaces-tabs spaces-tabs--clean" role="tablist" aria-label="Ambientes da academia">
          {GYM_SPACES.map((space) => {
            const isActive = space.id === activeSpace.id;
            return (
              <button
                key={space.id}
                id={`space-tab-${space.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="space-tabpanel"
                className={`spaces-tab ${isActive ? 'spaces-tab--active' : ''}`}
                onClick={() => setActiveId(space.id)}
              >
                <span className="spaces-tab__title">{space.title}</span>
              </button>
            );
          })}
        </div>

        <Reveal3D variant="up">
          <article
            id="space-tabpanel"
            role="tabpanel"
            aria-labelledby={`space-tab-${activeSpace.id}`}
            className="space-showcase"
            aria-live="polite"
          >
            <div className="space-showcase__media">
              <img
                src={SPACE_IMAGES[activeSpace.imageKey]}
                alt={activeSpace.title}
                width="960"
                height="720"
                loading="lazy"
                decoding="async"
                className="space-showcase__img"
              />
              <span className="space-showcase__badge">{activeSpace.tag}</span>
            </div>

            <div className="space-showcase__content">
              <h3 className="space-showcase__title">{activeSpace.title}</h3>
              <p className="space-showcase__desc">{activeSpace.description}</p>

              <ul className="space-showcase__list">
                {activeSpace.highlights.map((item) => (
                  <li key={item} className="space-showcase__item">
                    <span className="check-badge">
                      <CheckIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a href="#contato" className="btn btn--gold">
                Agendar visita
                <ArrowRightIcon />
              </a>
            </div>
          </article>
        </Reveal3D>
      </div>
    </section>
  );
}
