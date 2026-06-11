import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Players = () => {
    const [players, setPlayers] = useState([]);
    const [search, setSearch] = useState('');
    const [filterPosition, setFilterPosition] = useState('');
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchPlayers();
    }, []);

    const fetchPlayers = async () => {
        try {
            const res = await API.get('/api/players');
            setPlayers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const filtered = players.filter(p => {
        const matchName = `${p.firstName} ${p.lastName}`
            .toLowerCase()
            .includes(search.toLowerCase());
        const matchPosition = filterPosition
            ? p.position === filterPosition
            : true;
        return matchName && matchPosition;
    });

    return (
        <div style={styles.container}>
            {/* Navbar */}
            <div style={styles.navbar}>
                <h2 style={styles.logo}>⚽ FootConnect</h2>
                <div style={styles.navLinks}>
                    <span style={styles.navItem}
                        onClick={() => navigate('/players')}>Joueurs</span>
                    <span style={styles.navItem}
                        onClick={() => navigate('/matches')}>Matchs</span>
                    <span style={styles.navItem}
                        onClick={() => navigate('/workouts')}>Workouts</span>
                    <span style={styles.navItem}
                        onClick={() => navigate('/diets')}>Diets</span>
                    <span style={styles.navItem}
                        onClick={() => navigate('/profile')}>Créer un profil joueur</span>
                    <button style={styles.logoutBtn}
                        onClick={handleLogout}>Déconnexion</button>
                </div>
            </div>

            {/* Contenu */}
            <div style={styles.content}>
                <h2 style={styles.pageTitle}>Liste des Joueurs</h2>

                {/* Filtres */}
                <div style={styles.filters}>
                    <input
                        style={styles.searchInput}
                        type="text"
                        placeholder="Rechercher par nom..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        style={styles.select}
                        value={filterPosition}
                        onChange={(e) => setFilterPosition(e.target.value)}>
                        <option value="">Toutes les positions</option>
                        <option value="GOALKEEPER">Gardien</option>
                        <option value="DEFENDER">Défenseur</option>
                        <option value="MIDFIELDER">Milieu</option>
                        <option value="FORWARD">Attaquant</option>
                    </select>
                </div>

                {/* Tableau */}
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.tableHeader}>
                            <th style={styles.th}>Nom</th>
                            <th style={styles.th}>Position</th>
                            <th style={styles.th}>Statut</th>
                            <th style={styles.th}>Buts</th>
                            <th style={styles.th}>Matchs</th>
                            <th style={styles.th}>Note ⭐</th>
                            <th style={styles.th}>Ville</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((player) => (
                            <tr key={player.id} style={styles.tableRow}>
                                <td style={styles.td}>
                                    {player.firstName} {player.lastName}
                                </td>
                                <td style={styles.td}>{player.position}</td>
                                <td style={styles.td}>
                                    <span style={{
                                        ...styles.badge,
                                        backgroundColor:
                                            player.status === 'ACTIVE' ? '#d4edda' :
                                            player.status === 'INJURED' ? '#f8d7da' :
                                            '#fff3cd'
                                    }}>
                                        {player.status}
                                    </span>
                                </td>
                                <td style={styles.td}>{player.goalsScored}</td>
                                <td style={styles.td}>{player.matchesPlayed}</td>
                                <td style={styles.td}>
                                    {player.averageRating?.toFixed(1) || '—'}
                                </td>
                                <td style={styles.td}>{player.city}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filtered.length === 0 && (
                    <p style={styles.empty}>Aucun joueur trouvé.</p>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: { minHeight: '100vh', backgroundColor: '#f0f4f8' },
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#1a73e8',
        color: 'white',
    },
    logo: { margin: 0, fontSize: '20px' },
    navLinks: { display: 'flex', alignItems: 'center', gap: '1.5rem' },
    navItem: { cursor: 'pointer', fontWeight: '500', fontSize: '14px' },
    logoutBtn: {
        padding: '0.4rem 1rem',
        backgroundColor: 'white',
        color: '#1a73e8',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    content: { padding: '2rem' },
    pageTitle: { color: '#333', marginBottom: '1.5rem' },
    filters: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
    searchInput: {
        padding: '0.6rem 1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        width: '250px',
    },
    select: {
        padding: '0.6rem 1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: 'white',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    },
    tableHeader: { backgroundColor: '#1a73e8', color: 'white' },
    th: { padding: '1rem', textAlign: 'left', fontWeight: '600' },
    tableRow: { borderBottom: '1px solid #f0f0f0' },
    td: { padding: '0.9rem 1rem', color: '#444', fontSize: '14px' },
    badge: {
        padding: '3px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '500',
    },
    empty: { textAlign: 'center', color: '#999', marginTop: '2rem' },
};

export default Players;