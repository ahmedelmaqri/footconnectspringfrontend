import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Matches = () => {
    const [matches, setMatches] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [filterStatus, setFilterStatus] = useState('');
    const [filterCity, setFilterCity] = useState('');
    const [form, setForm] = useState({
        homeTeam: '', awayTeam: '', homeScore: 0, awayScore: 0,
        status: 'SCHEDULED', matchDate: '', city: '', stadium: '',
        latitude: 0, longitude: 0
    });
    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => { fetchMatches(); }, []);

    const fetchMatches = async () => {
        try {
            const res = await API.get('/api/matches');
            setMatches(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/api/matches', {
                ...form,
                matchDate: new Date(form.matchDate).toISOString(),
            });
            setShowForm(false);
            fetchMatches();
        } catch (err) { console.error(err); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Supprimer ce match ?')) {
            await API.delete(`/api/matches/${id}`);
            fetchMatches();
        }
    };

    const filtered = matches.filter(m => {
        const matchStatus = filterStatus ? m.status === filterStatus : true;
        const matchCity = filterCity
            ? m.city?.toLowerCase().includes(filterCity.toLowerCase()) : true;
        return matchStatus && matchCity;
    });

    const statusColor = (status) => {
        if (status === 'FINISHED') return '#d4edda';
        if (status === 'ONGOING') return '#fff3cd';
        if (status === 'CANCELLED') return '#f8d7da';
        return '#d1ecf1';
    };

    return (
        <div style={styles.container}>
            <div style={styles.navbar}>
                <h2 style={styles.logo}>⚽ FootConnect</h2>
                <div style={styles.navLinks}>
                    <span style={styles.navItem} onClick={() => navigate('/players')}>Joueurs</span>
                    <span style={styles.navItem} onClick={() => navigate('/matches')}>Matchs</span>
                    <span style={styles.navItem} onClick={() => navigate('/workouts')}>Workouts</span>
                    <span style={styles.navItem} onClick={() => navigate('/diets')}>Diets</span>
                    <span style={styles.navItem} onClick={() => navigate('/profile')}>Créer un profil joueur</span>
                    <button style={styles.logoutBtn} onClick={() => { logout(); navigate('/login'); }}>
                        Déconnexion
                    </button>
                </div>
            </div>

            <div style={styles.content}>
                <div style={styles.header}>
                    <h2 style={styles.pageTitle}>Matchs</h2>
                    <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
                        {showForm ? '✕ Annuler' : '+ Nouveau Match'}
                    </button>
                </div>

                {/* Formulaire */}
                {showForm && (
                    <div style={styles.form}>
                        <h3 style={styles.formTitle}>Créer un match</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={styles.formGrid}>
                                <input style={styles.input} placeholder="Équipe domicile"
                                    value={form.homeTeam}
                                    onChange={e => setForm({...form, homeTeam: e.target.value})} required />
                                <input style={styles.input} placeholder="Équipe extérieur"
                                    value={form.awayTeam}
                                    onChange={e => setForm({...form, awayTeam: e.target.value})} required />
                                <input style={styles.input} placeholder="Ville"
                                    value={form.city}
                                    onChange={e => setForm({...form, city: e.target.value})} required />
                                <input style={styles.input} placeholder="Stade"
                                    value={form.stadium}
                                    onChange={e => setForm({...form, stadium: e.target.value})} />
                                <input style={styles.input} type="datetime-local"
                                    value={form.matchDate}
                                    onChange={e => setForm({...form, matchDate: e.target.value})} required />
                                <select style={styles.input} value={form.status}
                                    onChange={e => setForm({...form, status: e.target.value})}>
                                    <option value="SCHEDULED">Programmé</option>
                                    <option value="ONGOING">En cours</option>
                                    <option value="FINISHED">Terminé</option>
                                    <option value="CANCELLED">Annulé</option>
                                </select>
                            </div>
                            <button style={styles.submitBtn} type="submit">Créer le match</button>
                        </form>
                    </div>
                )}

                {/* Filtres */}
                <div style={styles.filters}>
                    <input style={styles.searchInput} placeholder="Filtrer par ville..."
                        value={filterCity}
                        onChange={e => setFilterCity(e.target.value)} />
                    <select style={styles.searchInput} value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}>
                        <option value="">Tous les statuts</option>
                        <option value="SCHEDULED">Programmé</option>
                        <option value="ONGOING">En cours</option>
                        <option value="FINISHED">Terminé</option>
                        <option value="CANCELLED">Annulé</option>
                    </select>
                </div>

                {/* Liste des matchs */}
                <div style={styles.grid}>
                    {filtered.map(match => (
                        <div key={match.id} style={styles.card}>
                            <div style={styles.cardHeader}>
                                <span style={{...styles.badge, backgroundColor: statusColor(match.status)}}>
                                    {match.status}
                                </span>
                                <span style={styles.date}>
                                    {new Date(match.matchDate).toLocaleDateString('fr-FR')}
                                </span>
                            </div>
                            <div style={styles.score}>
                                <span style={styles.team}>{match.homeTeam}</span>
                                <span style={styles.scoreText}>
                                    {match.homeScore} — {match.awayScore}
                                </span>
                                <span style={styles.team}>{match.awayTeam}</span>
                            </div>
                            <div style={styles.cardFooter}>
                                <span>📍 {match.city}</span>
                                {match.stadium && <span>🏟 {match.stadium}</span>}
                            </div>
                            <button style={styles.deleteBtn}
                                onClick={() => handleDelete(match.id)}>
                                Supprimer
                            </button>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p style={styles.empty}>Aucun match trouvé.</p>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: { minHeight: '100vh', backgroundColor: '#f0f4f8' },
    navbar: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1rem 2rem', backgroundColor: '#1a73e8', color: 'white',
    },
    logo: { margin: 0, fontSize: '20px' },
    navLinks: { display: 'flex', alignItems: 'center', gap: '1.5rem' },
    navItem: { cursor: 'pointer', fontWeight: '500', fontSize: '14px' },
    logoutBtn: {
        padding: '0.4rem 1rem', backgroundColor: 'white',
        color: '#1a73e8', border: 'none', borderRadius: '6px',
        cursor: 'pointer', fontWeight: 'bold',
    },
    content: { padding: '2rem' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
    pageTitle: { color: '#333', margin: 0 },
    addBtn: {
        padding: '0.6rem 1.2rem', backgroundColor: '#1a73e8',
        color: 'white', border: 'none', borderRadius: '8px',
        cursor: 'pointer', fontWeight: 'bold',
    },
    form: {
        backgroundColor: 'white', padding: '1.5rem',
        borderRadius: '12px', marginBottom: '1.5rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    },
    formTitle: { margin: '0 0 1rem', color: '#333' },
    formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' },
    input: {
        padding: '0.7rem', borderRadius: '8px',
        border: '1px solid #ddd', fontSize: '14px', width: '100%', boxSizing: 'border-box',
    },
    submitBtn: {
        padding: '0.7rem 1.5rem', backgroundColor: '#1a73e8',
        color: 'white', border: 'none', borderRadius: '8px',
        cursor: 'pointer', fontWeight: 'bold',
    },
    filters: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
    searchInput: {
        padding: '0.6rem 1rem', borderRadius: '8px',
        border: '1px solid #ddd', fontSize: '14px',
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' },
    card: {
        backgroundColor: 'white', borderRadius: '12px',
        padding: '1.2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    },
    cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' },
    badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
    date: { fontSize: '12px', color: '#999' },
    score: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
    team: { fontWeight: 'bold', color: '#333', fontSize: '14px', flex: 1, textAlign: 'center' },
    scoreText: { fontSize: '20px', fontWeight: 'bold', color: '#1a73e8', padding: '0 1rem' },
    cardFooter: { display: 'flex', gap: '1rem', fontSize: '12px', color: '#666', marginBottom: '0.8rem' },
    deleteBtn: {
        width: '100%', padding: '0.5rem', backgroundColor: '#f8d7da',
        color: '#721c24', border: 'none', borderRadius: '6px',
        cursor: 'pointer', fontWeight: '500',
    },
    empty: { textAlign: 'center', color: '#999', marginTop: '2rem' },
};

export default Matches;