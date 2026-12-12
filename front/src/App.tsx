import { Route, Routes } from "react-router";
import ProtectedRoute from "./auth/ProtectedRoute";
import Home from "./pages/Home";
import MovieDetails from "./pages/movie/MovieDetails";
import PracticalInfo from "./pages/cinema/PracticalInfo";
import Schedule from "./pages/movie/Schedule";
import AllMovies from "./pages/movie/AllMovies";
import Contact from "./pages/cinema/Contact";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AdminScreenings from "./pages/admin/AdminScreenings";
import AdminMovies from "./pages/admin/AdminMovies";
import About from "./pages/cinema/About";
import LegalNotice from "./pages/legal/LegalNotice";
import Privacy from "./pages/legal/Privacy";
import NotFound from "./pages/NotFound";
import MyWishes from "./pages/account/MyWishes";
import Login from "./pages/account/Login";
import Register from "./pages/account/Register";
import MyProfile from "./pages/account/MyProfile";

function App() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">
                <Routes>
                    <Route index element={<Home />} />
                    <Route path="films/:id" element={<MovieDetails />} />
                    <Route path="infos-pratiques" element={<PracticalInfo />} />
                    <Route path="programmation" element={<Schedule />} />
                    <Route path="films" element={<AllMovies />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="connexion" element={<Login />} />
                    <Route path="inscription" element={<Register />} />
                    <Route path="a-propos" element={<About />} />
                    <Route path="mentions-legales" element={<LegalNotice />} />
                    <Route path="confidentialite" element={<Privacy />} />
                    <Route
                        path="mes-envies"
                        element={
                            <ProtectedRoute>
                                <MyWishes />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="gestion/seances"
                        element={
                            <ProtectedRoute role="ROLE_MANAGER">
                                <AdminScreenings />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="gestion/films"
                        element={
                            <ProtectedRoute role="ROLE_MANAGER">
                                <AdminMovies />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="mon-profil"
                        element={
                            <ProtectedRoute>
                                <MyProfile />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
