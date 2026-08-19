export const Perfil = (props) => {
    return (
        <section id="perfil" className="perfil">
            <img
            className="perfil_imagen"
            src={props.imagen}
            alt={'Foto de perfil de ${props.nombre}'}
            />
            <h2 className="perfil_nombre">{props.nombre}</h2>
            <p className="perfil_rol">{props.rol}</p>
        </section>
    );
};