type TitreOngletProps = {
    titre: string;
};

function TitreOnglet({ titre }: TitreOngletProps) {
    return <title>{`${titre} | Popcorn`}</title>;
}

export default TitreOnglet;
