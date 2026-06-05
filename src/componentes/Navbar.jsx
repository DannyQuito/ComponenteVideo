
function Navbar(props){
    return(
        <nav>
            <h2>Mi Landing Page</h2>
            <input
                type= "text"
                placeholder="Escribe tu nombre Usuario"
                onChange={(e)=>props.setNombre(e.target.value)}
            />
            <p>Hola es un placer tenerte 
                aqui, en mi presentacion {props.nombre}</p>
        </nav>
    )
}
export default Navbar;