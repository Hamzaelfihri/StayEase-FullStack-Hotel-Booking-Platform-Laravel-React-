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

function RoomCard({ room, index }) {
    const [hovered, setHovered] = useState(false);
    const img = ROOM_IMAGES[index % ROOM_IMAGES.length];
    const score = (9.5 + (index * 0.1)).toFixed(1);

    return (
        <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
            style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: hovered ? '0 20px 50px rgba(0,0,0,0.15)' : '0 4px 20px rgba(0,0,0,0.06)', transition: 'all 0.3s ease', transform: hovered ? 'translateY(-4px)' : 'translateY(0)' }}>
            <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img src={img} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.08)' : 'scale(1)' }} />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'white', borderRadius: '8px', padding: '0.3rem 0.6rem', fontSize: '0.75rem', fontWeight: '700', color: '#2563eb' }}>{room.category}</div>
                {room.is_view && <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.6)', borderRadius: '8px', padding: '0.3rem 0.6rem', fontSize: '0.7rem', fontWeight: '600', color: 'white' }}>🌅 Vue panoramique</div>}
            </div>
            <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#1a1a2e' }}>{room.name}</h3>
                    <div style={{ background: '#dcfce7', borderRadius: '8px', padding: '0.2rem 0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#16a34a' }}>{score}</span>
                    </div>
                </div>
                <p style={{ margin: '0 0 0.75rem', color: '#888', fontSize: '0.82rem' }}>Étage {room.floor} • {room.no_places} pers. max{room.note ? ` • ${room.note}` : ''}</p>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    {['WiFi', 'Clim', 'Petit-déj'].map(a => (
                        <span key={a} style={{ background: '#f8f9fa', borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.72rem', color: '#555' }}>{a}</span>
                    ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f0f0f0', paddingTop: '0.875rem' }}>
                    <div>
                        <span style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1a1a2e' }}>{room.price} €</span>
                        <span style={{ fontSize: '0.78rem', color: '#aaa' }}> / nuit</span>
                    </div>
                    <a href={"/reserver/" + room.id} style={{ background: '#2563eb', color: 'white', padding: '0.5rem 1.25rem', borderRadius: '10px', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none' }}>Réserver</a>
                </div>
            </div>
        </div>
    );
}

export default function Home({ auth, rooms }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [guests, setGuests] = useState(1);

    return (
        <>
            <Head title="RoyalStay" />
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#fafafa', minHeight: '100vh' }} onClick={() => setMenuOpen(false)}>

                {/* Navbar */}
                <nav style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f0f0f0' }}>
                    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: '700', color: '#1a1a2e' }}>RoyalStay</span>
                            <div style={{ display: 'flex', gap: '1.75rem' }}>
                                <a href="/chambres" style={{ color: '#555', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>Chambres</a>
                                <a href="#services" style={{ color: '#555', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>Services</a>
                                <a href="#" style={{ color: '#555', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>Offres</a>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            {auth?.user ? (
                                <div style={{ position: 'relative' }} onClick={e => { e.stopPropagation(); setMenuOpen(!menuOpen); }}>
                                    <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f8f9fa', border: '1px solid #e9ecef', borderRadius: '50px', padding: '0.4rem 1rem 0.4rem 0.4rem', cursor: 'pointer', fontSize: '0.85rem', color: '#333' }}>
                                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.75rem', fontWeight: '700' }}>{auth.user.name.charAt(0).toUpperCase()}</div>
                                        {auth.user.name.split(' ')[0]}
                                    </button>
                                    {menuOpen && (
                                        <div style={{ position: 'absolute', right: 0, top: '46px', background: 'white', border: '1px solid #e9ecef', borderRadius: '12px', minWidth: '200px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)', zIndex: 200, overflow: 'hidden' }}>
                                            <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f0f0f0', color: '#888', fontSize: '0.8rem' }}>{auth.user.email}</div>
                                            <a href="/mes-reservations" style={{ display: 'block', padding: '0.75rem 1rem', color: '#333', textDecoration: 'none', fontSize: '0.875rem' }}>📅 Mes réservations</a>
                                            {auth.user.is_admin && <a href="/admin/dashboard" style={{ display: 'block', padding: '0.75rem 1rem', color: '#2563eb', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}>⚙️ Administration</a>}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <a href="/login" style={{ color: '#333', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500', padding: '0.5rem 1.25rem', border: '1.5px solid #ddd', borderRadius: '50px' }}>Se connecter</a>
                                    <a href="/register" style={{ color: 'white', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '600', padding: '0.5rem 1.25rem', background: '#2563eb', borderRadius: '50px' }}>S'inscrire</a>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Hero */}
                <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.35 }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.3) 40%, rgba(15,23,42,0.85) 100%)' }} />
                    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 2rem', maxWidth: '980px', width: '100%' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(37,99,235,0.2)', border: '1px solid rgba(37,99,235,0.4)', borderRadius: '50px', padding: '0.4rem 1.25rem', marginBottom: '1.75rem' }}>
                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#60a5fa', display: 'inline-block' }}></span>
                            <span style={{ color: '#93c5fd', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '1.5px' }}>HÔTEL 5 ÉTOILES — PARIS</span>
                        </div>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontFamily: "'Playfair Display', serif", fontWeight: '700', color: 'white', lineHeight: '1.1', margin: '0 0 1.25rem' }}>
                            Découvrez le luxe<br /><span style={{ color: '#60a5fa', fontStyle: 'italic' }}>à son sommet</span>
                        </h1>
                        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', margin: '0 auto 2.5rem', maxWidth: '480px', lineHeight: '1.7' }}>
                            Des chambres d'exception conçues pour votre confort absolu.
                        </p>

                        {/* Search bar */}
                        <div style={{ background: 'white', borderRadius: '16px', padding: '0.75rem', boxShadow: '0 20px 60px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'stretch', gap: '0', maxWidth: '860px', margin: '0 auto 2.5rem' }}>
                            <div style={{ flex: 1, padding: '0.5rem 1.25rem', borderRight: '1px solid #f0f0f0' }}>
                                <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#1a1a2e', marginBottom: '0.2rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Arrivée</div>
                                <input type="date" style={{ border: 'none', outline: 'none', fontSize: '0.9rem', width: '100%', color: '#333', background: 'transparent' }} />
                            </div>
                            <div style={{ flex: 1, padding: '0.5rem 1.25rem', borderRight: '1px solid #f0f0f0' }}>
                                <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#1a1a2e', marginBottom: '0.2rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Départ</div>
                                <input type="date" style={{ border: 'none', outline: 'none', fontSize: '0.9rem', width: '100%', color: '#333', background: 'transparent' }} />
                            </div>
                            <div style={{ flex: 1, padding: '0.5rem 1.25rem', borderRight: '1px solid #f0f0f0' }}>
                                <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#1a1a2e', marginBottom: '0.2rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Voyageurs</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <button onClick={() => setGuests(Math.max(1, guests - 1))} style={{ width: '22px', height: '22px', border: '1px solid #ddd', borderRadius: '50%', background: 'white', cursor: 'pointer', fontSize: '0.9rem', lineHeight: 1 }}>−</button>
                                    <span style={{ fontSize: '0.9rem', color: '#333' }}>{guests}</span>
                                    <button onClick={() => setGuests(guests + 1)} style={{ width: '22px', height: '22px', border: '1px solid #ddd', borderRadius: '50%', background: 'white', cursor: 'pointer', fontSize: '0.9rem', lineHeight: 1 }}>+</button>
                                </div>
                            </div>
                            <a href="/chambres" style={{ background: '#2563eb', color: 'white', border: 'none', borderRadius: '12px', padding: '0 1.75rem', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', textDecoration: 'none', display: 'flex', alignItems: 'center', marginLeft: '0.5rem', whiteSpace: 'nowrap' }}>
                                Rechercher
                            </a>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem' }}>
                            {[{ n: rooms?.length ?? 0, l: 'Chambres' }, { n: '4.9 ★', l: 'Note moyenne' }, { n: '2 000+', l: 'Clients satisfaits' }].map((s, i) => (
                                <div key={i} style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'white' }}>{s.n}</div>
                                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Services */}
                <div id="services" style={{ background: 'white', padding: '5rem 2rem' }}>
                    <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center' }}>
                        <p style={{ color: '#2563eb', fontWeight: '600', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 0.5rem' }}>Nos services</p>
                        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.25rem', margin: '0 0 3rem', color: '#1a1a2e' }}>Une expérience complète</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                            {[
                                { icon: '🛎️', title: 'Conciergerie 24/7', desc: 'À votre service jour et nuit' },
                                { icon: '🍽️', title: 'Restaurant étoilé', desc: 'Cuisine gastronomique raffinée' },
                                { icon: '💆', title: 'Spa & Bien-être', desc: 'Massages et soins premium' },
                                { icon: '🏊', title: 'Piscine & Fitness', desc: 'Installations sportives de luxe' },
                            ].map((s, i) => (
                                <div key={i} style={{ padding: '2rem 1.5rem', border: '1px solid #f0f0f0', borderRadius: '16px', textAlign: 'center', transition: 'all 0.3s' }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#bfdbfe'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(37,99,235,0.08)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.boxShadow = 'none'; }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{s.icon}</div>
                                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: '700', color: '#1a1a2e' }}>{s.title}</h3>
                                    <p style={{ margin: 0, color: '#888', fontSize: '0.85rem' }}>{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Rooms */}
                <div style={{ background: '#f8f9fa', padding: '5rem 2rem' }}>
                    <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
                            <div>
                                <p style={{ color: '#2563eb', fontWeight: '600', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 0.5rem' }}>Nos chambres</p>
                                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.25rem', margin: 0, color: '#1a1a2e' }}>Chambres & Suites</h2>
                            </div>
                            <a href="/chambres" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600', fontSize: '0.9rem' }}>Voir tout →</a>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                            {rooms && rooms.slice(0, 3).map((room, i) => <RoomCard key={room.id} room={room} index={i} />)}
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)', padding: '5rem 2rem', textAlign: 'center' }}>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: 'white', margin: '0 0 1rem' }}>Prêt pour votre séjour ?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1.05rem' }}>Réservez maintenant et profitez de nos offres exclusives</p>
                    <a href="/chambres" style={{ background: 'white', color: '#2563eb', padding: '0.875rem 2.5rem', borderRadius: '50px', fontSize: '1rem', fontWeight: '700', textDecoration: 'none', display: 'inline-block' }}>Voir les disponibilités</a>
                </div>

                {/* Footer */}
                <footer style={{ background: '#0f172a', padding: '3rem 2rem', textAlign: 'center' }}>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'white', margin: '0 0 0.5rem' }}>RoyalStay</p>
                    <p style={{ color: '#475569', fontSize: '0.85rem', margin: 0 }}>© 2026 RoyalStay. Tous droits réservés.</p>
                </footer>
            </div>
        </>
    );
}