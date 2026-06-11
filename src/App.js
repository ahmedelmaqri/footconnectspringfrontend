import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Players from './pages/players/Players';
import Matches from './pages/matches/Matches';
import Workouts from './pages/workouts/Workouts';
import Diets from './pages/diets/Diets';
import Profile from './pages/players/Profile';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/players" element={
                        <PrivateRoute><Players /></PrivateRoute>
                    } />
                    <Route path="/matches" element={
                        <PrivateRoute><Matches /></PrivateRoute>
                    } />
                    <Route path="/workouts" element={
                        <PrivateRoute><Workouts /></PrivateRoute>
                    } />
                    <Route path="/diets" element={
                        <PrivateRoute><Diets /></PrivateRoute>
                    } />
                    <Route path="/profile" element={
                        <PrivateRoute><Profile /></PrivateRoute>
                    } />
                    <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;