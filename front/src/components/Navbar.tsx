import { Link, NavLink } from "react-router";

const links = [
    { path: "/programmation", label: "Programmation" },
    { path: "/films", label: "Tous les films" },
    { path: "/infos-pratiques", label: "Infos pratiques" },
    { path: "/contact", label: "Contact" },
];

function linkClass({ isActive }: { isActive: boolean }) {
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
                    {links.map((link) => (
                        <li key={link.path}>
                            <NavLink to={link.path} className={linkClass}>
                                {link.label}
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
