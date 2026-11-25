import { Link, NavLink } from "react-router";

const liens = [
    { adresse: "/programmation", libelle: "Programmation" },
    { adresse: "/films", libelle: "Tous les films" },
    { adresse: "/infos-pratiques", libelle: "Infos pratiques" },
    { adresse: "/contact", libelle: "Contact" },
];

function classeDuLien({ isActive }: { isActive: boolean }) {
    return isActive ? "menu-active" : "";
}

function Navbar() {
    return (
        <header className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <Link to="/" className="btn btn-ghost text-xl">
                    Popcorn
                </Link>
            </div>

            <nav className="navbar-end" aria-label="Navigation principale">
                <ul className="menu menu-horizontal hidden px-1 lg:flex">
                    {liens.map((lien) => (
                        <li key={lien.adresse}>
                            <NavLink to={lien.adresse} className={classeDuLien}>
                                {lien.libelle}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Mobile */}
                <div className="dropdown dropdown-end lg:hidden">
                    <div tabIndex={0} role="button" className="btn btn-ghost">
                        Menu
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu dropdown-content bg-base-200 rounded-box z-1 mt-3 w-max p-2 shadow"
                    >
                        {liens.map((lien) => (
                            <li key={lien.adresse}>
                                <NavLink
                                    to={lien.adresse}
                                    className={classeDuLien}
                                    onClick={(evenement) => evenement.currentTarget.blur()}
                                >
                                    {lien.libelle}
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
