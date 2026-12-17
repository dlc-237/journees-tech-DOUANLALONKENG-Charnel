import "../style/chiffres_cles.css"
import { activites } from "../data/activites.js"
import { calculerStatistiques } from "../utils/statistiques.js"

export default function Chiffres_cles() {
    const stats = calculerStatistiques(activites)

    return (
        <section className="chiffres">
            <h2>Chiffres clés</h2>
            <dl>
                <div><dt>Activités</dt><dd>{stats.nombreActivites}</dd></div>
                <div><dt>Places</dt><dd>{stats.places}</dd></div>
                <div><dt>Inscrits</dt><dd>{stats.inscrits}</dd></div>
                <div><dt>Places restantes</dt><dd>{stats.placesRestantes}</dd></div>
                <div><dt>Remplissage</dt><dd>{stats.tauxRemplissage} %</dd></div>
                <div><dt>Activités complètes</dt><dd>{stats.activitesCompletes}</dd></div>
            </dl>
        </section>
    )
}