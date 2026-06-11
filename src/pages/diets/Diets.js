import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Diets = () => {
    const [diets, setDiets] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        name: '', objective: 'MUSCLE_GAIN', description: '',
        meals: [], dailyCalories: 2000, durationWeeks: 1, assignedPlayers: []
    });
    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => { fetchDiets(); }, []);

    const fetchDiets = async () => {
        try {
            const res = await API.get('/api/diets');
            setDiets(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/api/diets', form);
            setShowForm(false);
            setForm({ name: '', objective: 'MUSCLE_GAIN', description: '', meals: [], dailyCalories: 2000, durationWeeks: 1, assignedPlayers: [] });
            fetchDiets();
        } catch (err) { console.error(err); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Supprimer ce plan nutritionnel ?')) {
            await API.delete(`/api/diets/${id}`);
            fetchDiets();
        }
    };

    const objectiveColor = (obj) => {
        if (obj === 'MUSCLE_GAIN') return '#d4edda';
        if (obj === 'WEIGHT_LOSS') return '#f8d7da';
        if (obj === 'ENDURANCE') return '#d1ecf1';
        return '#fff3cd';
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
                    <h2 style={styles.pageTitle}>Plans Nutritionnels</h2>
                    <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
                        {showForm ? '✕ Annuler' : '+ Nouveau Plan'}
                    </button>
                </div>

                {showForm && (
                    <div style={styles.form}>
                        <h3 style={styles.formTitle}>Créer un plan nutritionnel</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={styles.formGrid}>
                                <input style={styles.input} placeholder="Nom du plan"
                                    value={form.name}
                                    onChange={e => setForm({...form, name: e.target.value})} required />
                                <select style={styles.input} value={form.objective}
                                    onChange={e => setForm({...form, objective: e.target.value})}>
                                    <option value="MUSCLE_GAIN">Prise de masse</option>
                                    <option value="WEIGHT_LOSS">Perte de poids</option>
                                    <option value="ENDURANCE">Endurance</option>
                                    <option value="MAINTENANCE">Maintien</option>
                                </select>
                                <input style={styles.input} type="number" placeholder="Calories/jour"
                                    value={form.dailyCalories} min="1000"
                                    onChange={e => setForm({...form, dailyCalories: parseInt(e.target.value)})} />
                                <input style={styles.input} type="number" placeholder="Durée (semaines)"
                                    value={form.durationWeeks} min="1"
                                    onChange={e => setForm({...form, durationWeeks: parseInt(e.target.value)})} />
                                <input style={{...styles.input, gridColumn: '1 / -1'}} placeholder="Description"
                                    value={form.description}
                                    onChange={e => setForm({...form, description: e.target.value})} />
                            </div>
                            <button style={styles.submitBtn} type="submit">Créer</button>
                        </form>
                    </div>
                )}

                <div style={styles.grid}>
                    {diets.map(diet => (
                        <div key={diet.id} style={styles.card}>
                            <div style={styles.cardHeader}>
                                <h3 style={styles.cardTitle}>{diet.name}</h3>
                                <span style={{...styles.badge, backgroundColor: objectiveColor(diet.objective)}}>
                                    {diet.objective}
                                </span>
                            </div>
                            {diet.description && <p style={styles.cardText}>{diet.description}</p>}
                            <p style={styles.cardText}>🔥 {diet.dailyCalories} cal/jour</p>
                            <p style={styles.cardText}>⏱ {diet.durationWeeks} semaine(s)</p>
                            <p style={styles.cardText}>
                                👥 {diet.assignedPlayers?.length || 0} joueur(s)
                            </p>
                            <button style={styles.deleteBtn} onClick={() => handleDelete(diet.id)}>
                                Supprimer
                            </button>
                        </div>
                    ))}
                </div>

                {diets.length === 0 && (
                    <p style={styles.empty}>Aucun plan nutritionnel trouvé.</p>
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
        border: '1px solid #ddd', fontSize: '14px',
        width: '100%', boxSizing: 'border-box',
    },
    submitBtn: {
        padding: '0.7rem 1.5rem', backgroundColor: '#1a73e8',
        color: 'white', border: 'none', borderRadius: '8px',
        cursor: 'pointer', fontWeight: 'bold',
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' },
    card: {
        backgroundColor: 'white', borderRadius: '12px',
        padding: '1.2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    },
    cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' },
    cardTitle: { color: '#1a73e8', margin: 0, fontSize: '16px' },
    badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '500' },
    cardText: { color: '#555', fontSize: '14px', margin: '0.4rem 0' },
    deleteBtn: {
        width: '100%', padding: '0.5rem', backgroundColor: '#f8d7da',
        color: '#721c24', border: 'none', borderRadius: '6px',
        cursor: 'pointer', fontWeight: '500', marginTop: '0.8rem',
    },
    empty: { textAlign: 'center', color: '#999', marginTop: '2rem' },
};

export default Diets;