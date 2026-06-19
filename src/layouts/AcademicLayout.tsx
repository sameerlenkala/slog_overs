import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import HODSidebar from '@/components/layout/HODSidebar';
import FacultySidebar from '@/components/layout/FacultySidebar';

export default function AcademicLayout() {
  const location = useLocation();
  
  // Determine which sidebar to show based on route
  const isHOD = location.pathname.includes('/academic/hod');
  const isFaculty = location.pathname.includes('/academic/faculty');
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        {isHOD && <HODSidebar />}
        {isFaculty && <FacultySidebar />}
        <main className="flex-1 ml-0 md:ml-[240px] bg-background min-h-[calc(100vh-56px)] overflow-x-hidden min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
