import "../style/Info.css"

export default function Infos_pratique(){
    return(
        <section className="info_pratique">
            <h2>Infos Pratiques</h2>
            <p className="lieu">Campus ISTILE, Amphi A</p>
            <img src="favicon.svg"  />
            <label htmlFor="question">Une question ?</label>
            <input type="text" name="" id="question" />
        </section>
        
    )
}