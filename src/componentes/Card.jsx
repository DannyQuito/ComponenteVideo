import {useState} from "react";
function Card(props){
    const [activo, setActivo]= useState(false);
    const [gustar, setGustar]= useState(0);
    return(
        <div 
            className= {activo ? "cardActiva":"card"}
            onClick={()=> setActivo(!activo)}
        >
            <img
                src={props.imagen}
                alt={props.titulo}
                className= "cardImg"
            />
            <h2>{props.titulo}</h2>
            <p>{props.descripcion}</p>
            <button
                onClick={(e)=>{e.stopPropagation(setGustar(gustar + 1))}}
            >
                Me Gusta👍
            </button>
            <p>Likes: {gustar}</p>
        </div>
        
    );
}
export default Card;