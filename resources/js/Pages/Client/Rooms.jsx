import { useState } from 'react';
import { Head } from '@inertiajs/inertia-react';

const ROOM_IMAGES = [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=800&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
];

const AMENITIES = ['WiFi gratuit', 'Climatisation', 'Petit-déjeuner', 'Parking', 'Salle de bain privée', 'Accès 24h/24'];

function RoomCard({ room, index }) {
    const [hovered, setHovered] = useState(false);
    const img = ROOM_IMAGES[index % ROOM_IMAGES.length];
    const score = (9.2 + ((index * 0.15) % 0.8)).toFixed(1);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: 'white', borderRadius: '16px', overflow: 'hidden',
                boxShadow: hovered ? '0 20px 50px rgba(0,0,0,0.13)' : '0 2px 16px rgba(0,0,0,0.06)',
                transition: 'all 0.3s ease', transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
                cursor: 'pointer'
            }}
        >
            <a href={"/chambre/" + room.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
                    <img src={img} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.07)' : 'scale(1)' }} />
                    <div style={{ position: 'absolute', top: '0.875rem', right: '0.875rem', background: 'white', borderRadius: '8px', padding: '0.25rem 0.6rem', fontSize: '0.72rem', fontWeight: '700', color: '#2563eb' }}>
                        {room.category}
                    </div>
                    {room.is_view && (
                        <div style={{ position: 'absolute', bottom: '0.875rem', left: '0.875rem', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '0.25rem 0.6rem', fontSize: '0.7rem', fontWeight: '600', color: 'white' }}>
                            🌅 Vue panoramique
                        </div>
                    )}
                </div>
                <div style={{ padding: '1.125rem 1.25rem 1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#1a1a2e', fontFamily: "'Playfair Display', serif" }}>{room.name}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.1rem' }}>
                            <span style={{ fontSize: '0.65rem', color: '#16a34a', fontWeight: '700' }}>Excellent</span>
                            <div style={{ background: '#16a34a', borderRadius: '8px', padding: '0.15rem 0.5rem' }}>
                                <span style={{ fontSize: '0.78rem', fontWeight: '800', color: 'white' }}>{score}</span>
                            </div>
                        </div>
                    </div>
                    <p style={{ margin: '0 0 0.75rem', color: '#94a3b8', fontSize: '0.8rem' }}>
                        Étage {room.floor} • {room.no_places} pers. max
                    </p>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                        {AMENITIES.slice(0, 3).map(a => (
                            <span key={a} style={{ background: '#f1f5f9', borderRadius: '6px', padding: '0.18rem 0.5rem', fontSize: '0.7rem', color: '#64748b', fontWeight: '500' }}>{a}</span>
                        ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.875rem', borderTop: '1px solid #f1f5f9' }}>
                        <div>
                            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1a1a2e' }}>{room.price} €</span>
                            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}> / nuit</span>
                        </div>
                        <a href={"/reserver/" + room.id}
                            onClick={e => e.stopPropagation()}
                            style={{ background: '#2563eb', color: 'white', padding: '0.5rem 1.125rem', borderRadius: '10px', fontSize: '0.82rem', fontWeight: '600', textDecoration: 'none' }}>
                            Réserver
                        </a>
                    </div>
                </div>
            </a>
        </div>
    );
}

