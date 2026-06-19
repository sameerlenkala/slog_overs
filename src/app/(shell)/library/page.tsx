import { Topbar } from '@/components/shell/Topbar/Topbar';
export default function LibraryPage() {
  return (
    <>
      <Topbar crumbs={['Winnify', 'Role Library']} />
      <div className="viewport"><div className="viewport-inner">
        <div className="page-h"><div><h1>Role Library</h1></div></div>
        <div className="card card-pad muted">Browse all roles and interview patterns.</div>
      </div></div>
    </>
  );
}
