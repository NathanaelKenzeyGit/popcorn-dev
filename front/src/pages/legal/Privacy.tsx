import { Link } from "react-router";
// ! Privacy : la page de la politique de confidentialité
function Privacy() {
    return (
        <div className="mx-auto flex container flex-col gap-6 px-6 py-12">
            <title>Confidentialité · Popcorn</title>
            <h1 className="page-title">Confidentialité</h1>

            <h2 className="section-title">Données collectées</h2>
            <p>
                Compte : e-mail, pseudo, mot de passe haché, gardés trois ans après l'inscription. Contact : vos
                messages sont envoyés par e-mail (Resend) et ne sont pas enregistrés sur le site.
            </p>

            <h2 className="section-title">Cookies</h2>
            <p>Un seul cookie, celui de la session, indispensable : il n'exige pas votre accord.</p>

            <h2 className="section-title">Vos droits</h2>
            <p>
                Après connexion,{" "}
                <Link to="/mon-profil" className="link link-primary">
                    Mon profil
                </Link>{" "}
                affiche votre pseudo et votre e-mail. Son bouton « Supprimer mon compte » efface votre compte et vos
                envies, après confirmation : tout de suite, définitivement, avec déconnexion. Rectification, autre accès
                ou suppression : écrivez à nathanael.kenzey@gmail.com. Réclamation possible auprès de la CNIL (cnil.fr).
            </p>
        </div>
    );
}

export default Privacy;
