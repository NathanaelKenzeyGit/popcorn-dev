import { Route, Routes } from "react-router";
import Accueil from "./pages/Accueil";
import FicheFilm from "./pages/FicheFilm";
import InfosPratiques from "./pages/InfosPratiques";
import Programmation from "./pages/Programmation";
import TousLesFilms from "./pages/TousLesFilms";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
function App() {
    return (
        <>
            <Navbar />
            <main>
                <Routes>
                    <Route index element={<Accueil />} />
                    <Route path="films/:id" element={<FicheFilm />} />
                    <Route path="infos-pratiques" element={<InfosPratiques />} />
                    <Route path="programmation" element={<Programmation />} />
                    <Route path="tous-les-films" element={<TousLesFilms />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="*" element={<p>Page introuvable</p>} />
                </Routes>
            </main>
        </>
    );
}

export default App;
