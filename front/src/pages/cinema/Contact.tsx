import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { apiCall, ApiError } from "../../api/client";
import Alert from "../../components/ui/Alert";
import Field from "../../components/ui/Field";
import type { ContactErrors, ContactMessage } from "../../types";

const emptyMessage: ContactMessage = { type: "contact", name: "", email: "", phone: "", message: "" };

// ! Contact : la page du formulaire de contact
function Contact() {
    // ? Champs contrôlés : la valeur de chaque champ vit dans cet état
    const [fields, setFields] = useState<ContactMessage>(emptyMessage);
    const [errors, setErrors] = useState<ContactErrors>({});
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [serverError, setServerError] = useState(false);

    // ! handleChange : recopie la saisie d'un champ dans fields, à la clé donnée par son name.
    function handleChange(event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) {
        setFields({ ...fields, [event.target.name]: event.target.value });
    }

    // ! handleSubmit : envoie le message au serveur, puis affiche la confirmation ou les erreurs
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        // ? Sans cela, le navigateur recharge la page
        event.preventDefault();
        setSending(true);
        setErrors({});
        setServerError(false);

        try {
            await apiCall("/api/contact", { method: "POST", body: JSON.stringify(fields) });
            setSent(true);
        } catch (caught) {
            // ? 422 : des messages à afficher sous les champs ; le reste : une panne
            if (caught instanceof ApiError && caught.status === 422) {
                setErrors(caught.errors);
            } else {
                setServerError(true);
            }
        } finally {
            // ? Dans les deux cas, le bouton redevient cliquable
            setSending(false);
        }
    }

    return (
        <section className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
            <title>Contact · Popcorn</title>
            <meta name="description" content="Une question, une salle à privatiser ? Écrivez au Popcorn." />
            <h1 className="page-title">Contact</h1>
            {sent ? (
                <Alert type="success">Merci, votre message est envoyé. Nous vous répondons par e-mail.</Alert>
            ) : (
                <>
                    <p className="text-xl">Une question, une salle à privatiser ? Écrivez-nous.</p>
                    <form className="flex max-w-xl flex-col gap-4" onSubmit={handleSubmit} noValidate>
                        <p>Tous les champs sont obligatoires, sauf le téléphone.</p>
                        {serverError && <Alert type="error">L'envoi a échoué. Réessayez plus tard.</Alert>}
                        <Field id="type" label="Votre demande" error={errors.type}>
                            <select
                                id="type"
                                name="type"
                                className="select"
                                value={fields.type}
                                onChange={handleChange}
                                aria-invalid={errors.type ? true : undefined}
                                aria-describedby={errors.type ? "type-error" : undefined}
                            >
                                <option value="contact">Une question</option>
                                <option value="private_hire">Privatiser une salle</option>
                            </select>
                        </Field>
                        <Field id="name" label="Votre nom" error={errors.name}>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                className="input"
                                autoComplete="name"
                                required
                                value={fields.name}
                                onChange={handleChange}
                                aria-invalid={errors.name ? true : undefined}
                                aria-describedby={errors.name ? "name-error" : undefined}
                            />
                        </Field>
                        <Field id="email" label="Votre e-mail" hint="Pour vous répondre." error={errors.email}>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="input"
                                autoComplete="email"
                                required
                                value={fields.email}
                                onChange={handleChange}
                                aria-invalid={errors.email ? true : undefined}
                                aria-describedby={errors.email ? "email-hint email-error" : "email-hint"}
                            />
                        </Field>
                        <Field id="phone" label="Votre téléphone (facultatif)" error={errors.phone}>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                className="input"
                                autoComplete="tel"
                                value={fields.phone}
                                onChange={handleChange}
                                aria-invalid={errors.phone ? true : undefined}
                                aria-describedby={errors.phone ? "phone-error" : undefined}
                            />
                        </Field>
                        <Field id="message" label="Votre message" error={errors.message}>
                            <textarea
                                id="message"
                                name="message"
                                className="textarea"
                                rows={5}
                                required
                                value={fields.message}
                                onChange={handleChange}
                                aria-invalid={errors.message ? true : undefined}
                                aria-describedby={errors.message ? "message-error" : undefined}
                            />
                        </Field>
                        <button type="submit" className="btn btn-primary self-start" disabled={sending}>
                            {sending ? "Envoi…" : "Envoyer"}
                        </button>
                    </form>
                </>
            )}
        </section>
    );
}

export default Contact;
