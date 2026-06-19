import { Topbar } from '@/components/shell/Topbar/Topbar';

export default function HomePage() {
  return (
    <>
      <Topbar crumbs={['Winnify', 'Home']} />
      <div className="viewport"><div className="viewport-inner">
        <div className="page-h"><div><h1>Home</h1><p className="sub">Your Winnify dashboard</p></div></div>
        <div className="card card-pad muted" style={{ fontSize: 14 }}>Home dashboard coming soon.</div>
      </div></div>
    </>
  );
}
