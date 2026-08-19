export const Introduccion = (props) => {
    return (
        <section id="introduccion" className="introduccion">
            <h2>Sobre mí</h2>
            <p className="introduccion_texto">{props.texto}</p>
        </section>
    );
};