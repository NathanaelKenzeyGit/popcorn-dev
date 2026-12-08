import { Link } from "react-router";

// ! Footer : le pied de page, présent sur toutes les pages
function Footer() {
    return (
        <footer className="bg-neutral text-neutral-content">
            <div className="footer sm:footer-horizontal sm:justify-between mx-auto max-w-6xl px-6 py-10">
                <aside>
                    <p className="text-xl font-bold">Popcorn</p>
                    <p>Cinéma indépendant</p>
                    <p>© 2026 Popcorn</p>
                </aside>

                <nav aria-label="Liens du pied de page">
                    <h2 className="footer-title">Le cinéma</h2>
                    <Link to="/programmation" className="link link-hover">
                        Programmation
                    </Link>
                    <Link to="/films" className="link link-hover">
                        Tous les films
                    </Link>
                    <Link to="/infos-pratiques" className="link link-hover">
                        Infos pratiques
                    </Link>
                    <Link to="/contact" className="link link-hover">
                        Contact
                    </Link>
                    <Link to="/a-propos" className="link link-hover">
                        À propos
                    </Link>
                </nav>
                <nav aria-label="Informations légales">
                    <h2 className="footer-title">Informations</h2>
                    <Link to="/mentions-legales" className="link link-hover">
                        Mentions légales
                    </Link>
                    <Link to="/confidentialite" className="link link-hover">
                        Confidentialité
                    </Link>
                </nav>
            </div>
        </footer>
    );
}

export default Footer;
