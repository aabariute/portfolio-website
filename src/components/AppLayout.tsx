import { Outlet } from 'react-router-dom';
import Canvas from './Canvas';
import Footer from './Footer';
import Header from './Header';
import SocialLinks from './SocialLinks';

export default function AppLayout() {
  return (
    <div className="font-outfit bg-[var(--color-grey-300)] tracking-wider text-[var(--color-grey-800)] antialiased">
      <Canvas />
      <Header />
      <SocialLinks />

      <main className="mx-auto flex min-h-screen max-w-7xl flex-col pt-24 pb-12">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
