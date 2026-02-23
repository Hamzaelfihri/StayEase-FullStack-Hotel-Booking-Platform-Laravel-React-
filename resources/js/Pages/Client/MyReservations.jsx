import { Head } from '@inertiajs/inertia-react';

export default function MyReservations({ auth, reservations }) {
    return (
        <>
            <Head title="Mes Réservations" />
            <div style={{fontFamily: "'Segoe UI', sans-serif", background: '#0a0a0a', minHeight: '100vh', color: 'white'}}>

                {/* Navbar */}
                <nav style={{position: 'fixed', top: 0, width: '100%', zIndex: 100, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(212,175,55,0.2)'}}>
                    <div style={{maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px'}}>
                        <a href="/" style={{fontSize: '1.5rem', fontWeight: '700', letterSpacing: '3px', color: '#d4af37', textDecoration: 'none'}}>✦ ROYAL STAY</a>
                        <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
                            <a href="/" style={{color: '#aaa', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '1px'}}>ACCUEIL</a>
                            <a href="/chambres" style={{color: '#aaa', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '1px'}}>CHAMBRES</a>
                            <a href="/mes-reservations" style={{color: '#d4af37', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '1px'}}>MES RÉSERVATIONS</a>
                        </div>
                    </div>
                </nav>

                {/* Header */}
                <div style={{paddingTop: '70px', background: 'linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.95))', padding: '8rem 2rem 3rem', textAlign: 'center'}}>
                    <p style={{color: '#d4af37', letterSpacing: '5px', fontSize: '0.8rem', marginBottom: '1rem'}}>ESPACE PERSONNEL</p>
                    <h1 style={{fontSize: '2.5rem', fontWeight: '300', letterSpacing: '2px'}}>Mes Réservations</h1>
                    <div style={{width: '60px', height: '1px', background: '#d4af37', margin: '1.5rem auto'}}></div>
                    <p style={{color: '#888'}}>Bonjour, {auth?.user?.name}</p>
                </div>

                {/* Reservations */}
                <div style={{maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem'}}>
                    {reservations && reservations.length > 0 ? (
                        <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                            {reservations.map((r) => (
                                <div key={r.id} style={{background: '#111', border: '1px solid rgba(212,175,55,0.15)', padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '1.5rem', alignItems: 'center'}}>
                                    <div>
                                        <p style={{color: '#d4af37', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.4rem'}}>CHAMBRE</p>
                                        <p style={{fontSize: '1rem', fontWeight: '500'}}>{r.room_name}</p>
                                    </div>
                                    <div>
                                        <p style={{color: '#d4af37', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.4rem'}}>DATE D'ARRIVÉE</p>
                                        <p style={{fontSize: '1rem'}}>{r.date}</p>
                                    </div>
                                    <div>
                                        <p style={{color: '#d4af37', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.4rem'}}>DURÉE</p>
                                        <p style={{fontSize: '1rem'}}>{r.no_days} nuit(s) • {r.no_persons} pers.</p>
                                    </div>
                                    <div style={{textAlign: 'right'}}>
                                        <p style={{color: '#d4af37', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.4rem'}}>TOTAL</p>
                                        <p style={{color: '#d4af37', fontSize: '1.4rem', fontWeight: '700'}}>{Number(r.total).toLocaleString('fr-FR')} €</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{textAlign: 'center', padding: '5rem 2rem', border: '1px solid rgba(212,175,55,0.1)'}}>
                            <div style={{fontSize: '4rem', marginBottom: '1.5rem'}}>🛏️</div>
                            <h2 style={{fontSize: '1.5rem', fontWeight: '300', marginBottom: '1rem'}}>Aucune réservation</h2>
                            <p style={{color: '#666', marginBottom: '2rem'}}>Vous n'avez pas encore de réservation.</p>
                            <a href="/chambres" style={{background: '#d4af37', color: '#000', padding: '0.8rem 2.5rem', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '2px', textDecoration: 'none', display: 'inline-block'}}>
                                DÉCOUVRIR NOS CHAMBRES
                            </a>
                        </div>
                    )}

                    <div style={{textAlign: 'center', marginTop: '2.5rem'}}>
                        <a href="/chambres" style={{border: '1px solid rgba(212,175,55,0.4)', color: '#d4af37', padding: '0.8rem 2.5rem', fontSize: '0.8rem', letterSpacing: '2px', textDecoration: 'none', display: 'inline-block'}}>
                            + NOUVELLE RÉSERVATION
                        </a>
                    </div>
                </div>

                {/* Footer */}
                <footer style={{background: '#000', borderTop: '1px solid rgba(212,175,55,0.2)', padding: '3rem 2rem', textAlign: 'center'}}>
                    <div style={{color: '#d4af37', fontSize: '1.3rem', letterSpacing: '4px', marginBottom: '1rem'}}>✦ ROYAL STAY</div>
                    <p style={{color: '#555', fontSize: '0.8rem'}}>© 2026 Royal Stay. Tous droits réservés.</p>
                </footer>
            </div>
        </>
    );
}