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
                <button
                    type="button"
                    popoverTarget="menu-mobile"
                    className="btn btn-ghost lg:hidden"
                    style={{ anchorName: "--menu-mobile" }}
                >
                    Menu
                </button>
                <ul
                    id="menu-mobile"
                    popover="auto"
                    className="dropdown dropdown-end menu bg-base-200 rounded-box mt-3 w-max p-2 shadow lg:hidden"
                    style={{ positionAnchor: "--menu-mobile" }}
                >
                    {liens.map((lien) => (
                        <li key={lien.adresse}>
                            <NavLink
                                to={lien.adresse}
                                className={classeDuLien}
                                onClick={() => document.getElementById("menu-mobile")?.hidePopover()}
                            >
                                {lien.libelle}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;
