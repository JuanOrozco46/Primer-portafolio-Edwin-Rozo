import { Header } from "./components/Header/Header";
import { Perfil } from "./components/Perfil/Perfil";
import { Introduccion } from "./components/Introduccion/Introduccion";
import { Proyectos } from "./components/Proyectos/Proyectos";
import { Estudios } from "./components/Estudios/Estudios";
import { Footer } from "./components/Footer/Footer";
import "./App.css";
export const App = () => {
  return (
    <div className="app">
      <Header />
      <Perfil
        imagen="/perfil.jpg"
        nombre="Juan Manuel Orozco"
        rol="Desarrollador Full Stack"
      />
      <Introduccion
        texto="Por el momento soy Aprendiz de Analisis y desarrollo de software, dedicado a los conocimientos por el desarrollo completo y en general por eso dedicado al full stack"
      />
      <Proyectos />
      <Estudios />
      <Footer />
    </div>
  );
};