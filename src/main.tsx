import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Copy, Heart, Home, MapPin, Menu, Phone, Share2, UsersRound, X } from 'lucide-react';
import './style.css';
import './redesign.css';

const weddingMap = 'https://maps.app.goo.gl/iuEFSA7aAui51HjC6';
const receptionMap = 'https://maps.app.goo.gl/a5tmewsSCghXJDeDA';
const nav = [['home', 'শুভ বিবাহ'], ['couple', 'বর ও কনে'], ['invitation', 'নিমন্ত্রণ পত্র'], ['events', 'অনুষ্ঠানসূচি'], ['venues', 'অনুষ্ঠানের স্থান'], ['family', 'অভ্যর্থনায়'], ['contact', 'প্রয়োজনে'], ['blessings', 'আশীর্বাদ']];
const pageOrder = nav.map(([key]) => key);
const receptionCalendar = () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//BN',
    'BEGIN:VEVENT',
    'UID:joyonto-debi-reception-20261212',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261212T070000Z',
    'DTEND:20261212T100000Z',
    'SUMMARY:মঙ্গলাচরণ ও প্রীতিভোজ — জয়ন্ত ও দেবী',
    'LOCATION: শিবপাশা\\, নবীগঞ্জ\\, হবিগঞ্জ',
    'DESCRIPTION:জয়ন্ত ও দেবীর বৌভাত ও প্রীতিভোজ অনুষ্ঠান',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'joyonto-debi-reception.ics';
  a.click();
  URL.revokeObjectURL(url);
};
const initialPage = new URLSearchParams(window.location.search).get('page') || 'home';
const bengali = (n: number) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);
function Butterfly() { return <svg className="butterfly-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 15C10 4 3 4 3 10c0 5 6 8 13 7C9 19 6 23 8 27c2 4 8 1 8-9 0 10 6 13 8 9 2-4-1-8-8-10 7 1 13-2 13-7 0-6-7-6-13 5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M16 13v10M13 8l3 5 3-5M11 22l5-4 5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg> }

function Motif({ light = false }: { light?: boolean }) { return <div className={'motif ' + (light ? 'motif-light' : '')} aria-hidden="true"><span>✦</span><i></i><span className="motif-flower">❀</span><i></i><span>✦</span></div> }
function Petals({ gold = false }: { gold?: boolean }) { return <div className="petals" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i} className={gold ? 'gold-petal' : ''} style={{ '--i': i } as React.CSSProperties}>✿</span>)}</div> }
function SectionHead({ eyebrow, title, light = false }: { eyebrow: string, title: string, light?: boolean }) { return <div className={'section-head ' + (light ? 'light' : '')}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><Motif light={light} /></div> }

function Countdown() {
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.floor((Date.UTC(2026, 11, 10, 0, 39, 0) - Date.now()) / 1000)));
  useEffect(() => { const id = window.setInterval(() => setRemaining(Math.max(0, Math.floor((Date.UTC(2026, 11, 10, 0, 39, 0) - Date.now()) / 1000))), 1000); return () => window.clearInterval(id) }, []);
  if (!remaining) return <p className="countdown-finished">শুভ পরিণয় — নবদম্পতিকে আশীর্বাদ করুন</p>;
  const units = [['দিন', Math.floor(remaining / 86400)], ['ঘণ্টা', Math.floor(remaining % 86400 / 3600)], ['মিনিট', Math.floor(remaining % 3600 / 60)], ['সেকেন্ড', remaining % 60]] as const;
  return <div className="countdown" role="timer" aria-label="বিবাহের বাকি সময়">{units.map(([label, value]) => <div className="count-unit" key={label}><strong>{bengali(value).padStart(2, '০')}</strong><small>{label}</small></div>)}</div>
}

