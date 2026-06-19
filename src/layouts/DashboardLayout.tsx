import { Outlet } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import AskAI from '@/components/common/AskAI';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 ml-0 md:ml-[240px] bg-background min-h-[calc(100vh-56px)] overflow-x-hidden min-w-0">
          <Outlet />
        </main>
      </div>
      <AskAI />
    </div>
  );
}
