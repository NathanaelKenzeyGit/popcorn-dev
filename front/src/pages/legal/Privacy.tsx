// ! Privacy : la page de la politique de confidentialité
function Privacy() {
    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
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
                Accès, rectification, suppression : écrivez à nathanael.kenzey@gmail.com. Réclamation possible auprès de
                la CNIL (cnil.fr).
            </p>
        </div>
    );
}

export default Privacy;
