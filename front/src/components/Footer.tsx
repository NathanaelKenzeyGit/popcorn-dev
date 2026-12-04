import { Link } from "react-router";

function Footer() {
    return (
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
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
        </footer>
    );
}

export default Footer;
