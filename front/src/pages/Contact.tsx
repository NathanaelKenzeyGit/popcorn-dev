import Champ from "../components/Champ";
import TitreOnglet from "../components/TitreOnglet";

function Contact() {
    return (
        <section className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
            <TitreOnglet titre="Contact" />
            <h1 className="titre-page">Contact</h1>
            <p className="text-xl">Une question, une salle à privatiser ? Écrivez-nous.</p>
            <form className="flex max-w-xl flex-col gap-4" onSubmit={(evenement) => evenement.preventDefault()}>
                <p>Tous les champs sont obligatoires, sauf le téléphone.</p>
                <Champ id="type" label="Votre demande">
                    <select id="type" name="type" className="select" defaultValue="contact">
                        <option value="contact">Une question</option>
                        <option value="privatisation">Privatiser une salle</option>
                    </select>
                </Champ>
                <Champ id="nom" label="Votre nom">
                    <input id="nom" name="nom" type="text" className="input" autoComplete="name" required />
                </Champ>
                <Champ id="email" label="Votre e-mail" aide="Pour vous répondre.">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="input"
                        autoComplete="email"
                        aria-describedby="email-aide"
                        required
                    />
                </Champ>
                <Champ id="telephone" label="Votre téléphone (facultatif)">
                    <input id="telephone" name="telephone" type="tel" className="input" autoComplete="tel" />
                </Champ>
                <Champ id="message" label="Votre message">
                    <textarea id="message" name="message" className="textarea" rows={5} required />
                </Champ>
                <button type="submit" className="btn btn-primary self-start">
                    Envoyer
                </button>
            </form>
        </section>
    );
}

export default Contact;