function Welcome({ onOpen }: { onOpen: () => void }) { const [opening, setOpening] = useState(false); return <div className={'welcome ' + (opening ? 'opening' : '')} role="dialog" aria-modal="true" aria-label="বিবাহের নিমন্ত্রণ পত্র"><Petals gold /><div className="welcome-frame"><div className="welcome-content"><img className="welcome-palki" src="/images/palki.svg" alt="পালকি" /><p className="sacred butterfly-line"><Butterfly /><span>শ্রী শ্রী প্রজাপতয়ে নম:</span><Butterfly /></p><Motif light /><p className="welcome-kicker">পরিবারের পক্ষ থেকে আপনাকে</p><h1>শুভ বিবাহ</h1><p className="welcome-names">শ্রীমান জয়ন্ত রায় চৌধুরী <em>ও</em> শ্রীমতী দেবী রায়</p><p className="welcome-date">২২শে অগ্রহায়ণ, ১৪৩৩ বঙ্গাব্দ</p><button className="primary-btn" onClick={() => { if (!opening) { setOpening(true); window.setTimeout(onOpen, 680) } }} disabled={opening}>নিমন্ত্রণ পত্র খুলুন <span aria-hidden="true">✧</span></button></div></div><p className="welcome-foot">একটি নতুন পথচলার শুভ সূচনা</p></div> }

function App() {
  const [page, setPage] = useState(pageOrder.includes(initialPage) ? initialPage : 'home');
  const [opened, setOpened] = useState(() => initialPage !== 'home' || sessionStorage.getItem('invitationOpened') === '1'), [menu, setMenu] = useState(false), [shared, setShared] = useState(false);
  useEffect(() => { const onPop = () => { const next = new URLSearchParams(window.location.search).get('page') || 'home'; setPage(pageOrder.includes(next) ? next : 'home') }; window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop) }, []);
  useEffect(() => { document.title = (nav.find(([key]) => key === page)?.[1] || 'শুভ বিবাহ') + ' — জয়ন্ত ও দেবী' }, [page]);
  useEffect(() => { const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }), { threshold: .1 }); document.querySelectorAll('.reveal').forEach(el => obs.observe(el)); return () => obs.disconnect() }, [opened, page]);
  useEffect(() => { document.body.classList.toggle('locked', !opened); return () => document.body.classList.remove('locked') }, [opened]);
  const open = () => { sessionStorage.setItem('invitationOpened', '1'); setOpened(true) };
  const go = (next: string) => { if (!pageOrder.includes(next)) return; window.history.pushState({}, '', next === 'home' ? window.location.pathname : window.location.pathname + '?page=' + next); setPage(next); setMenu(false); window.scrollTo({ top: 0, behavior: 'instant' }) };
  const pageIndex = pageOrder.indexOf(page);
  const pageLink = (key: string) => key === 'home' ? window.location.pathname : '?page=' + key;
  const share = async () => { const data = { title: 'শুভ বিবাহ — জয়ন্ত ও দেবী', text: 'জয়ন্ত ও দেবীর শুভ বিবাহে আপনাদের সাদর আমন্ত্রণ। ৯ই ডিসেম্বর, ২০২৬।', url: window.location.href }; try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(window.location.href); setShared(true); window.setTimeout(() => setShared(false), 2500) } } catch { } };
  const calendar = () => { const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//BN', 'BEGIN:VEVENT', 'UID:joyonto-debi-wedding-20261209', 'DTSTAMP:20261201T000000Z', 'DTSTART:20261208T225904Z', 'DTEND:20261209T003954Z', 'SUMMARY:শুভ বিবাহ — জয়ন্ত ও দেবী', 'LOCATION:মধ্যসমত\, ইনাতগঞ্জ\, নবীগঞ্জ\, হবিগঞ্জ', 'DESCRIPTION:জয়ন্ত ও দেবীর শুভ বিবাহ', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'); const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = 'joyonto-debi-wedding.ics'; a.click(); URL.revokeObjectURL(url) };
  return <><div className={'welcome-shell ' + (opened ? 'is-open' : '')}>{!opened && <Welcome onOpen={open} />}</div><div className="site-shell">
    <header className="site-header"><a className="brand" href={pageLink("home")} onClick={e => { e.preventDefault(); go("home") }} aria-label="প্রথমে যান"><img src="/images/palki.svg" alt="" /><span>জয়ন্ত <b>ও</b> দেবী</span></a><nav className={menu ? 'nav-open' : ''} aria-label="প্রধান নেভিগেশন">{nav.map(([key, label]) => <a href={pageLink(key)} className={page === key ? 'active' : ''} aria-current={page === key ? 'page' : undefined} key={key} onClick={e => { e.preventDefault(); go(key) }}>{label}</a>)}</nav><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}>{menu ? <X /> : <Menu />}</button></header>
    <main className="page-main" key={page}>
      {page === 'home' && <section id="hero" className="hero"><div className="hero-leaves hero-leaves-left" /><div className="hero-leaves hero-leaves-right" /><Petals /><div className="hero-card reveal"><div className="card-inner"><div className="hero-top-ornament butterfly-line"><Butterfly /><span>শ্রী শ্রী প্রজাপতয়ে নম:</span><Butterfly /></div><p className="hero-overline">স্নেহ ও আশীর্বাদের এক সুন্দর দিনে</p><h1>শুভ বিবাহ</h1><Motif /><p className="hero-intro">দুই হৃদয়ের নতুন পথচলায়</p><div className="hero-names"><span>শ্রীমান জয়ন্ত রায় চৌধুরী</span><em>ও</em><span>শ্রীমতী দেবী রায়</span></div><div className="hero-date"><span>৯ই ডিসেম্বর, ২০২৬</span><i></i><span>বুধবার</span></div><p className="countdown-label">শুভ মুহূর্তের অপেক্ষায়</p><Countdown /><a className="text-link" href={pageLink("invitation")} onClick={e => { e.preventDefault(); go("invitation") }}>নিমন্ত্রণ পত্র পড়ুন <ChevronRight size={19} /></a></div></div><div className="hero-side-caption">২২শে অগ্রহায়ণ · ১৪৩৩ বঙ্গাব্দ</div></section>}
      {page === 'couple' && (
  <section id="couple" className="couple-section">
    <div className="marigold-strand" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => <span key={i}>✿</span>)}
    </div>
    <div className="section-wrap">
      <SectionHead eyebrow="দুই পরিবারের আনন্দে" title="বর ও কনে" light />
      <div className="couple-layout">
        <article className="person-card groom-card reveal">
          <div className="role-header groom-role" aria-label="বর">
  <span className="role-line" aria-hidden="true" />
  <span className="role-pill">
    <span className="role-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 15c0-5 3.5-8 7-8s7 3 7 8" />
        <path d="M8.5 11.5c2-1.5 5-1.5 7 0" />
        <path d="M12 4v3" />
        <path d="M16.5 15c2.2.3 3.5 1.6 3.5 3.2" />
      </svg>
    </span>
    <h2 className="role-title">বর</h2>
  </span>
  <span className="role-line" aria-hidden="true" />
