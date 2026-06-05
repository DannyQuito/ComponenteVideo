import { useState } from "react";
function Hero(props){
    const [mensaje, setMensaje]= useState("");
    const [mostrarInfo, setMostrarInfo]= useState(false);
    const [contador, setContador]= useState(0);
    return(
        <section>
            <h1>Bienvenido a mi landing Page {props.nombre}</h1>
            <p>
                Proyecto desarrollado para 
                hacer mi landing page.
            </p>
            <button onClick={()=>setMensaje("Hola Mi nombre es Danny Quito y estudio Software")}>
                Conocerme a mi
            </button>
            <p>{mensaje}</p>
            <button
                onClick={()=>setMostrarInfo(!mostrarInfo)}
            >
                Mostrar/Ocultar Informacion
            </button>
            {
                mostrarInfo &&
                <p>
                    Me gusta React, JavaScript y la elaboracion de codigo.
                </p>
            }
            <h3>Visitas: {contador}</h3>
            <button onClick={()=> setContador(contador+1)}>
                Aumentar
            </button>
        </section>
    );
}
export default Hero;