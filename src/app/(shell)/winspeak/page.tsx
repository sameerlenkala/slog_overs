import { Topbar } from '@/components/shell/Topbar/Topbar';
export default function WinSpeakPage() {
  return (
    <>
      <Topbar crumbs={['Winnify', 'WinSpeak']} />
      <div className="viewport"><div className="viewport-inner">
        <div className="page-h"><div><h1>WinSpeak</h1></div></div>
        <div className="card card-pad muted">WinSpeak module — embedded separately.</div>
      </div></div>
    </>
  );
}
