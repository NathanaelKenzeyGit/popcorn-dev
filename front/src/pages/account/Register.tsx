import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { apiCall, ApiError } from "../../api/client";
import Alert from "../../components/ui/Alert";
import Field from "../../components/ui/Field";
import type { Registration, RegistrationErrors } from "../../types";
import { useAuth } from "../../auth/useAuth";

const emptyRegistration: Registration = { email: "", nickname: "", password: "", passwordConfirmation: "" };

// ! Register : la page de création de compte
function Register() {
    // ? Ce que la personne tape dans le formulaire
    const [fields, setFields] = useState<Registration>(emptyRegistration);

    // ? Un message par champ, renvoyé par le serveur (422)
    const [errors, setErrors] = useState<RegistrationErrors>({});

    // ? Le message général, quand le serveur ne répond pas
    const [error, setError] = useState("");

    // ? Vrai pendant l'envoi : le bouton se désactive, pas de double compte
    const [sending, setSending] = useState(false);

    // ? Pour mettre à jour la personne connectée dans tout le site après l'inscription
    const { refreshUser } = useAuth();

    // ? Pour changer de page après l'inscription
    const navigate = useNavigate();

    // ! handleChange : recopie la saisie d'un champ dans fields, à la clé donnée par son name.
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setFields({ ...fields, [event.target.name]: event.target.value });
    }

    // ! handleSubmit : envoi du formulaire : le serveur crée le compte et ouvre la session
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        // ? Sans ça, le navigateur recharge la page et React perd tout
        event.preventDefault();
        setSending(true);
        // ? Nouvel essai : on efface les messages du précédent
        setError("");
        setErrors({});

        try {
            // ? Le serveur valide les champs, crée le compte et pose le cookie de session
            await apiCall("/api/register", { method: "POST", body: JSON.stringify(fields) });
            // ? On redemande qui est connecté avant de changer de page : la navbar affiche déjà le pseudo
            await refreshUser();
            navigate("/");
        } catch (caught) {
            // ? 422 : une règle n'est pas respectée, le serveur donne un message par champ ; le reste : une panne
            if (caught instanceof ApiError && caught.status === 422) {
                setErrors(caught.errors);
            } else {
                setError("L'inscription a échoué. Réessayez plus tard.");
            }
        } finally {
            // ? Réussite ou échec, le bouton se réactive
            setSending(false);
        }
    }
    return (
        <section className="mx-auto flex max-w-md flex-col gap-6 px-6 py-12">
            <title>Inscription · Popcorn</title>
            <h1 className="page-title">Inscription</h1>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                {error && <Alert type="error">{error}</Alert>}
                <Field id="email" label="E-mail" error={errors.email}>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        className="input"
                        autoComplete="email"
                        required
                        value={fields.email}
                        onChange={handleChange}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? "email-error" : undefined}
                    />
                </Field>
                <Field id="nickname" label="Pseudo" error={errors.nickname}>
                    <input
                        type="text"
                        id="nickname"
                        name="nickname"
                        className="input"
                        autoComplete="nickname"
                        required
                        value={fields.nickname}
                        onChange={handleChange}
                        aria-invalid={errors.nickname ? true : undefined}
                        aria-describedby={errors.nickname ? "nickname-error" : undefined}
                    />
                </Field>
                <Field
                    id="password"
                    label="Mot de passe"
                    error={errors.password}
                    hint="10 caractères au minimum, avec une majuscule, un chiffre et un caractère spécial."
                >
                    <input
                        type="password"
                        name="password"
                        id="password"
                        className="input"
                        autoComplete="new-password"
                        required
                        value={fields.password}
                        onChange={handleChange}
                        aria-describedby={errors.password ? "password-hint password-error" : "password-hint"}
                        aria-invalid={errors.password ? true : undefined}
                    />
                </Field>
                <Field id="passwordConfirmation" label="Confirmer le mot de passe" error={errors.passwordConfirmation}>
                    <input
                        type="password"
                        name="passwordConfirmation"
                        id="passwordConfirmation"
                        className="input"
                        autoComplete="new-password"
                        required
                        value={fields.passwordConfirmation}
                        onChange={handleChange}
                        aria-describedby={errors.passwordConfirmation ? "passwordConfirmation-error" : undefined}
                        aria-invalid={errors.passwordConfirmation ? true : undefined}
                    />
                </Field>
                <button type="submit" className="btn btn-primary self-start" disabled={sending}>
                    {sending ? "Création…" : "Créer mon compte"}
                </button>
            </form>
            <p>
                Déjà un compte ?{" "}
                <Link to="/connexion" className="link">
                    Connexion
                </Link>
            </p>
        </section>
    );
}
export default Register;
