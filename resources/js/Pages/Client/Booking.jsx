import { Head } from '@inertiajs/inertia-react';
import { useState } from 'react';

const ROOM_IMAGES = [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
];

export default function Booking({ auth, room }) {
    const [step, setStep] = useState(1);
    const [menuOpen, setMenuOpen] = useState(false);
    const [form, setForm] = useState({
        nom: auth?.user?.name || '', email: auth?.user?.email || '',
        telephone: '', adresse: '', date: '', no_days: 1, no_persons: 1,
        card_number: '', card_name: '', card_expiry: '', card_cvv: '',
    });
    const [loading, setLoading] = useState(false);

    const total = room ? (room.price * form.no_days * form.no_persons) : 0;
    const roomImg = ROOM_IMAGES[(room?.id ?? 0) % ROOM_IMAGES.length];

    function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
    function handleStep1(e) { e.preventDefault(); setStep(2); }
    function handleStep2(e) {
        e.preventDefault(); setLoading(true);
        setTimeout(() => {
            setLoading(false); setStep(3);
            fetch('/reserver', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
                body: JSON.stringify({ room_id: room?.id, nom: form.nom, email: form.email, telephone: form.telephone, adresse: form.adresse, date: form.date, no_days: form.no_days, no_persons: form.no_persons }),
            });
        }, 2000);
    }

    const inp = { width: '100%', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.75rem 1rem', fontSize: '0.9rem', outline: 'none', color: '#1a1a2e', background: 'white', boxSizing: 'border-box', marginTop: '0.35rem', fontFamily: "'DM Sans', sans-serif" };
    const lbl = { display: 'block', fontSize: '0.7rem', fontWeight: '700', color: '#374151', letterSpacing: '0.5px', textTransform: 'uppercase' };

    return (
        <>
            <Head title={"Réserver — " + (room?.name ?? '')} />
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#f8fafc', minHeight: '100vh' }} onClick={() => setMenuOpen(false)}>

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

                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 2rem 4rem' }}>
                    {/* Breadcrumb */}
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '2rem' }}>
                        <a href="/chambres" style={{ color: '#94a3b8', fontSize: '0.82rem', textDecoration: 'none' }}>← Chambres</a>
                        <span style={{ color: '#cbd5e1' }}>›</span>
                        <span style={{ color: '#1a1a2e', fontSize: '0.82rem', fontWeight: '600' }}>Réservation</span>
                    </div>

                    {/* Steps */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2.5rem' }}>
                        {[{ n: 1, label: 'Vos informations' }, { n: 2, label: 'Paiement' }, { n: 3, label: 'Confirmation' }].map((s, i) => (
                            <div key={s.n} style={{ display: 'flex', alignItems: 'center' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: step > s.n ? '#16a34a' : step === s.n ? '#2563eb' : '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: step >= s.n ? 'white' : '#94a3b8', fontWeight: '700', fontSize: '0.9rem' }}>
                                        {step > s.n ? '✓' : s.n}
                                    </div>
                                    <span style={{ fontSize: '0.72rem', color: step >= s.n ? '#2563eb' : '#94a3b8', fontWeight: '600', whiteSpace: 'nowrap' }}>{s.label}</span>
                                </div>
                                {i < 2 && <div style={{ width: '80px', height: '2px', background: step > s.n ? '#16a34a' : '#e2e8f0', margin: '0 0.5rem', marginBottom: '1.4rem' }} />}
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>

                        {/* Forms */}
                        <div>
                            {step === 1 && (
                                <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
                                    <p style={{ color: '#2563eb', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', margin: '0 0 0.25rem' }}>Étape 1</p>
                                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', margin: '0 0 1.75rem', color: '#1a1a2e' }}>Vos informations personnelles</h2>
                                    <form onSubmit={handleStep1}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                            <div><label style={lbl}>Nom complet</label><input name="nom" value={form.nom} onChange={handleChange} required style={inp} placeholder="Jean Dupont" /></div>
                                            <div><label style={lbl}>Email</label><input type="email" name="email" value={form.email} onChange={handleChange} required style={inp} placeholder="jean@email.com" /></div>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                            <div><label style={lbl}>Téléphone</label><input name="telephone" value={form.telephone} onChange={handleChange} required style={inp} placeholder="+33 6 12 34 56 78" /></div>
                                            <div><label style={lbl}>Adresse / Ville</label><input name="adresse" value={form.adresse} onChange={handleChange} required style={inp} placeholder="Paris, France" /></div>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.75rem' }}>
                                            <div><label style={lbl}>Date d'arrivée</label><input type="date" name="date" value={form.date} onChange={handleChange} required style={inp} /></div>
                                            <div><label style={lbl}>Nuits</label><input type="number" name="no_days" min="1" value={form.no_days} onChange={handleChange} required style={inp} /></div>
                                            <div><label style={lbl}>Personnes</label><input type="number" name="no_persons" min="1" max={room?.no_places} value={form.no_persons} onChange={handleChange} required style={inp} /></div>
                                        </div>
                                        <button type="submit" style={{ width: '100%', background: '#2563eb', color: 'white', padding: '0.9rem', fontSize: '0.95rem', fontWeight: '700', border: 'none', borderRadius: '12px', cursor: 'pointer' }}>
                                            Continuer vers le paiement →
                                        </button>
                                    </form>
                                </div>
                            )}

                            {step === 2 && (
                                <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
                                    <p style={{ color: '#2563eb', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', margin: '0 0 0.25rem' }}>Étape 2</p>
                                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', margin: '0 0 1.75rem', color: '#1a1a2e' }}>Paiement sécurisé</h2>
                                    {/* Card visual */}
                                    <div style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)', borderRadius: '16px', padding: '1.5rem 1.75rem', marginBottom: '1.75rem', position: 'relative', overflow: 'hidden' }}>
                                        <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '130px', height: '130px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
                                        <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.75rem', fontWeight: '600', letterSpacing: '2px', marginBottom: '1.25rem' }}>💳 CARTE BANCAIRE</div>
                                        <div style={{ color: 'white', fontSize: '1.2rem', letterSpacing: '4px', marginBottom: '1.25rem', fontFamily: 'monospace' }}>{form.card_number ? form.card_number.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}</div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <div><p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', margin: '0 0 0.15rem', textTransform: 'uppercase' }}>Titulaire</p><p style={{ color: 'white', fontSize: '0.85rem', margin: 0, fontWeight: '600' }}>{form.card_name || 'NOM PRÉNOM'}</p></div>
                                            <div><p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', margin: '0 0 0.15rem', textTransform: 'uppercase' }}>Expire</p><p style={{ color: 'white', fontSize: '0.85rem', margin: 0, fontWeight: '600' }}>{form.card_expiry || 'MM/AA'}</p></div>
                                            <div><p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', margin: '0 0 0.15rem', textTransform: 'uppercase' }}>CVV</p><p style={{ color: 'white', fontSize: '0.85rem', margin: 0, fontWeight: '600' }}>•••</p></div>
                                        </div>
                                    </div>
                                    <form onSubmit={handleStep2}>
                                        <div style={{ marginBottom: '1rem' }}><label style={lbl}>Numéro de carte</label><input name="card_number" value={form.card_number} onChange={handleChange} maxLength="16" required style={inp} placeholder="1234 5678 9012 3456" /></div>
                                        <div style={{ marginBottom: '1rem' }}><label style={lbl}>Nom sur la carte</label><input name="card_name" value={form.card_name} onChange={handleChange} required style={inp} placeholder="JEAN DUPONT" /></div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.75rem' }}>
                                            <div><label style={lbl}>Expiration</label><input name="card_expiry" value={form.card_expiry} onChange={handleChange} required style={inp} placeholder="MM/AA" maxLength="5" /></div>
                                            <div><label style={lbl}>CVV</label><input name="card_cvv" value={form.card_cvv} onChange={handleChange} required style={inp} placeholder="•••" maxLength="3" type="password" /></div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                                            <button type="button" onClick={() => setStep(1)} style={{ flex: 1, background: 'white', border: '1.5px solid #e2e8f0', color: '#475569', padding: '0.875rem', fontSize: '0.875rem', fontWeight: '600', borderRadius: '12px', cursor: 'pointer' }}>← Retour</button>
                                            <button type="submit" disabled={loading} style={{ flex: 2, background: loading ? '#93c5fd' : '#2563eb', color: 'white', padding: '0.875rem', fontSize: '0.95rem', fontWeight: '700', border: 'none', borderRadius: '12px', cursor: loading ? 'not-allowed' : 'pointer' }}>
                                                {loading ? '⏳ Traitement...' : `Payer ${total.toLocaleString('fr-FR')} €`}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {step === 3 && (
                                <div style={{ background: 'white', borderRadius: '20px', padding: '3rem 2rem', border: '1px solid #f1f5f9', textAlign: 'center' }}>
                                    <div style={{ width: '72px', height: '72px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.25rem' }}>✅</div>
                                    <p style={{ color: '#16a34a', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', margin: '0 0 0.5rem' }}>Réservation confirmée</p>
                                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', margin: '0 0 0.75rem', color: '#1a1a2e' }}>Merci, {form.nom} !</h2>
                                    <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '0.9rem' }}>Confirmation envoyée à <strong style={{ color: '#1a1a2e' }}>{form.email}</strong></p>
                                    <div style={{ background: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '12px', padding: '1.25rem', marginBottom: '2rem', textAlign: 'left' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem', fontSize: '0.875rem', marginBottom: '0.875rem' }}>
                                            <div><span style={{ color: '#94a3b8' }}>Chambre : </span><strong style={{ color: '#1a1a2e' }}>{room?.name}</strong></div>
                                            <div><span style={{ color: '#94a3b8' }}>Date : </span><strong style={{ color: '#1a1a2e' }}>{form.date}</strong></div>
                                            <div><span style={{ color: '#94a3b8' }}>Durée : </span><strong style={{ color: '#1a1a2e' }}>{form.no_days} nuit(s)</strong></div>
                                            <div><span style={{ color: '#94a3b8' }}>Personnes : </span><strong style={{ color: '#1a1a2e' }}>{form.no_persons}</strong></div>
                                        </div>
                                        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.875rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ color: '#64748b', fontSize: '0.875rem' }}>Total payé</span>
                                            <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#2563eb' }}>{total.toLocaleString('fr-FR')} €</span>
                                        </div>
                                    </div>
                                    <a href="/" style={{ display: 'inline-block', background: '#2563eb', color: 'white', padding: '0.875rem 2.5rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '700', textDecoration: 'none' }}>Retour à l'accueil</a>
                                </div>
                            )}
                        </div>

                        {/* Room summary */}
                        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', position: 'sticky', top: '84px' }}>
                            <div style={{ height: '180px', overflow: 'hidden' }}>
                                <img src={roomImg} alt={room?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: '#2563eb', background: '#eff6ff', borderRadius: '6px', padding: '0.2rem 0.5rem' }}>{room?.category}</span>
                                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: '700', color: '#1a1a2e', margin: '0.5rem 0 0.25rem' }}>{room?.name}</h3>
                                <p style={{ color: '#94a3b8', fontSize: '0.8rem', margin: '0 0 1.25rem' }}>Étage {room?.floor} • {room?.no_places} pers. max</p>
                                <div style={{ height: '1px', background: '#f1f5f9', marginBottom: '1.25rem' }} />
                                <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {[['Prix / nuit', room?.price + ' €'], ['Nuits', form.no_days], ['Personnes', form.no_persons]].map(([k, v]) => (
                                        <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: '#64748b' }}>{k}</span>
                                            <span style={{ fontWeight: '600', color: '#1a1a2e' }}>{v}</span>
                                        </div>
                                    ))}
                                </div>
                                <div style={{ height: '1px', background: '#f1f5f9', margin: '1.25rem 0' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: '600' }}>TOTAL</span>
                                    <span style={{ fontSize: '1.6rem', fontWeight: '800', color: '#2563eb' }}>{total.toLocaleString('fr-FR')} €</span>
                                </div>
                                <p style={{ color: '#94a3b8', fontSize: '0.72rem', textAlign: 'right', margin: '0.25rem 0 0' }}>{form.no_days} nuit(s) × {form.no_persons} pers. × {room?.price} €</p>
                            </div>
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