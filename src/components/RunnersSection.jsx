import gymRunners from '../assets/gym-runners.webp';
import { CONTACT_INFO } from '../data/gymData.js';
import { ArrowRightIcon, StarIcon } from './Icons.jsx';
import Reveal3D from './Reveal3D.jsx';
import Tilt3DCard from './Tilt3DCard.jsx';

export default function RunnersSection() {
  return (
    <section id="runners" className="section">
      <div className="container">
        <div className="runners-layout">
          <Reveal3D>
            <div className="runners-content">
              <span className="eyebrow">MacielFit Runners</span>
              <h2 className="section-title">
                <span className="aqua-stripe">MAIS QUE ACADEMIA.</span>{' '}
                <span className="gold">UMA EQUIPE.</span>
              </h2>
              <p className="section-subtitle">
                Campeã do prêmio <strong>Maior Equipe</strong> na 1ª Corrida do Festival de Inverno
                de Toledo-MG e presença marcada em provas regionais como a RockRun 10K.
              </p>

              <blockquote className="brand-quote">
                <p>
                  &ldquo;O treino que você quase faltou pode ser justamente o que você mais
                  precisava.&rdquo;
                </p>
              </blockquote>

              <div className="runners-actions">
                <a href="#contato" className="btn btn--gold">
                  Treinar com a equipe
                  <ArrowRightIcon />
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  {CONTACT_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </Reveal3D>

          <Reveal3D variant="up" delay={100}>
            <Tilt3DCard className="runners-photo-frame" intensity={6}>
              <img
                src={gymRunners}
                alt="Equipe MacielFit Runners celebrando em corrida de rua"
                width="960"
                height="720"
                loading="lazy"
                decoding="async"
              />
              <div className="runners-award-chip">
                <span className="runners-award-chip__icon">
                  <StarIcon />
                </span>
                <div>
                  <strong>PRÊMIO MAIOR EQUIPE</strong>
                  <span>Festival de Inverno · Toledo-MG</span>
                </div>
              </div>
            </Tilt3DCard>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
