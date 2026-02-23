import { useState } from 'react';
import { Head } from '@inertiajs/inertia-react';

const GALLERY_IMAGES = [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80',
    'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=1200&q=80',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80',
];

const AMENITY_LIST = [
    { icon: '📶', label: 'WiFi gratuit' },
    { icon: '❄️', label: 'Climatisation' },
    { icon: '🅿️', label: 'Parking gratuit' },
    { icon: '🕐', label: 'Réception 24h/24' },
    { icon: '🛁', label: 'Salle de bain privée' },
    { icon: '🗝️', label: 'Accès par carte' },
    { icon: '☕', label: 'Machine à café' },
    { icon: '📺', label: 'TV écran plat' },
];

function ImageGallery() {
    const [active, setActive] = useState(0);
    const [lightbox, setLightbox] = useState(false);

    return (
        <>
            {/* Main gallery grid - Tripster style */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto auto', gap: '8px', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                {/* Big left image */}
                <div style={{ gridRow: '1 / 3', cursor: 'pointer', position: 'relative', overflow: 'hidden', minHeight: '420px' }} onClick={() => { setActive(0); setLightbox(true); }}>
                    <img src={GALLERY_IMAGES[0]} alt="Room" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', display: 'block' }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
                        onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                </div>
                {/* 4 right images */}
                {GALLERY_IMAGES.slice(1, 5).map((img, i) => (
                    <div key={i} style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', height: '204px' }} onClick={() => { setActive(i + 1); setLightbox(true); }}>
                        <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', display: 'block' }}
                            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                        {i === 3 && (
                            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: 'white', fontWeight: '700', fontSize: '0.9rem' }}>+{GALLERY_IMAGES.length - 4} photos</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setLightbox(false)}>
                    <button onClick={() => setLightbox(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
                    <button onClick={e => { e.stopPropagation(); setActive((active - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length); }} style={{ position: 'absolute', left: '1.5rem', background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.5rem' }}>‹</button>
                    <img src={GALLERY_IMAGES[active]} alt="" style={{ maxWidth: '85vw', maxHeight: '85vh', borderRadius: '8px', objectFit: 'contain' }} onClick={e => e.stopPropagation()} />
                    <button onClick={e => { e.stopPropagation(); setActive((active + 1) % GALLERY_IMAGES.length); }} style={{ position: 'absolute', right: '1.5rem', background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.5rem' }}>›</button>
                    <div style={{ position: 'absolute', bottom: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                        {GALLERY_IMAGES.map((_, i) => (
                            <button key={i} onClick={e => { e.stopPropagation(); setActive(i); }} style={{ width: i === active ? '24px' : '8px', height: '8px', borderRadius: '4px', background: i === active ? 'white' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: 0 }} />
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

export default function RoomDetail({ auth, room }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [guests, setGuests] = useState(1);
    const [checkin, setCheckin] = useState('');
    const [checkout, setCheckout] = useState('');

    const tabs = ['overview', 'amenities', 'policies'];
    const tabLabels = { overview: 'Aperçu', amenities: 'Équipements', policies: 'Conditions' };

    const nights = checkin && checkout ? Math.max(0, Math.round((new Date(checkout) - new Date(checkin)) / 86400000)) : 0;
    const total = nights * (room?.price ?? 0) * guests;

    return (
        <>
            <Head title={(room?.name ?? 'Chambre') + ' — RoyalStay'} />
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

            <div style={{ fontFamily: "'DM Sans', sans-serif", background: 'white', minHeight: '100vh' }} onClick={() => setMenuOpen(false)}>

                {/* Navbar */}
                <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                            <a href="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: '700', color: '#1a1a2e', textDecoration: 'none' }}>RoyalStay</a>
                            <div style={{ display: 'flex', gap: '1.75rem' }}>
                                <a href="/chambres" style={{ color: '#64748b', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>Chambres</a>
                                <a href="/#services" style={{ color: '#64748b', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>Services</a>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            {auth?.user ? (
                                <div style={{ position: 'relative' }} onClick={e => { e.stopPropagation(); setMenuOpen(!menuOpen); }}>
                                    <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f8f9fa', border: '1px solid #e2e8f0', borderRadius: '50px', padding: '0.4rem 1rem 0.4rem 0.4rem', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.75rem', fontWeight: '700' }}>{auth.user.name.charAt(0).toUpperCase()}</div>
                                        {auth.user.name.split(' ')[0]}
                                    </button>
                                    {menuOpen && (
                                        <div style={{ position: 'absolute', right: 0, top: '46px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', minWidth: '200px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)', zIndex: 200, overflow: 'hidden' }}>
                                            <a href="/mes-reservations" style={{ display: 'block', padding: '0.75rem 1rem', color: '#333', textDecoration: 'none', fontSize: '0.875rem' }}>📅 Mes réservations</a>
                                            {auth.user.is_admin && <a href="/admin/dashboard" style={{ display: 'block', padding: '0.75rem 1rem', color: '#2563eb', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}>⚙️ Administration</a>}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <a href="/login" style={{ color: '#334155', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500', padding: '0.5rem 1.25rem', border: '1.5px solid #e2e8f0', borderRadius: '50px' }}>Se connecter</a>
                                    <a href="/register" style={{ color: 'white', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '600', padding: '0.5rem 1.25rem', background: '#2563eb', borderRadius: '50px' }}>S'inscrire</a>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Main content */}
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 2rem 4rem' }}>

                    {/* Breadcrumb */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                        <a href="/" style={{ color: '#94a3b8', fontSize: '0.82rem', textDecoration: 'none' }}>← Retour</a>
                        <span style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>›</span>
                        <a href="/chambres" style={{ color: '#94a3b8', fontSize: '0.82rem', textDecoration: 'none' }}>Chambres</a>
                        <span style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>›</span>
                        <span style={{ color: '#1a1a2e', fontSize: '0.82rem', fontWeight: '600' }}>{room?.name}</span>
                    </div>

                    {/* Gallery */}
                    <ImageGallery />

                    {/* Room header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div>
                            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', fontWeight: '700', color: '#1a1a2e', margin: '0 0 0.25rem' }}>{room?.name}</h1>
                            <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
                                {room?.category} • Étage {room?.floor} • {room?.no_places} personnes max
                                {room?.is_view ? ' • Vue panoramique' : ''}
                            </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: '700' }}>Excellent</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                <span style={{ color: '#64748b', fontSize: '0.8rem' }}>1 920 avis</span>
                                <div style={{ background: '#16a34a', borderRadius: '8px', padding: '0.25rem 0.625rem' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'white' }}>9.6</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div style={{ borderBottom: '1px solid #e2e8f0', marginBottom: '2rem', display: 'flex', gap: '0' }}>
                        {tabs.map(tab => (
                            <button key={tab} onClick={() => setActiveTab(tab)} style={{
                                padding: '0.875rem 1.5rem', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600',
                                color: activeTab === tab ? '#2563eb' : '#64748b',
                                borderBottom: activeTab === tab ? '2px solid #2563eb' : '2px solid transparent',
                                marginBottom: '-1px'
                            }}>{tabLabels[tab]}</button>
                        ))}
                    </div>

                    {/* Two-column layout */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem', alignItems: 'start' }}>

                        {/* Left: Tab content */}
                        <div>
                            {activeTab === 'overview' && (
                                <div>
                                    <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1a1a2e', margin: '0 0 1rem' }}>Aperçu de la propriété</h2>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem', marginBottom: '2rem' }}>
                                        {AMENITY_LIST.slice(0, 6).map(a => (
                                            <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                                                <span style={{ fontSize: '1.1rem' }}>{a.icon}</span>
                                                <span style={{ fontSize: '0.875rem', color: '#334155' }}>{a.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {room?.note && (
                                        <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '1.25rem', border: '1px solid #f1f5f9' }}>
                                            <h3 style={{ margin: '0 0 0.5rem', fontSize: '0.9rem', fontWeight: '700', color: '#1a1a2e' }}>Notes</h3>
                                            <p style={{ margin: 0, color: '#64748b', fontSize: '0.875rem', lineHeight: '1.6' }}>{room.note}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'amenities' && (
                                <div>
                                    <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1a1a2e', margin: '0 0 1.25rem' }}>Équipements inclus</h2>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                                        {AMENITY_LIST.map(a => (
                                            <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', background: '#f8fafc', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                                                <span style={{ fontSize: '1.3rem' }}>{a.icon}</span>
                                                <span style={{ fontSize: '0.875rem', color: '#334155', fontWeight: '500' }}>{a.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'policies' && (
                                <div>
                                    <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1a1a2e', margin: '0 0 1.25rem' }}>Conditions de séjour</h2>
                                    {[
                                        { title: 'Check-in / Check-out', desc: 'Arrivée à partir de 15h00 — Départ avant 12h00' },
                                        { title: 'Annulation', desc: 'Annulation gratuite jusqu\'à 48h avant l\'arrivée. Après ce délai, 1 nuit sera facturée.' },
                                        { title: 'Animaux', desc: 'Les animaux de compagnie ne sont pas admis dans l\'établissement.' },
                                        { title: 'Fumeurs', desc: 'Établissement non-fumeur. Espaces fumeurs disponibles à l\'extérieur.' },
                                    ].map(p => (
                                        <div key={p.title} style={{ padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
                                            <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#1a1a2e', marginBottom: '0.25rem' }}>{p.title}</div>
                                            <div style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: '1.5' }}>{p.desc}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right: Booking card */}
                        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '1.75rem', boxShadow: '0 8px 30px rgba(0,0,0,0.08)', position: 'sticky', top: '80px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                <div>
                                    <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1a1a2e' }}>{room?.price} €</span>
                                    <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}> / nuit</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                    <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: '700' }}>Excellent</span>
                                    <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>9.6 • 1 920 avis</span>
                                </div>
                            </div>

                            {/* Date inputs */}
                            <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', marginBottom: '0.75rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid #e2e8f0' }}>
                                    <div style={{ padding: '0.75rem', borderRight: '1px solid #e2e8f0' }}>
                                        <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#1a1a2e', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.2rem' }}>Arrivée</div>
                                        <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: '0.875rem', color: '#334155', width: '100%', background: 'transparent' }} />
                                    </div>
                                    <div style={{ padding: '0.75rem' }}>
                                        <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#1a1a2e', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.2rem' }}>Départ</div>
                                        <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: '0.875rem', color: '#334155', width: '100%', background: 'transparent' }} />
                                    </div>
                                </div>
                                <div style={{ padding: '0.75rem' }}>
                                    <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#1a1a2e', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.2rem' }}>Voyageurs</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <button onClick={() => setGuests(Math.max(1, guests - 1))} style={{ width: '28px', height: '28px', border: '1px solid #e2e8f0', borderRadius: '50%', background: 'white', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                                        <span style={{ fontSize: '0.9rem', color: '#334155', minWidth: '20px', textAlign: 'center' }}>{guests} voyageur{guests > 1 ? 's' : ''}</span>
                                        <button onClick={() => setGuests(Math.min(room?.no_places ?? 10, guests + 1))} style={{ width: '28px', height: '28px', border: '1px solid #e2e8f0', borderRadius: '50%', background: 'white', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                                    </div>
                                </div>
                            </div>

                            <a href={"/reserver/" + room?.id} style={{ display: 'block', textAlign: 'center', background: '#2563eb', color: 'white', padding: '0.875rem', borderRadius: '12px', fontSize: '0.95rem', fontWeight: '700', textDecoration: 'none', marginBottom: '1rem' }}>
                                Réserver maintenant
                            </a>

                            {nights > 0 && (
                                <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                                        <span>{room?.price} € × {nights} nuit{nights > 1 ? 's' : ''} × {guests} pers.</span>
                                        <span style={{ fontWeight: '600', color: '#1a1a2e' }}>{total} €</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', fontWeight: '700', color: '#1a1a2e', fontSize: '0.9rem' }}>
                                        <span>Total</span>
                                        <span>{total} €</span>
                                    </div>
                                </div>
                            )}

                            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.78rem', margin: '0.875rem 0 0' }}>Aucun frais caché • Annulation gratuite</p>
                        </div>
                    </div>
                </div>

                <footer style={{ background: '#0f172a', padding: '3rem 2rem', textAlign: 'center' }}>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'white', margin: '0 0 0.5rem' }}>RoyalStay</p>
                    <p style={{ color: '#475569', fontSize: '0.85rem', margin: 0 }}>© 2026 RoyalStay. Tous droits réservés.</p>
                </footer>
            </div>
        </>
    );
}