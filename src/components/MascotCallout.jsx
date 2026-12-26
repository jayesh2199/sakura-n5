import React from 'react';

const BASE = import.meta.env.BASE_URL;

const MASCOTS = {
  mochi: { name: 'Mochi · Lesson Guide', img: `${BASE}images/mochi.jpg`, cls: '' },
  yuki: { name: 'Yuki · Vocab & Grammar', img: `${BASE}images/yuki.jpg`, cls: 'yuki' },
  sakura: { name: 'Sakura · Daily Challenge', img: `${BASE}images/sakura.jpg`, cls: 'sakura' },
  sensei: { name: 'Sensei · Helpful Hint', img: `${BASE}images/sensei.jpg`, cls: 'sensei' },
};

export default function MascotCallout({ mascot = 'mochi', title, children, action }) {
  const m = MASCOTS[mascot] || MASCOTS.mochi;
  return (
    <div className="mascot-callout">
      <img src={m.img} alt={m.name} className={`mascot-avatar ${m.cls}`} loading="lazy" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="mascot-name">{title || m.name}</div>
        <div className="mascot-text">{children}</div>
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
}