</div>
          <h3>শ্রীমান জয়ন্ত রায় চৌধুরী</h3>
          {/* <p className="qualification"><GraduationCap size={18} /> এম.এস.এস (রাষ্ট্রবিজ্ঞান), এম.সি. কলেজ</p> */}
          <div className="person-rule" />
          <p className="profile-detail"><UsersRound size={18} /><span>পিতা:</span> শ্রীযুক্ত তাপস রায় চৌধুরী</p>
          <p className="profile-detail"><Heart size={18} /><span>মাতা:</span> শ্রীযুক্তা টিটু রায় চৌধুরী</p>
          <p className="profile-detail"><Home size={18} /><span>বর্তমান নিবাস:</span> ইনাতগঞ্জ বাজার, নবীগঞ্জ, হবিগঞ্জ</p>
          <div className="profile-detail">
            <MapPin size={18} />
            <div>
              <span>স্থায়ী নিবাস:</span>
              <p>গ্রাম: ভাটী সমীপুর,<br />থানা: আজমিরীগঞ্জ, জেলা: হবিগঞ্জ</p>
            </div>
          </div>
        </article>

        <div className="couple-art reveal">
          <div className="art-arch">
            <img src="/images/invitation-reference.jpg" alt="ঐতিহ্যবাহী বাঙালি বর ও কনের চিত্রণ" loading="lazy" />
          </div>
          <span className="art-seal"><img src="/images/palki.svg" alt="" /></span>
        </div>

        <article className="person-card bride-card reveal ">
          <div className="role-header bride-role" aria-label="কনে">
  <span className="role-line" aria-hidden="true" />
  <span className="role-pill">
    <span className="role-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5c2.2 2.6 2.2 5.4 0 8-2.2-2.6-2.2-5.4 0-8Z" />
        <path d="M12 13c2.5-2 6-1.5 7.5 1-2 2.5-5 3-7.5-1Z" />
        <path d="M12 13c-2.5-2-6-1.5-7.5 1 2 2.5 5 3 7.5-1Z" />
        <path d="M8.5 17.5h7" />
      </svg>
    </span>
    <h2 className="role-title">কনে</h2>
  </span>
  <span className="role-line" aria-hidden="true" />
