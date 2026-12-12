import { useState } from "react";
import type { SubmitEvent, ChangeEvent } from "react";
import { Link, useNavigate } from "react-router";
import { apiCall, ApiError } from "../../api/client";
import Alert from "../../components/ui/Alert";
import Field from "../../components/ui/Field";
import type { Credentials } from "../../types";
import { useAuth } from "../../auth/useAuth";

const emptyCredentials: Credentials = { email: "", password: "" };

// ! Login : la page de connexion
function Login() {
    const [fields, setFields] = useState<Credentials>(emptyCredentials);
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    // ? Pour mettre à jour la personne connectée dans tout le site après la connexion
    const { refreshUser } = useAuth();
    // ? Pour changer de page après la connexion
    const navigate = useNavigate();

    // ! handleChange : recopie la saisie d'un champ dans fields, à la clé donnée par son name.
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setFields({ ...fields, [event.target.name]: event.target.value });
    }

    // ! handleSubmit : envoie les identifiants ; si c'est bon, met à jour la personne connectée et revient à l'accueil
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSending(true);
        setError("");

        try {
            // ? Le serveur vérifie les identifiants et pose le cookie de session
            await apiCall("/api/login", { method: "POST", body: JSON.stringify(fields) });
            // ? On redemande qui est connecté avant de changer de page : la navbar affiche déjà le pseudo
            await refreshUser();
            navigate("/");
        } catch (caught) {
            // ? 401 : identifiants faux ou trop d'essais, le serveur donne le message ; le reste : une panne
            if (caught instanceof ApiError && caught.status === 401) {
                setError(caught.message);
            } else {
                setError("La connexion a échoué. Réessayez plus tard.");
            }
        } finally {
            setSending(false);
        }
    }

    return (
        <section className="mx-auto flex max-w-md flex-col gap-6 px-6 py-12">
            <title>Connexion · Popcorn</title>
            <h1 className="page-title">Connexion</h1>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                {error && <Alert type="error">{error}</Alert>}
                <Field id="email" label="E-mail">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="input"
                        autoComplete="email"
                        required
                        value={fields.email}
                        onChange={handleChange}
                    />
                </Field>
                <Field id="password" label="Mot de passe">
                    <input
                        id="password"
                        name="password"
                        type="password"
                        className="input"
                        autoComplete="current-password"
                        required
                        value={fields.password}
                        onChange={handleChange}
                    />
                </Field>
                <button type="submit" className="btn btn-primary self-start" disabled={sending}>
                    {sending ? "Connexion…" : "Se connecter"}
                </button>
            </form>
            <p>
                Pas encore de compte ?{" "}
                <Link to="/inscription" className="link">
                    Créer un compte
                </Link>
            </p>
        </section>
    );
}

export default Login;
