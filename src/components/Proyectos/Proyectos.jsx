import { TarjetaProyecto } from "./TarjetaProyecto";
export const Proyectos = () => {
    return (
        <section id="proyectos" className="proyectos">
            <h2>Proyectos</h2>
            <div className="proyectos__grid">
                <TarjetaProyecto
                    imagen="/proyecto-1.jpg"
                    titulo="App de Recetas"
                    descripcion="Aplicación web para descubrir y guardar recetas favoritas."
                />
                <TarjetaProyecto
                    imagen="/proyecto-2.jpg"
                    titulo="Gestor de Tareas"
                    descripcion="Organizador de tareas diarias con categorías y prioridades."
                />
            </div>
        </section>
    );
};