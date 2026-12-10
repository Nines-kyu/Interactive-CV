import { Suspense } from 'react';
import './App.css'
import { Outlet } from 'react-router-dom';
import ProfileSideBar from './Components/ProfileSideBar/ProfileSideBar';
import Navigation from './Components/Navigation/Navigation';

function App() {
  return (
    <div className="flex flex-col min-h-dvh bg-deepSeaBlack px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden">
      <div className="w-full max-w-[1660px] lg:max-h-[90dvh] lg:min-h-[750px] rounded-2xl flex flex-col lg:flex-row overflow-hidden mx-auto">
        {/* Sidebar */}
        <aside className="w-full lg:w-1/6 lg:min-w-[220px] lg:max-w-[280px] bg-midGray flex items-start justify-center p-3 shrink-0 overflow-y-auto overflow-x-hidden min-h-0">
          <ProfileSideBar />
        </aside>
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden min-h-0">
          <Navigation />
          <main className="flex-1 overflow-y-auto">
            <Suspense fallback={<p className="p-6 text-steelGray" role="status">Loading…</p>}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App
