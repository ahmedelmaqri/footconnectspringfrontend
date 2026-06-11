import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({});
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => { fetchProfile(); }, []);

    const fetchProfile = async () => {
        try {
            const res = await API.get('/api/players/profile');
            setProfile(res.data);
            setForm(res.data);
        } catch (err) {
            setEditing(true); // pas de profil → afficher le formulaire
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/api/players/profile', form);
            setProfile(res.data);
            setEditing(false);
        } catch (err) { console.error(err); }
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
                    <h2 style={styles.pageTitle}>Créer joueurs</h2>
                    {profile && !editing && (
                        <button style={styles.addBtn} onClick={() => setEditing(true)}>
                            ✏️ Modifier
                        </button>
                    )}
                </div>

                {/* Formulaire création/édition */}
                {editing && (
                    <div style={styles.form}>
                        <h3 style={styles.formTitle}>
                            {profile ? 'Modifier mon profil' : 'Créer joueurs'}
                        </h3>
                        <form onSubmit={handleSubmit}>
                            <div style={styles.formGrid}>
                                <input style={styles.input} placeholder="Prénom"
                                    value={form.firstName || ''}
                                    onChange={e => setForm({...form, firstName: e.target.value})} required />
                                <input style={styles.input} placeholder="Nom"
                                    value={form.lastName || ''}
                                    onChange={e => setForm({...form, lastName: e.target.value})} required />
                                <input style={styles.input} type="number" placeholder="Âge"
                                    value={form.age || ''}
                                    onChange={e => setForm({...form, age: parseInt(e.target.value)})} required />
                                <input style={styles.input} placeholder="Ville"
                                    value={form.city || ''}
                                    onChange={e => setForm({...form, city: e.target.value})} required />
                                <select style={styles.input} value={form.position || 'MIDFIELDER'}
                                    onChange={e => setForm({...form, position: e.target.value})}>
                                    <option value="GOALKEEPER">Gardien</option>
                                    <option value="DEFENDER">Défenseur</option>
                                    <option value="MIDFIELDER">Milieu</option>
                                    <option value="FORWARD">Attaquant</option>
                                </select>
                                <select style={styles.input} value={form.status || 'ACTIVE'}
                                    onChange={e => setForm({...form, status: e.target.value})}>
                                    <option value="ACTIVE">Actif</option>
                                    <option value="INJURED">Blessé</option>
                                    <option value="SUSPENDED">Suspendu</option>
                                </select>
                                <input style={styles.input} type="number" placeholder="Buts"
                                    value={form.goalsScored || 0}
                                    onChange={e => setForm({...form, goalsScored: parseInt(e.target.value)})} />
                                <input style={styles.input} type="number" placeholder="Matchs joués"
                                    value={form.matchesPlayed || 0}
                                    onChange={e => setForm({...form, matchesPlayed: parseInt(e.target.value)})} />
                                <input style={styles.input} type="number" placeholder="Cartons jaunes"
                                    value={form.yellowCards || 0}
                                    onChange={e => setForm({...form, yellowCards: parseInt(e.target.value)})} />
                                <input style={styles.input} type="number" placeholder="Cartons rouges"
                                    value={form.redCards || 0}
                                    onChange={e => setForm({...form, redCards: parseInt(e.target.value)})} />
                                <input style={styles.input} type="number" placeholder="Salaire"
                                    value={form.salary || 0}
                                    onChange={e => setForm({...form, salary: parseFloat(e.target.value)})} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button style={styles.submitBtn} type="submit">Sauvegarder</button>
                                {profile && (
                                    <button style={styles.cancelBtn} type="button"
                                        onClick={() => setEditing(false)}>Annuler</button>
                                )}
                            </div>
                        </form>
                    </div>
                )}

                {/* Affichage du profil */}
                {profile && !editing && (
                    <div style={styles.profileCard}>
                        <div style={styles.profileHeader}>
                            <div style={styles.avatar}>
                                {profile.firstName?.[0]}{profile.lastName?.[0]}
                            </div>
                            <div>
                                <h2 style={styles.profileName}>
                                    {profile.firstName} {profile.lastName}
                                </h2>
                                <p style={styles.profileSub}>{user}</p>
                                <span style={{
                                    ...styles.badge,
                                    backgroundColor: profile.status === 'ACTIVE' ? '#d4edda' :
                                        profile.status === 'INJURED' ? '#f8d7da' : '#fff3cd'
                                }}>
                                    {profile.status}
                                </span>
                            </div>
                        </div>

                        <div style={styles.statsGrid}>
                            <div style={styles.statBox}>
                                <span style={styles.statValue}>{profile.goalsScored}</span>
                                <span style={styles.statLabel}>Buts</span>
                            </div>
                            <div style={styles.statBox}>
                                <span style={styles.statValue}>{profile.matchesPlayed}</span>
                                <span style={styles.statLabel}>Matchs</span>
                            </div>
                            <div style={styles.statBox}>
                                <span style={styles.statValue}>{profile.yellowCards}</span>
                                <span style={styles.statLabel}>🟨 Jaunes</span>
                            </div>
                            <div style={styles.statBox}>
                                <span style={styles.statValue}>{profile.redCards}</span>
                                <span style={styles.statLabel}>🟥 Rouges</span>
                            </div>
                            <div style={styles.statBox}>
                                <span style={styles.statValue}>
                                    {profile.averageRating?.toFixed(1) || '—'}⭐
                                </span>
                                <span style={styles.statLabel}>Note</span>
                            </div>
                            <div style={styles.statBox}>
                                <span style={styles.statValue}>{profile.salary?.toLocaleString()} MAD</span>
                                <span style={styles.statLabel}>Salaire</span>
                            </div>
                        </div>

                        <div style={styles.infoRow}>
                            <span>📍 {profile.city}</span>
                            <span>⚽ {profile.position}</span>
                            <span>🎂 {profile.age} ans</span>
                        </div>
                    </div>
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
    cancelBtn: {
        padding: '0.7rem 1.5rem', backgroundColor: '#f0f0f0',
        color: '#333', border: 'none', borderRadius: '8px',
        cursor: 'pointer', fontWeight: 'bold',
    },
    profileCard: {
        backgroundColor: 'white', borderRadius: '12px',
        padding: '2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        maxWidth: '700px',
    },
    profileHeader: { display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' },
    avatar: {
        width: '70px', height: '70px', borderRadius: '50%',
        backgroundColor: '#1a73e8', color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '24px', fontWeight: 'bold',
    },
    profileName: { margin: '0 0 4px', color: '#333' },
    profileSub: { margin: '0 0 8px', color: '#999', fontSize: '14px' },
    badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
    statsGrid: {
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem', marginBottom: '1.5rem',
    },
    statBox: {
        textAlign: 'center', padding: '1rem',
        backgroundColor: '#f8f9fa', borderRadius: '8px',
        display: 'flex', flexDirection: 'column', gap: '4px',
    },
    statValue: { fontSize: '22px', fontWeight: 'bold', color: '#1a73e8' },
    statLabel: { fontSize: '12px', color: '#999' },
    infoRow: {
        display: 'flex', gap: '2rem', color: '#555',
        fontSize: '14px', borderTop: '1px solid #f0f0f0', paddingTop: '1rem',
    },
};

export default Profile;