'use client';

import { useState, useEffect, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { SetupShell } from '@/components/slog-overs/SetupShell/SetupShell';
import { Button } from '@/components/ui/Button/Button';
import { Field } from '@/components/ui/Field/Field';
import { Progress } from '@/components/ui/Progress/Progress';
import { Chip } from '@/components/ui/Chip/Chip';
import { IcoPlus, IcoX, IcoCalendar, IcoChevronRight, IcoArrowRight } from '@/components/ui/Icons/Icons';
import { roleLibrary } from '@/data/roleLibrary';
import { companies } from '@/data/companyLibrary';
import { getDefaultRounds } from '@/data/mockData';
import { planShapeForDays } from '@/lib/planGenerator';
import { today, addDays, fmtDate, clusterLabel } from '@/lib/utils';
import { Round } from '@/lib/types';

const roundKinds: Array<'OA' | 'Technical' | 'Behavioural'> = ['OA', 'Technical', 'Behavioural'];

export default function SetupStepPage({ params }: { params: Promise<{ step: string }> }) {
  const { step } = use(params);
  const stepNum = parseInt(step, 10);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { sessions, draft, setDraft, openModal } = useApp();

  // Step 1 state
  const [role, setRole] = useState(draft?.role ?? searchParams.get('role') ?? '');
  const [company, setCompany] = useState(draft?.company ?? '');
  const [targetDate, setTargetDate] = useState(draft?.targetDate ?? addDays(today(), 21));
  const [roleFilter, setRoleFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [showRoleList, setShowRoleList] = useState(false);
  const [showCompanyList, setShowCompanyList] = useState(false);

  // Step 2 state
  const [rounds, setRounds] = useState<Round[]>(draft?.rounds ?? getDefaultRounds(role));

  useEffect(() => {
    if (draft?.rounds) setRounds(draft.rounds);
    else setRounds(getDefaultRounds(role));
  }, [role]);

  const minDate = addDays(today(), 7);
  const daysUntil = Math.round((new Date(targetDate).getTime() - new Date(today()).getTime()) / 86400000);

  function goToStep2() {
    if (!role || !targetDate || daysUntil < 7) return;
    const hasDuplicate = sessions.some(s => s.status === 'active' && s.role.toLowerCase() === role.toLowerCase());
    if (hasDuplicate) {
      openModal({
        kind: 'duplicate',
        role,
        onContinue: () => {
          setDraft({ role, company, targetDate });
          router.push('/slog-overs/new/step/2');
        },
      });
    } else {
      setDraft({ role, company, targetDate });
      router.push('/slog-overs/new/step/2');
    }
  }

  function goToStep3() {
    setDraft({ role, company, targetDate, rounds });
    router.push('/slog-overs/new/step/3');
  }

  function addRound() {
    setRounds(prev => [...prev, { id: `r${Date.now()}`, name: '', kind: 'Technical' }]);
  }

  function removeRound(id: string) {
    setRounds(prev => prev.filter(r => r.id !== id));
  }

  function updateRound(id: string, patch: Partial<Round>) {
    setRounds(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r));
  }

  const filteredRoles = roleLibrary.filter(r => r.toLowerCase().includes(roleFilter.toLowerCase()));
  const filteredCompanies = companies.filter(c => c.toLowerCase().includes(companyFilter.toLowerCase()));

  const planShape = planShapeForDays(daysUntil);

  const crumbs = ['Winnify', 'Slog Overs', 'New Session', `Step ${stepNum}`];

  if (stepNum === 1) return (
    <>
      <Topbar crumbs={crumbs} />
      <div className="viewport">
        <SetupShell step={1}>
          <div className="card card-pad">
            <div className="h-3" style={{ marginBottom: 4 }}>Role & Timeline</div>
            <p className="muted" style={{ fontSize: 13, marginBottom: 24 }}>Tell us what you're preparing for.</p>

            {/* Role */}
            <div className="field" style={{ marginBottom: 16, position: 'relative' }}>
              <label>Target role <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input
                className="input"
                placeholder="e.g. Full Stack Developer"
                value={role}
                onFocus={() => setShowRoleList(true)}
                onBlur={() => setTimeout(() => setShowRoleList(false), 150)}
                onChange={e => { setRole(e.target.value); setRoleFilter(e.target.value); }}
              />
              {showRoleList && filteredRoles.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--surface)', border: '1px solid var(--line-2)', borderRadius: 'var(--r-md)', boxShadow: 'var(--shadow-2)', zIndex: 20, maxHeight: 200, overflowY: 'auto' }}>
                  {filteredRoles.map(r => (
                    <div key={r} style={{ padding: '9px 12px', cursor: 'pointer', fontSize: 13 }}
                      onMouseDown={() => { setRole(r); setShowRoleList(false); }}>
                      {r}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Company */}
            <div className="field" style={{ marginBottom: 16, position: 'relative' }}>
              <label>Company <span className="muted">(optional)</span></label>
              <input
                className="input"
                placeholder="e.g. Flipkart, Google, or leave blank for generic"
                value={company}
                onFocus={() => setShowCompanyList(true)}
                onBlur={() => setTimeout(() => setShowCompanyList(false), 150)}
                onChange={e => { setCompany(e.target.value); setCompanyFilter(e.target.value); }}
              />
              {showCompanyList && filteredCompanies.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--surface)', border: '1px solid var(--line-2)', borderRadius: 'var(--r-md)', boxShadow: 'var(--shadow-2)', zIndex: 20, maxHeight: 200, overflowY: 'auto' }}>
                  {filteredCompanies.map(c => (
                    <div key={c} style={{ padding: '9px 12px', cursor: 'pointer', fontSize: 13 }}
                      onMouseDown={() => { setCompany(c); setShowCompanyList(false); }}>
                      {c}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Target date */}
            <div className="field" style={{ marginBottom: 20 }}>
              <label>Target interview date <span style={{ color: 'var(--danger)' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <IcoCalendar className="icon" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-4)' } as React.CSSProperties} />
                <input
                  type="date"
                  className="input"
                  style={{ paddingLeft: 38 }}
                  value={targetDate}
                  min={minDate}
                  onChange={e => setTargetDate(e.target.value)}
                />
              </div>
              {targetDate && daysUntil >= 7 && (
                <span className="hint">{daysUntil} days to go — {fmtDate(targetDate)}</span>
              )}
              {targetDate && daysUntil < 7 && (
                <span className="field-error">Minimum 7 days required to create a session</span>
              )}
            </div>

            {/* Plan preview chip */}
            {daysUntil >= 7 && (
              <div className="banner info row gap-3" style={{ marginBottom: 20 }}>
                <span className="muted" style={{ fontSize: 12.5 }}>
                  {planShape.skipPowerplay
                    ? `With ${daysUntil} days, your plan will skip Powerplay and start in Acceleration.`
                    : `With ${daysUntil} days: Powerplay ${planShape.powerplay}d · Acceleration ${planShape.acceleration}d · Final Over ${planShape.finalOver}d`}
                </span>
              </div>
            )}
          </div>

          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20, gap: 10 }}>
            <Button variant="ghost" onClick={() => router.push('/slog-overs')}>Cancel</Button>
            <Button variant="accent" onClick={goToStep2} disabled={!role || daysUntil < 7}>
              Continue <IcoChevronRight className="icon" />
            </Button>
          </div>
        </SetupShell>
      </div>
    </>
  );

  if (stepNum === 2) return (
    <>
      <Topbar crumbs={crumbs} />
      <div className="viewport">
        <SetupShell step={2}>
          <div className="card card-pad">
            <div className="h-3" style={{ marginBottom: 4 }}>Interview Rounds</div>
            <p className="muted" style={{ fontSize: 13, marginBottom: 24 }}>
              Add the rounds for your <strong>{draft?.role}</strong> interview. We&apos;ll tailor your prep accordingly.
            </p>
            <div className="col gap-2" style={{ marginBottom: 16 }}>
              {rounds.map((r, i) => (
                <div key={r.id} className="row gap-2">
                  <span className="muted" style={{ width: 20, textAlign: 'center', flexShrink: 0, fontSize: 13 }}>{i + 1}</span>
                  <input
                    className="input"
                    style={{ flex: 1 }}
                    placeholder="Round name"
                    value={r.name}
                    onChange={e => updateRound(r.id, { name: e.target.value })}
                  />
                  <select
                    className="select"
                    style={{ width: 130 }}
                    value={r.kind}
                    onChange={e => updateRound(r.id, { kind: e.target.value as Round['kind'] })}
                  >
                    {roundKinds.map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                  <button className="btn btn-ghost btn-sm" onClick={() => removeRound(r.id)} style={{ padding: '6px' }}>
                    <IcoX className="icon" />
                  </button>
                </div>
              ))}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={addRound}>
              <IcoPlus className="icon" /> Add round
            </button>
          </div>

          <div className="row" style={{ justifyContent: 'space-between', marginTop: 20 }}>
            <Button variant="ghost" onClick={() => router.push('/slog-overs/new/step/1')}>Back</Button>
            <Button variant="accent" onClick={goToStep3} disabled={rounds.length === 0 || rounds.some(r => !r.name.trim())}>
              Preview plan <IcoChevronRight className="icon" />
            </Button>
          </div>
        </SetupShell>
      </div>
    </>
  );

  // Step 3 — Plan Preview
  const previewShape = planShapeForDays(daysUntil);
  const clusters = ['dsa', 'dbms', 'os', 'networking', 'systemDesign'];

  return (
    <>
      <Topbar crumbs={crumbs} />
      <div className="viewport">
        <SetupShell step={3}>
          <div className="card card-pad" style={{ marginBottom: 16 }}>
            <div className="h-3" style={{ marginBottom: 16 }}>Your AI-generated plan</div>
            <div className="row gap-3" style={{ marginBottom: 20 }}>
              <div style={{ flex: 1 }}>
                <div className="label" style={{ marginBottom: 2 }}>Role</div>
                <div style={{ fontWeight: 600 }}>{draft?.role}</div>
              </div>
              {draft?.company && (
                <div style={{ flex: 1 }}>
                  <div className="label" style={{ marginBottom: 2 }}>Company</div>
                  <div style={{ fontWeight: 600 }}>{draft.company}</div>
                </div>
              )}
              <div style={{ flex: 1 }}>
                <div className="label" style={{ marginBottom: 2 }}>Target date</div>
                <div style={{ fontWeight: 600 }}>{fmtDate(draft?.targetDate ?? targetDate)}</div>
              </div>
            </div>

            <div className="col gap-3">
              {!previewShape.skipPowerplay && (
                <div className="phase-strip power">
                  <div style={{ flex: 1 }}>
                    <div className="row gap-2" style={{ marginBottom: 6 }}><span className="h-3">Powerplay</span><Chip variant="power" dot>Phase 1</Chip></div>
                    <div className="label">Day 1 – {previewShape.powerplay} · Foundation fundamentals</div>
                    <div className="row wrap gap-2" style={{ marginTop: 10 }}>
                      {clusters.map(c => <Chip key={c} variant="outline">{clusterLabel(c)}</Chip>)}
                    </div>
                  </div>
                </div>
              )}
              <div className="phase-strip accel">
                <div style={{ flex: 1 }}>
                  <div className="row gap-2" style={{ marginBottom: 6 }}><span className="h-3">Acceleration</span><Chip variant="accel" dot>Phase {previewShape.skipPowerplay ? 1 : 2}</Chip></div>
                  <div className="label">Day {previewShape.powerplay + 1} – {previewShape.powerplay + previewShape.acceleration} · High-ROI interview prep</div>
                  <div className="row wrap gap-2" style={{ marginTop: 10 }}>
                    {(draft?.rounds ?? []).filter(r => r.kind === 'Technical').slice(0, 3).map(r => <Chip key={r.id} variant="outline">{r.name}</Chip>)}
                  </div>
                </div>
              </div>
              <div className="phase-strip final">
                <div style={{ flex: 1 }}>
                  <div className="row gap-2" style={{ marginBottom: 6 }}><span className="h-3">Final Over</span><Chip variant="final" dot>Phase {previewShape.skipPowerplay ? 2 : 3}</Chip></div>
                  <div className="label">Day {previewShape.powerplay + previewShape.acceleration + 1} – {daysUntil} · Mock interviews + resume</div>
                  <div className="row wrap gap-2" style={{ marginTop: 10 }}>
                    <Chip variant="outline">Mock Interview</Chip>
                    <Chip variant="outline">Resume Review</Chip>
                    <Chip variant="outline">Company Scenarios</Chip>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row" style={{ justifyContent: 'space-between', marginTop: 20 }}>
            <Button variant="ghost" onClick={() => router.push('/slog-overs/new/step/2')}>Back</Button>
            <Button variant="accent" onClick={() => router.push('/slog-overs/new/generating')}>
              Generate plan <IcoArrowRight className="icon" />
            </Button>
          </div>
        </SetupShell>
      </div>
    </>
  );
}
