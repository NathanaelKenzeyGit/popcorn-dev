import Field from "../components/Field";

function Contact() {
    return (
        <section className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
            <h1 className="page-title">Contact</h1>
            <p className="text-xl">Une question, une salle à privatiser ? Écrivez-nous.</p>
            <form className="flex max-w-xl flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
                <p>Tous les champs sont obligatoires, sauf le téléphone.</p>
                <Field id="type" label="Votre demande">
                    <select id="type" name="type" className="select" defaultValue="contact">
                        <option value="contact">Une question</option>
                        <option value="private_hire">Privatiser une salle</option>
                    </select>
                </Field>
                <Field id="name" label="Votre nom">
                    <input id="name" name="name" type="text" className="input" autoComplete="name" required />
                </Field>
                <Field id="email" label="Votre e-mail" hint="Pour vous répondre.">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="input"
                        autoComplete="email"
                        aria-describedby="email-hint"
                        required
                    />
                </Field>
                <Field id="phone" label="Votre téléphone (facultatif)">
                    <input id="phone" name="phone" type="tel" className="input" autoComplete="tel" />
                </Field>
                <Field id="message" label="Votre message">
                    <textarea id="message" name="message" className="textarea" rows={5} required />
                </Field>
                <button type="submit" className="btn btn-primary self-start">
                    Envoyer
                </button>
            </form>
        </section>
    );
}

export default Contact;
