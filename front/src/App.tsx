import { useEffect, useState } from "react";

function App() {
    const [message, setMessage] = useState<string | null>(null);
    const [erreur, setErreur] = useState(false);

    useEffect(() => {
        fetch("/api/ping")
            .then((reponse) => {
                if (!reponse.ok) throw new Error("Erreur " + reponse.status);
                return reponse.json();
            })
            .then((donnees: { message: string }) => setMessage(donnees.message))
            .catch(() => setErreur(true));
    }, []);

    if (erreur) {
        return <p role="alert">L'API ne répond pas.</p>;
    }

    if (message === null) {
        return <p>Chargement…</p>;
    }

    return (
        <main>
            <h1>Popcorn</h1>
            <p>{message}</p>
        </main>
    );
}

export default App;
