import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { Dashboard } from './pages/Dashboard';
import { TicketDetail } from './pages/TicketDetail';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';
import { Login } from './pages/Login';
import { SignUpPage } from './pages/SignUp';
import { Calendar } from './pages/Calendar';

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <DataProvider>
                <AuthProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<SignUpPage />} />

                            <Route element={<ProtectedRoute />}>
                                <Route path="/" element={<Layout />}>
                                    <Route index element={<Dashboard />} />
                                    <Route path="calendar" element={<Calendar />} />
                                    <Route path="ticket/:id" element={<TicketDetail />} />
                                    <Route path="my-projects" element={<Profile />} />
                                    <Route path="*" element={<NotFound />} />
                                </Route>
                            </Route>
                        </Routes>
                    </BrowserRouter>
                </AuthProvider>
            </DataProvider>
        </ThemeProvider>
    );
}

export default App;
