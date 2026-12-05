import '../styles/vlTechCredit.css';

export default function VlTechCreditBar({ href = 'https://github.com/Luiz-Gabriel-m', theme = 'dark' }) {
  return (
    <div className={`vl-tech-credit-bar vl-tech-credit-bar--${theme}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Created by VL Tech"
        className="vl-tech-credit-link"
      >
        <span className="vl-tech-credit-label">Created by</span>
        <svg
          className="vl-tech-credit-svg"
          width="136"
          height="44"
          viewBox="0 0 220 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Interlocking handwritten "VL" monogram (accented #ff2a2a on hover) */}
          <g className="vl-credit-monogram" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M20 22 C28 19 34 38 42 52 C51 34 62 18 76 11 C79 16 66 36 59 50 C63 54 75 50 88 43"
              strokeWidth="3.6"
            />
          </g>

          {/* Fluid handwritten "Tech" script + subtle underline flourish */}
          <g className="vl-credit-script" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            {/* T crossbar */}
            <path d="M84 22 C100 18 118 16 134 15" strokeWidth="2.9" />
            {/* T stem flowing into e - c - h */}
            <path
              d="M106 20 C102 32 98 44 102 49 C108 52 117 44 123 36 C126 32 121 31 117 37 C115 43 121 49 130 46 C138 42 143 34 149 32 C143 33 138 41 143 47 C148 51 157 45 164 35 C170 25 176 15 178 12 C174 24 167 39 165 48 C170 40 177 33 182 36 C185 40 183 47 189 48 C195 48 201 43 206 39"
              strokeWidth="2.8"
            />
            {/* Sweeping signature underline */}
            <path d="M36 61 C82 55 138 53 196 56 C186 60 172 62 158 63" strokeWidth="2.1" opacity="0.72" />
          </g>
        </svg>
      </a>
    </div>
  );
}
