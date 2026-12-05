type ImageTextProps = {
    title: string;
    text: string;
    textSecondary: string;
    image: string;
    imageAlt: string;
    reversed?: boolean;
};

// ! ImageText : une image et un texte côte à côte ; reversed passe le texte à gauche
function ImageText({ title, text, image, imageAlt, textSecondary, reversed }: ImageTextProps) {
    return (
        <section className="mx-auto max-w-6xl px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <img src={image} alt={imageAlt} className="rounded-box aspect-4/3 object-cover w-full" />
                <div className={`flex flex-col items-start gap-6 ${reversed ? "md:order-first" : ""}`}>
                    <h2 className="section-title">{title}</h2>
                    <div className="flex flex-col gap-2 text-xl">
                        <p>{text}</p>
                        <p>{textSecondary}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default ImageText;
