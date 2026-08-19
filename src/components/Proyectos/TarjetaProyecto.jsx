export const TarjetaProyecto = (props) => {
    return (
        <article className="tarjeta-proyecto">
            <img
            className="tarjeta-proyecto_imagen"
            src={props.imagen}
            alt={props.titulo}
            />
            <h3 className="tarjeta-proyecto_titulo">{props.titulo}</h3>
            <p className="tarjeta-proyecto_descripcion">{props.descripcion}</p>
        </article>
    );
};