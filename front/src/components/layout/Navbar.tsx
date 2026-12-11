import { Link, NavLink } from "react-router";
import { useAuth } from "../../auth/useAuth";
import { apiCall } from "../../api/client";
import Badge from "../ui/Badge";

const links = [
    { path: "/programmation", label: "Programmation" },
    { path: "/films", label: "À l'affiche" },
    { path: "/infos-pratiques", label: "Infos pratiques" },
    { path: "/contact", label: "Contact" },
    { path: "/a-propos", label: "À propos" },
];

const managerLinks = [
    { path: "/gestion/seances", label: "Gérer les séances" },
    { path: "/gestion/films", label: "Gérer les films" },
];

// ! linkClass : marque le lien de la page en cours (NavLink donne isActive)
function linkClass({ isActive }: { isActive: boolean }) {
    return isActive ? "menu-active" : "";
}

// ! NavLinks : la liste des liens, écrite une seule fois pour le menu ordinateur et le menu mobile
function NavLinks({ isManager }: { isManager: boolean }) {
    // ? Le gérant voit en plus ses deux pages de gestion (le serveur vérifie aussi son rôle)
    const allLinks = isManager ? [...links, ...managerLinks] : links;

    return allLinks.map((link) => (
        <li key={link.path}>
            {/* ? blur() retire le focus : le menu mobile se referme après le clic */}
            <NavLink to={link.path} className={linkClass} onClick={(event) => event.currentTarget.blur()}>
                {link.label}
            </NavLink>
        </li>
    ));
}

// ! Navbar : la barre de navigation, avec connexion ou déconnexion selon qui est connecté
function Navbar() {
    const { user, loading, refreshUser } = useAuth();
    const isManager = user?.roles.includes("ROLE_MANAGER") ?? false;

    // ! logoutUser : déconnexion : POST au serveur, puis on redemande qui est connecté
    async function logoutUser() {
        try {
            await apiCall("/api/logout", { method: "POST" });
        } finally {
            await refreshUser();
        }
    }

    return (
        <header className="navbar bg-base-100 shadow-sm">
            {/* ? À gauche : le menu burger (petit écran seulement) et le logo */}
            <div className="navbar-start">
                {/* ? Une <nav> aussi sur petit écran : une seule des deux est visible, elles portent le même nom */}
                <nav className="dropdown xl:hidden" aria-label="Navigation principale">
                    <div tabIndex={0} role="button" className="btn btn-accent" aria-label="Ouvrir le menu">
                        Menu
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu dropdown-content bg-base-200 rounded-box z-1 mt-3 w-max p-2 shadow"
                    >
                        <NavLinks isManager={isManager} />
                    </ul>
                </nav>
                <Link to="/" className="btn btn-ghost text-xl">
                    Popcorn
                </Link>
            </div>

            {/* ? Au centre : les liens en ligne (grand écran seulement) */}
            <nav className="navbar-center hidden xl:flex" aria-label="Navigation principale">
                <ul className="menu menu-horizontal px-1">
                    <NavLinks isManager={isManager} />
                </ul>
            </nav>

            {/* ? À droite : le compte, sur tous les écrans, une fois qu'on sait qui est connecté */}
            <div className="navbar-end gap-2">
                {!loading &&
                    (user ? (
                        <>
                            <Badge variant="primary-outline">{user.nickname}</Badge>
                            <button type="button" className="btn btn-ghost" onClick={logoutUser}>
                                Se déconnecter
                            </button>
                        </>
                    ) : (
                        <Link to="/connexion" className="btn btn-primary">
                            Connexion
                        </Link>
                    ))}
            </div>
        </header>
    );
}

export default Navbar;
