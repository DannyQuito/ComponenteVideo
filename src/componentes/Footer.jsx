function Footer(props){
    return(
        <footer>
            <p>·2026 Mi Primera Pagina</p>
            <button
                onClick={()=>props.setTemaOscuro(!props.temaOscuro)}
            >
                Cambiar Fondo
            </button>
        </footer>
    );
}
export default Footer;