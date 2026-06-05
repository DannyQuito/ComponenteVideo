import './App.css';
import javaImg from './img/javaScript_logo.png';
import reactImg from'./img/reactLogo.png';
import nodeImg from './img/nodeJs.png';
import Navbar from './componentes/Navbar.jsx';
import Hero from './componentes/Hero.jsx';
import Card from './componentes/Card.jsx';
import Footer from './componentes/Footer.jsx';
import {useState} from "react";
function App() {
  const [nombre, setNombre]= useState("");
  const [temaOscuro, setTemaOscuro]= useState(true);
  return (
    <>
    <div className= {temaOscuro? "oscuro":"claro"}>
      <Navbar
        nombre= {nombre}
        setNombre={setNombre}
      />
      <Hero
        nombre={nombre}
      />
      <div className= "cards-contenedor">
        <Card
        titulo="React"
        descripcion="Es un biblioteca util"
        imagen={reactImg}
        />
        <Card
          titulo= "Javascript"
          descripcion= "Esto es lo maximo"
          imagen={javaImg}
        />
        <Card
          titulo= "Node JS"
          descripcion= "Es es pilar de los JS"
          imagen={nodeImg}
        />
      </div>
      <Footer
        temaOscuro={temaOscuro}
        setTemaOscuro={setTemaOscuro}
      />
    </div>
      
    </>
  )
}

export default App
