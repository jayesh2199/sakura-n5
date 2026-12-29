import React from 'react';
import { ArrowRight, BookOpenCheck, Info } from 'lucide-react';
import { CURRICULUM_STAGES, TEXTBOOK_NOTES } from '../data/curriculumMap';
import { useApp } from '../context/AppContext';
import MascotCallout from '../components/MascotCallout';

export default function CurriculumMapPage() {
  const { navigate } = useApp();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Curriculum Roadmap <span className="jp-sub">カリキュラム</span></h1>
          <p className="page-subtitle">
            An independent 10-stage beginner path from zero Japanese to JLPT N5 readiness — clearly labeled by level and scope.
          </p>
        </div>
      </div>

      <MascotCallout mascot="mochi">
        You can follow Stages 1 → 10 in order, OR jump freely to any topic! Nothing essential is ever locked.
      </MascotCallout>

      <div className="flex flex-col gap-3 mb-4">
        {CURRICULUM_STAGES.map((st) => (
          <div key={st.id} className="card">
            <div className="flex items-start justify-between gap-3" style={{ flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 230 }}>
                <div className="flex items-center gap-2 mb-1" style={{ flexWrap: 'wrap' }}>
                  <span className="chip chip-sakura">Stage {st.stage}</span>
                  <span className={`chip ${st.level === 'JLPT N5' ? 'chip-matcha' : 'chip-blue'}`}>{st.level}</span>
                </div>
                <h2 style={{ fontSize: '1.15rem' }}>{st.title}</h2>
                <p className="text-sm text-soft mt-1">{st.why}</p>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }} className="text-sm text-soft">
                  {st.topics.map((t) => <li key={t} style={{ marginBottom: 3 }}>{t}</li>)}
                </ul>
                <div className="text-xs text-muted mt-2">Scope note: {st.refConcept}</div>
              </div>
              <button type="button" className="btn btn-soft btn-sm" onClick={() => navigate(st.targetPage)}>
                {st.cta} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card card-soft-matcha">
          <h3 className="card-title mb-2"><BookOpenCheck size={18} color="var(--matcha-deep)" /> {TEXTBOOK_NOTES.minna.name}</h3>
          <p className="text-sm font-bold">{TEXTBOOK_NOTES.minna.status}</p>
          <p className="text-sm text-soft mt-1">{TEXTBOOK_NOTES.minna.coverage}</p>
        </div>
        <div className="card card-soft-butter">
          <h3 className="card-title mb-2"><Info size={18} color="var(--butter-deep)" /> {TEXTBOOK_NOTES.genki.name}</h3>
          <p className="text-sm font-bold">{TEXTBOOK_NOTES.genki.status}</p>
          <p className="text-sm text-soft mt-1">{TEXTBOOK_NOTES.genki.coverage}</p>
        </div>
      </div>
    </div>
  );
}
