import { useEffect, useRef, useState, type ReactNode } from 'react';
import { sectionMeta, viewerProfiles, type ProfileId, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { ProfileAvatar } from './ProfileSelector';

export default function Navbar({ order, profileId, onSwitch }: { order: SectionId[]; profileId: ProfileId; onSwitch: (id: ProfileId) => void }) {
  const [openMenu, setOpenMenu] = useState<'profile' | 'more' | null>(null);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('top');
  const dockRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      setHidden(true);
      setOpenMenu(null);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHidden(false), 200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...order].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [order]);

  useEffect(() => {
    if (!openMenu) return;
    const close = (event: PointerEvent) => { if (!dockRef.current?.contains(event.target as Node)) setOpenMenu(null); };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [openMenu]);

  const go = (id: string) => { setOpenMenu(null); scrollTo(`#${id}`, { offset: 0 }); };
  const current = viewerProfiles.find((p) => p.id === profileId)!;
  const items = [
    { id: 'top', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'person' },
    { id: 'originals', label: 'Projects', icon: 'grid' },
    { id: 'skills', label: 'Skills', icon: 'code' },
  ];

  return (
    <nav ref={dockRef} aria-label="Quick navigation" className={`mobile-dock ${hidden ? 'is-hidden' : ''}`}>
      {openMenu === 'profile' && (
        <div className="mobile-dock-profiles" role="menu" aria-label="Switch profile">
          {viewerProfiles.map((p) => (
            <button key={p.id} type="button" role="menuitem" onClick={() => { onSwitch(p.id); setOpenMenu(null); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-white/10">
              <ProfileAvatar id={p.id} size="sm" /><span className="text-sm font-medium text-bone">{p.name}</span>
            </button>
          ))}
        </div>
      )}
      {openMenu === 'more' && (
        <div className="mobile-dock-profiles" role="menu" aria-label="More sections">
          {order.filter((id) => !items.some((item) => item.id === id)).map((id) => (
            <button key={id} type="button" role="menuitem" onClick={() => go(id)} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-bone hover:bg-white/10">{sectionMeta[id].nav}</button>
          ))}
          <button type="button" role="menuitem" onClick={() => go('contact')} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-bone hover:bg-white/10">Let’s Build</button>
        </div>
      )}
      {items.map((item) => (
        <button key={item.id} type="button" onClick={() => go(item.id)} aria-current={active === item.id ? 'page' : undefined} className={`mobile-dock-item ${active === item.id && !openMenu ? 'is-active' : ''}`}>
          <DockIcon name={item.icon} /><span>{item.label}</span>
        </button>
      ))}
      <button type="button" onClick={() => setOpenMenu(openMenu === 'more' ? null : 'more')} aria-expanded={openMenu === 'more'} aria-haspopup="menu" className={`mobile-dock-item ${openMenu === 'more' ? 'is-active' : ''}`}>
        <DockIcon name="more" /><span>More</span>
      </button>
      <button type="button" onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')} aria-expanded={openMenu === 'profile'} aria-haspopup="menu" aria-label={`Profile: ${current.name}`} className={`mobile-dock-item ${openMenu === 'profile' ? 'is-active' : ''}`}>
        <span className="mobile-dock-avatar"><ProfileAvatar id={profileId} size="sm" /></span><span>Profile</span>
      </button>
    </nav>
  );
}

function DockIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
    person: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-2a7 7 0 0 1 14 0v2z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    code: <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18" />,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
