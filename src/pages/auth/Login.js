import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const res = await API.post('/api/auth/login', { email, password });
        // res.data est directement le token string
        login(res.data, email);
        navigate('/players');
    } catch (err) {
        setError('Email ou mot de passe incorrect');
    }
};

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>⚽ FootConnect</h2>
                <h3 style={styles.subtitle}>Connexion</h3>
                {error && <p style={styles.error}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <input
                        style={styles.input}
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        style={styles.input}
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button style={styles.button} type="submit">
                        Se connecter
                    </button>
                </form>
                <p style={styles.link}>
                    Pas de compte ?{' '}
                    <span style={styles.linkText}
                        onClick={() => navigate('/register')}>
                        S'inscrire
                    </span>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f0f4f8',
    },
    card: {
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '360px',
    },
    title: {
        textAlign: 'center',
        color: '#1a73e8',
        marginBottom: '0.5rem',
    },
    subtitle: {
        textAlign: 'center',
        color: '#444',
        marginBottom: '1.5rem',
    },
    input: {
        width: '100%',
        padding: '0.75rem',
        marginBottom: '1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        boxSizing: 'border-box',
    },
    button: {
        width: '100%',
        padding: '0.75rem',
        backgroundColor: '#1a73e8',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
    },
    error: {
        color: 'red',
        textAlign: 'center',
        marginBottom: '1rem',
    },
    link: {
        textAlign: 'center',
        marginTop: '1rem',
        color: '#666',
    },
    linkText: {
        color: '#1a73e8',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};

export default Login;