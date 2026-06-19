'use client';

import { use, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Chip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { IcoUpload, IcoFile, IcoCheck, IcoAlertCircle } from '@/components/ui/Icons/Icons';

type UploadState = 'idle' | 'scanning' | 'uploaded';

export default function ResumePage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = use(params);
  const { sessions, updateSession, showToast } = useApp();
  const session = sessions.find(s => s.id === sid);

  const [uploadState, setUploadState] = useState<UploadState>(
    session?.resume.uploaded ? 'uploaded' : 'idle'
  );
  const [resolvedLocally, setResolvedLocally] = useState<string[]>([]);

  function handleUpload() {
    setUploadState('scanning');
    setTimeout(() => {
      setUploadState('uploaded');
      if (session) {
        updateSession(sid, { resume: { ...session.resume, uploaded: true } });
      }
      showToast('Resume uploaded and analysed!');
    }, 1800);
  }

  function resolveGap(gapId: string) {
    setResolvedLocally(prev => [...prev, gapId]);
    showToast('Gap marked as resolved');
  }

  const gaps = session?.resume.gaps ?? [];
  const openGaps = gaps.filter(g => g.status === 'open' && !resolvedLocally.includes(g.id));
  const resolvedGaps = gaps.filter(g => g.status === 'resolved' || resolvedLocally.includes(g.id));
  const allResolved = openGaps.length === 0 && gaps.length > 0;

  return (
    <>
      <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Resume']} />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          <div className="page-h">
            <div>
              <h1>Resume</h1>
              <p className="sub">AI-powered gap analysis and role alignment</p>
            </div>
            {uploadState === 'uploaded' && (
              <Chip variant="success">Uploaded</Chip>
            )}
          </div>

          {uploadState === 'idle' && (
            <div className="card card-pad" style={{ textAlign: 'center', padding: '48px 32px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 'var(--r-xl)', background: 'var(--accent-tint)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
                <IcoUpload className="icon" style={{ color: 'var(--accent)', width: 24, height: 24 } as React.CSSProperties} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Upload your resume</div>
              <p className="muted" style={{ fontSize: 13, marginBottom: 24, maxWidth: 360, margin: '0 auto 24px' }}>
                Get AI-powered gap analysis tailored to your target role and company
              </p>
              <Button variant="accent" onClick={handleUpload}>
                <IcoUpload className="icon" /> Upload Resume (PDF)
              </Button>
            </div>
          )}

          {uploadState === 'scanning' && (
            <div className="card card-pad" style={{ textAlign: 'center', padding: '48px 32px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 'var(--r-xl)', background: 'var(--accent-tint)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
                <IcoFile className="icon" style={{ color: 'var(--accent)', width: 24, height: 24 } as React.CSSProperties} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Analysing your resume…</div>
              <p className="muted" style={{ fontSize: 13, marginBottom: 24 }}>Identifying gaps against {session?.role} requirements</p>
              <div style={{ maxWidth: 320, margin: '0 auto' }}>
                <div className="progress" style={{ height: 6, background: 'var(--surface-3)', borderRadius: 'var(--r-pill)' }}>
                  <div className="skel" style={{ width: '100%', height: '100%', borderRadius: 'var(--r-pill)', background: 'var(--accent)' }} />
                </div>
              </div>
            </div>
          )}

          {uploadState === 'uploaded' && (
            <div className="col gap-4">
              {/* Summary card */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                <div className="card card-pad">
                  <div className="label" style={{ marginBottom: 4 }}>Gaps found</div>
                  <div style={{ fontWeight: 700, fontSize: 22 }}>{gaps.length}</div>
                </div>
                <div className="card card-pad">
                  <div className="label" style={{ marginBottom: 4 }}>Open</div>
                  <div style={{ fontWeight: 700, fontSize: 22, color: openGaps.length > 0 ? 'var(--warn)' : 'var(--success)' }}>{openGaps.length}</div>
                </div>
                <div className="card card-pad">
                  <div className="label" style={{ marginBottom: 4 }}>Resolved</div>
                  <div style={{ fontWeight: 700, fontSize: 22, color: 'var(--success)' }}>{resolvedGaps.length}</div>
                </div>
              </div>

              {allResolved && (
                <div className="banner" style={{ background: 'var(--success-tint)', borderColor: 'var(--success)', color: 'var(--success-deep)' } as React.CSSProperties}>
                  <IcoCheck className="icon" /> All gaps resolved — your resume is interview-ready!
                </div>
              )}

              {openGaps.length > 0 && (
                <div>
                  <div className="h-3" style={{ marginBottom: 12 }}>Open Gaps</div>
                  <div className="col gap-2">
                    {openGaps.map(gap => (
                      <div key={gap.id} className="card card-pad row between" style={{ gap: 16 }}>
                        <div className="row gap-2" style={{ flex: 1, alignItems: 'flex-start' }}>
                          <IcoAlertCircle className="icon" style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 } as React.CSSProperties} />
                          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>{gap.text}</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => resolveGap(gap.id)}>
                          <IcoCheck className="icon" /> Resolve
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {resolvedGaps.length > 0 && (
                <div>
                  <div className="h-3" style={{ marginBottom: 12, color: 'var(--ink-3)' }}>Resolved</div>
                  <div className="col gap-2">
                    {resolvedGaps.map(gap => (
                      <div key={gap.id} className="card card-pad row gap-2" style={{ opacity: 0.55 }}>
                        <IcoCheck className="icon" style={{ color: 'var(--success)', flexShrink: 0 } as React.CSSProperties} />
                        <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0, textDecoration: 'line-through' }}>{gap.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="card card-pad row between" style={{ gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 13.5, marginBottom: 4 }}>Replace resume</div>
                  <p className="muted" style={{ fontSize: 12 }}>Upload a newer version to re-run gap analysis</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => { setUploadState('idle'); setResolvedLocally([]); }}>
                  <IcoUpload className="icon" /> Replace
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
