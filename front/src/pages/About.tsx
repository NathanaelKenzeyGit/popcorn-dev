import PageHero from "../components/PageHero";

function About() {
    return (
        <PageHero
            title="Le popcorn, cinéma indépendant à Lyon."
            text="Deux salles, un comptoir et des films choisis un par un. Voici qui nous sommes et ce qui se prépare."
            link="programmation"
            linkLabel="Voir la programmation"
            video="/popcorn.webm"
        ></PageHero>
    );
}

export default About;
