import React from 'react';

interface TopbarProps {
  crumbs: string[];
  right?: React.ReactNode;
}

export function Topbar({ crumbs, right }: TopbarProps) {
  return (
    <div className="topbar">
      <div className="crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="sep">/</span>}
            <span className={i === crumbs.length - 1 ? 'here' : ''}>{c}</span>
          </React.Fragment>
        ))}
      </div>
      {right && <div className="right">{right}</div>}
    </div>
  );
}
