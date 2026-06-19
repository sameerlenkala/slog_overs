import { Topbar } from '@/components/shell/Topbar/Topbar';
export default function FoundationPage() {
  return (
    <>
      <Topbar crumbs={['Winnify', 'Foundation']} />
      <div className="viewport"><div className="viewport-inner">
        <div className="page-h"><div><h1>Foundation</h1></div></div>
        <div className="card card-pad muted">Foundation content library.</div>
      </div></div>
    </>
  );
}