export default function Rooms({ auth, rooms }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [filter, setFilter] = useState('all');
    const [view, setView] = useState('grid'); // 'grid' | 'list'

    const categories = rooms ? [...new Set(rooms.map(r => r.category).filter(Boolean))] : [];
    const filtered = filter === 'all' ? rooms : (rooms || []).filter(r => r.category === filter);

    return (
        <>
            <Head title="Chambres — RoyalStay" />
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

            <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#f8fafc', minHeight: '100vh' }} onClick={() => setMenuOpen(false)}>

                {/* Navbar */}
                <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                            <a href="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: '700', color: '#1a1a2e', textDecoration: 'none' }}>RoyalStay</a>
                            <div style={{ display: 'flex', gap: '1.75rem' }}>
                                <a href="/chambres" style={{ color: '#2563eb', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '600', borderBottom: '2px solid #2563eb', paddingBottom: '2px' }}>Chambres</a>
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

                {/* Header */}
                <div style={{ background: 'white', borderBottom: '1px solid #f1f5f9', padding: '2rem 2rem 0' }}>
                    <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <a href="/" style={{ color: '#94a3b8', fontSize: '0.82rem', textDecoration: 'none' }}>Accueil</a>
                            <span style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>›</span>
                            <span style={{ color: '#1a1a2e', fontSize: '0.82rem', fontWeight: '600' }}>Chambres</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
                            <div>
                                <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', margin: '0 0 0.25rem', color: '#1a1a2e' }}>Chambres & Suites</h1>
                                <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>{filtered?.length ?? 0} chambres disponibles</p>
                            </div>
                            {/* View toggle */}
                            <div style={{ display: 'flex', border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                                {['grid', 'list'].map(v => (
                                    <button key={v} onClick={() => setView(v)} style={{ padding: '0.5rem 0.875rem', border: 'none', background: view === v ? '#2563eb' : 'white', color: view === v ? 'white' : '#64748b', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '500' }}>
                                        {v === 'grid' ? '⊞ Grille' : '≡ Liste'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Category filters */}
                        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0' }}>
                            {['all', ...categories].map(cat => (
                                <button key={cat} onClick={() => setFilter(cat)} style={{
                                    padding: '0.5rem 1.125rem', borderRadius: '50px', border: 'none', cursor: 'pointer', fontSize: '0.82rem', fontWeight: '600', whiteSpace: 'nowrap',
                                    background: filter === cat ? '#2563eb' : 'transparent',
                                    color: filter === cat ? 'white' : '#64748b',
                                    borderBottom: filter === cat ? 'none' : '2px solid transparent',
                                    marginBottom: filter === cat ? '0' : '0',
                                    transition: 'all 0.2s'
                                }}>
                                    {cat === 'all' ? 'Toutes les chambres' : cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main content */}
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>

                        {/* Sidebar filters */}
                        <div style={{ width: '260px', flexShrink: 0, background: 'white', borderRadius: '16px', padding: '1.5rem', border: '1px solid #f1f5f9', position: 'sticky', top: '80px' }}>
                            <h3 style={{ margin: '0 0 1.25rem', fontSize: '1rem', fontWeight: '700', color: '#1a1a2e' }}>Filtres</h3>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#374151', display: 'block', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Prix / nuit</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input type="number" placeholder="Min" style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.5rem 0.625rem', fontSize: '0.85rem', outline: 'none', width: '100%' }} />
                                    <input type="number" placeholder="Max" style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.5rem 0.625rem', fontSize: '0.85rem', outline: 'none', width: '100%' }} />
                                </div>
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#374151', display: 'block', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Équipements</label>
                                {AMENITIES.map(a => (
                                    <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.5rem' }}>
                                        <input type="checkbox" id={a} style={{ accentColor: '#2563eb', width: '16px', height: '16px' }} />
                                        <label htmlFor={a} style={{ fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>{a}</label>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#374151', display: 'block', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Vue panoramique</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    {['Oui', 'Non'].map(v => (
                                        <button key={v} style={{ flex: 1, padding: '0.4rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: 'white', cursor: 'pointer', fontSize: '0.82rem', color: '#64748b' }}>{v}</button>
                                    ))}
                                </div>
                            </div>

                            <button style={{ width: '100%', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', padding: '0.75rem', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer' }}>
                                Appliquer les filtres
                            </button>
                        </div>

                        {/* Rooms grid/list */}
                        <div style={{ flex: 1 }}>
                            {view === 'grid' ? (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
                                    {filtered && filtered.map((room, i) => <RoomCard key={room.id} room={room} index={i} />)}
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {filtered && filtered.map((room, i) => (
                                        <a key={room.id} href={"/chambre/" + room.id} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', background: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid #f1f5f9', transition: 'box-shadow 0.2s' }}
                                            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)'}
                                            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                            <div style={{ width: '220px', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                                                <img src={ROOM_IMAGES[i % ROOM_IMAGES.length]} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                {room.is_view && <div style={{ position: 'absolute', bottom: '0.5rem', left: '0.5rem', background: 'rgba(0,0,0,0.6)', borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.68rem', color: 'white' }}>🌅 Vue panoramique</div>}
                                            </div>
                                            <div style={{ padding: '1.25rem 1.5rem', flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <div>
                                                    <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#2563eb', background: '#eff6ff', borderRadius: '6px', padding: '0.2rem 0.5rem' }}>{room.category}</span>
                                                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: '700', color: '#1a1a2e', margin: '0.5rem 0 0.25rem' }}>{room.name}</h3>
                                                    <p style={{ color: '#94a3b8', fontSize: '0.82rem', margin: '0 0 0.75rem' }}>Étage {room.floor} • {room.no_places} pers. max</p>
                                                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                                                        {AMENITIES.slice(0, 4).map(a => <span key={a} style={{ background: '#f1f5f9', borderRadius: '6px', padding: '0.18rem 0.5rem', fontSize: '0.7rem', color: '#64748b' }}>{a}</span>)}
                                                    </div>
                                                </div>
                                                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '1rem' }}>
                                                    <div style={{ background: '#16a34a', borderRadius: '8px', padding: '0.25rem 0.6rem', display: 'inline-block', marginBottom: '0.75rem' }}>
                                                        <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'white' }}>{(9.2 + ((i * 0.15) % 0.8)).toFixed(1)}</span>
                                                    </div>
                                                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1a1a2e' }}>{room.price} €<span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '400' }}> /nuit</span></div>
                                                    <a href={"/reserver/" + room.id} onClick={e => e.stopPropagation()} style={{ display: 'inline-block', marginTop: '0.5rem', background: '#2563eb', color: 'white', padding: '0.5rem 1.25rem', borderRadius: '10px', fontSize: '0.82rem', fontWeight: '600', textDecoration: 'none' }}>Réserver</a>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            )}
                            {(!filtered || filtered.length === 0) && (
                                <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛏️</div>
                                    <p style={{ fontSize: '1rem' }}>Aucune chambre disponible pour ces filtres.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer style={{ background: '#0f172a', padding: '3rem 2rem', textAlign: 'center', marginTop: '3rem' }}>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'white', margin: '0 0 0.5rem' }}>RoyalStay</p>
                    <p style={{ color: '#475569', fontSize: '0.85rem', margin: 0 }}>© 2026 RoyalStay. Tous droits réservés.</p>
                </footer>
            </div>
        </>
    );
}