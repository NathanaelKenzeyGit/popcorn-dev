import { Link, NavLink } from "react-router";
import { useAuth } from "../auth/useAuth";
import { apiCall } from "../api/client";

const links = [
    { path: "/programmation", label: "Programmation" },
    { path: "/films", label: "Tous les films" },
    { path: "/infos-pratiques", label: "Infos pratiques" },
    { path: "/contact", label: "Contact" },
    { path: "/a-propos", label: "À propos" },
];

// ! linkClass : marque le lien de la page en cours (NavLink donne isActive)
function linkClass({ isActive }: { isActive: boolean }) {
    return isActive ? "menu-active" : "";
}

// ! Navbar : la barre de navigation, avec connexion ou déconnexion selon qui est connecté
function Navbar() {
    const { user, loading, refreshUser } = useAuth();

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
            <div className="navbar-start">
                <Link to="/" className="btn btn-ghost text-xl">
                    Popcorn
                </Link>
            </div>

            <nav className="navbar-center hidden lg:flex" aria-label="Navigation principale">
                <ul className="menu menu-horizontal  px-1">
                    {links.map((link) => (
                        <li key={link.path}>
                            <NavLink to={link.path} className={linkClass}>
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
                {/* ? Quand on sait qui est connecté : son pseudo et la déconnexion, sinon le lien de connexion */}
                {!loading &&
                    (user ? (
                        <div className="flex items-center gap-2">
                            {/* ? Le lien vers la gestion, seulement pour le gérant (le serveur vérifie aussi) */}
                            {user.roles.includes("ROLE_MANAGER") && (
                                <>
                                    <Link to="/gestion/seances" className="btn btn-ghost btn-sm">
                                        Séances
                                    </Link>
                                    <Link to="/gestion/films" className="btn btn-ghost btn-sm">
                                        Films
                                    </Link>
                                </>
                            )}
                            <span className="badge badge-primary badge-outline">{user.nickname}</span>
                            <button type="button" className="btn btn-ghost btn-sm" onClick={logoutUser}>
                                Se déconnecter
                            </button>
                        </div>
                    ) : (
                        <Link to="/connexion" className="btn btn-primary btn-sm">
                            Connexion
                        </Link>
                    ))}
                {/* Mobile */}
                <div className="dropdown dropdown-end lg:hidden">
                    <div tabIndex={0} role="button" className="btn btn-ghost">
                        Menu
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu dropdown-content bg-base-200 rounded-box z-1 mt-3 w-max p-2 shadow"
                    >
                        {links.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    className={linkClass}
                                    onClick={(event) => event.currentTarget.blur()}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