</div>
          <h3>শ্রীমতী দেবী রায়</h3>
          {/* <p className="qualification"><GraduationCap size={18} /> এম.এস.এস (ইকোনমিকস), মৌলভীবাজার সরকারি কলেজ</p> */}
          <div className="person-rule" />
          <p className="profile-detail"><UsersRound size={18} /><span>পিতা:</span> শ্রীযুক্ত বিরেন্দ্র রায়</p>
          <p className="profile-detail"><Heart size={18} /><span>মাতা:</span> শ্রীযুক্তা রেবা রায়</p>
          <div className="profile-detail">
            <MapPin size={18} />
            <div>
              <span>নিবাস:</span>
              <p>গ্রাম—মধ্যসমত,<br />ইনাতগঞ্জ, থানা—নবীগঞ্জ, জেলা—হবিগঞ্জ</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
)}
      {page === 'invitation' && (
  <section id="invitation" className="invitation-section">
    <div className="section-wrap">
      <SectionHead eyebrow="আপনাদের প্রতি" title="নিমন্ত্রণ পত্র" />
      <article className="letter reveal">
        <div className="letter-border">
          <div className="letter-inner">
            <p className="letter-sacred butterfly-line">
              <Butterfly />
              <span>শ্রী শ্রী প্রজাপতয়ে নমঃ</span>
              <Butterfly />
            </p>
            <Motif />
            <h3 className="letter-heading">যথাবিহিত সম্মানপূর্বক নিবেদনমিদং</h3>

            <div className="letter-copy">
              <p className="letter-salutation">মহাশয়/মহাশয়া,</p>
              <p>
                শ্রীশ্রীপ্রজাপতির আশীর্বাদে ও মাঙ্গলিক আচারে সনাতন ধর্মের পবিত্র বেদামন্ত্র উচ্চারণের মধ্য দিয়ে নির্ধারিত শুভলগ্নে আগামী{' '}
                <span className="letter-highlight">২২শে অগ্রহায়ণ ১৪৩৩ বাং, (০৯ ডিসেম্বর ২০২৬ ইং) বুধবার</span> আমার জ্যেষ্ঠপুত্র,{' '}
                <span className="letter-highlight">জয়ন্ত রায় চৌধুরীর</span> সহিত মধ্যসমত নিবাসী শ্রীযুক্ত বিরেন্দ্র রায়ের কনিষ্ঠা কন্যা{' '}
                <span className="letter-highlight">দেবী রায়ের</span> শুভ পরিণয় অনুষ্ঠিত হইবে।
              </p>
              <p>
                উক্ত মাঙ্গলিক অনুষ্ঠানে আপনি সবান্ধবে উপস্থিত থাকিয়া নবদম্পতিকে আশীর্বাদ ও প্রীতিভোজনে অংশগ্রহণ করিয়া আমাদের বাধিত করিবেন।
              </p>
              <p className="letter-apology">পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।</p>

              <div className="signature">
                <p className="signature-lead">বিনয়াবনত—</p>
                <div className="signature-names">
                  <p>তাপস রায় চৌধুরী</p>
                  <span className="signature-and">ও</span>
                  <p>টিটু রায় চৌধুরী</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
)}
      {page === 'events' && (
  <section id="events" className="events-section">
    <div className="section-wrap">
      <SectionHead eyebrow="উৎসবের শুভক্ষণ" title="অনুষ্ঠানসূচি" />
      <div className="events-grid">
        <article className="event-card wedding-event reveal">
          <div className="event-symbol" aria-hidden="true">
            <Heart size={26} />
          </div>
          <p className="event-type">বিবাহের অনুষ্ঠান</p>
          <h3>শুভ বিবাহ</h3>
          <Motif />
          <dl>
            <div>
              <dt>তারিখ</dt>
              <dd>২২শে অগ্রহায়ণ, ১৪৩৩ বঙ্গাব্দ</dd>
            </div>
            <div>
              <dt>ইংরেজি তারিখ</dt>
              <dd>৯ই ডিসেম্বর, ২০২৬ খ্রিষ্টাব্দ (বুধবার)</dd>
            </div>
            <div>
              <dt>বিবাহ লগ্ন</dt>
              <dd className="event-time">
                শেষরাত্রি ০৪টা ৫৯ মিনিট ০৪ সেকেন্ড গতে ০৬টা ৩৯ মিনিট ৫৪ সেকেন্ডের মধ্যে
              </dd>
            </div>
            <div>
              <dt>বিবাহ বাসর</dt>
              <dd>মধ্যসমত, ইনাতগঞ্জ, নবীগঞ্জ, হবিগঞ্জ</dd>
            </div>
          </dl>
          <div className="event-actions">
            <button className="event-action" onClick={calendar}>
              ক্যালেন্ডারে যোগ করুন <CalendarDays size={17} />
            </button>
            <a
              className="event-map-link"
              href={weddingMap}
              target="_blank"
              rel="noopener noreferrer"
            >
              লোকেশন দেখুন <MapPin size={16} />
            </a>
          </div>
        </article>

        <article className="event-card reception-event reveal">
          <div className="event-symbol" aria-hidden="true">
            <UsersRound size={26} />
          </div>
          <p className="event-type">প্রীতিভোজের অনুষ্ঠান</p>
          <h3>মঙ্গলাচরণ</h3>
          <Motif light />
          <dl>
            <div>
              <dt>তারিখ</dt>
              <dd>২৫শে অগ্রহায়ণ, ১৪৩৩ বঙ্গাব্দ</dd>
            </div>
            <div>
              <dt>ইংরেজি তারিখ</dt>
              <dd>১২ই ডিসেম্বর, ২০২৬ খ্রিষ্টাব্দ (শনিবার)</dd>
            </div>
            <div>
              <dt>প্রীতিভোজ</dt>
              <dd className="event-time">দুপুর ১টা হইতে</dd>
            </div>
            <div>
              <dt>অনুষ্ঠানের স্থান</dt>
              <dd>শিবপাশা, নবীগঞ্জ, হবিগঞ্জ</dd>
            </div>
          </dl>
          <div className="event-actions">
            <button className="event-action" onClick={receptionCalendar}>
              ক্যালেন্ডারে যোগ করুন <CalendarDays size={17} />
            </button>
            <a
              className="event-map-link"
              href={receptionMap}
              target="_blank"
              rel="noopener noreferrer"
            >
              লোকেশন দেখুন <MapPin size={16} />
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
)}
      {page === 'venues' && <section id="venues" className="venues-section"><div className="section-wrap"><SectionHead eyebrow="আসার ঠিকানা" title="অনুষ্ঠানের স্থান" /><div className="venue-grid"><article className="venue-card reveal"><div className="venue-map" aria-hidden="true"><span className="map-pin"><MapPin size={28} /></span></div><div className="venue-info"><span className="venue-number">বিবাহের স্থান</span><h3>বিবাহ বাসর</h3><p>মধ্যসমত, ইনাতগঞ্জ, নবীগঞ্জ, হবিগঞ্জ</p><a href={weddingMap} target="_blank" rel="noopener noreferrer">Google Maps-এ দেখুন <MapPin size={16} /></a></div></article><article className="venue-card reveal"><div className="venue-map second" aria-hidden="true"><span className="map-pin"><MapPin size={28} /></span></div><div className="venue-info"><span className="venue-number">প্রীতিভোজের স্থান</span><h3>বৌভাত ও প্রীতিভোজ</h3><p>শিবপাশা, নবীগঞ্জ, হবিগঞ্জ</p><a href={receptionMap} target="_blank" rel="noopener noreferrer">Google Maps-এ দেখুন <MapPin size={16} /></a></div></article></div></div></section>}
      {page === 'family' && <section className="family-section"><div className="family-panel reveal"><span className="family-flower">✿</span><SectionHead eyebrow="পরিবারের পক্ষ থেকে" title="অভ্যর্থনায়" light /><div className="family-names"><p>তাপস রায় চৌধুরী</p><span>✧</span><p>টিটু রায় চৌধুরী</p><span>✧</span><p>অন্তু রায় চৌধুরী</p></div><span className="family-flower bottom">✿</span></div></section>}
      {page === 'contact' && <section id="contact" className="contact-section"><div className="section-wrap"><SectionHead eyebrow="যেকোনো জিজ্ঞাসায়" title="প্রয়োজনে" /><p className="contact-subtitle">অনুষ্ঠান সম্পর্কে জানতে আমাদের সঙ্গে যোগাযোগ করুন</p><div className="contact-grid"><a className="contact-card reveal" href="tel:+8801717698708"><span className="phone-icon"><Phone size={25} /></span><span className="contact-name">তাপস রায় চৌধুরী</span><span className="phone-number">০১৭১৭৬৯৮৭০৮</span><span className="call-text">কল করুন</span></a><a className="contact-card reveal" href="tel:+8801710907476"><span className="phone-icon"><Phone size={25} /></span><span className="contact-name">অন্তু রায় চৌধুরী</span><span className="phone-number">০১৭১০৯০৭৪৭৬</span><span className="call-text">কল করুন</span></a></div></div></section>}
      {page === 'blessings' && <section className="closing-section"><Petals gold /><div className="closing-inner reveal"><div className="closing-ornament"><span className="brand closing-logo" aria-hidden="true"><img src="/images/palki.svg" alt="" /><span>জয়ন্ত <b>ও</b> দেবী</span></span></div><p className="eyebrow">সপরিবারে উপস্থিত থাকবেন</p><h2>আপনাদের সাদর আমন্ত্রণ</h2><Motif light /><p className="closing-message">আপনাদের উপস্থিতি ও আশীর্বাদ নবদম্পতির নতুন জীবনের পথচলাকে আরও আনন্দময় করে তুলবে।</p><p className="closing-blessing">শুভ পরিণয়</p><p className="closing-names">জয়ন্ত <span>ও</span> দেবী</p><button className="share-btn" onClick={share}>{shared ? <Check size={18} /> : <Share2 size={18} />} {shared ? 'লিংক কপি হয়েছে' : 'নিমন্ত্রণ শেয়ার করুন'}</button></div></section>}
    </main><div className="page-controls"><span className="page-count">{bengali(pageIndex + 1)} / {bengali(pageOrder.length)}</span><div className="page-control-buttons">{pageIndex > 0 && <a href={pageLink(pageOrder[pageIndex - 1])} onClick={e => { e.preventDefault(); go(pageOrder[pageIndex - 1]) }}><ChevronLeft size={19} /> {nav[pageIndex - 1][1]}</a>}{pageIndex < pageOrder.length - 1 && <a className="next-page" href={pageLink(pageOrder[pageIndex + 1])} onClick={e => { e.preventDefault(); go(pageOrder[pageIndex + 1]) }}>{nav[pageIndex + 1][1]} <ChevronRight size={19} /></a>}</div></div><nav className="mobile-tabbar" aria-label="দ্রুত নেভিগেশন">{[['home', 'শুরু', <Home size={20} />], ['couple', 'বর-কনে', <Heart size={20} />], ['events', 'অনুষ্ঠান', <CalendarDays size={20} />], ['contact', 'যোগাযোগ', <Phone size={20} />]].map(([key, label, icon]) => <a key={String(key)} href={pageLink(String(key))} className={page === key ? 'active' : ''} onClick={e => { e.preventDefault(); go(String(key)) }}>{icon}<span>{label}</span></a>)}</nav><footer><div className="footer-flourish">✦ ─ ❀ ─ ✦</div><p>With love and blessings</p><p>Website by <a href="https://www.anturoychowdhury.me" target="_blank" rel="noopener noreferrer">Antu Roy Chowdhury</a></p></footer><div className="floating-controls"><button onClick={share} aria-label="নিমন্ত্রণ শেয়ার করুন">{shared ? <Check size={19} /> : <Copy size={19} />}</button></div></div></>;
}

createRoot(document.getElementById('root')!).render(<App />);