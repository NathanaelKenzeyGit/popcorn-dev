import { useParams } from "react-router";
import { films } from "../donnees";

function FicheFilm() {
    const { id } = useParams();
    const film = films.find((f) => f.id === Number(id));

    if (!film) {
        return <p role="alert">Ce film n'existe pas.</p>;
    }

    return (
        <>
            <h1 className="titre-page">{film.titre}</h1>
            <p>{film.synopsis}</p>
        </>
    );
}

export default FicheFilm;
