import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Accueil from "./pages/Accueil";
import FicheFilm from "./pages/FicheFilm";
import InfosPratiques from "./pages/InfosPratiques";
import Programmation from "./pages/Programmation";
import TousLesFilms from "./pages/TousLesFilms";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageIntrouvable from "./pages/PageIntrouvable";

function App() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView();
        } else {
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    }, [pathname, hash]);

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">
                <Routes>
                    <Route index element={<Accueil />} />
                    <Route path="films/:id" element={<FicheFilm />} />
                    <Route path="infos-pratiques" element={<InfosPratiques />} />
                    <Route path="programmation" element={<Programmation />} />
                    <Route path="films" element={<TousLesFilms />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="*" element={<PageIntrouvable />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
