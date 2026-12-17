import Info from "./Info.jsx";
import Welcome from "./Welcome.jsx";
import "../style/Accueil.css"

export default function Accueil() {
    return(
        <section className="Accueil" id="accueil">
            <>
            <Welcome />
            <Info />
            </>
        </section>
        
    )
}