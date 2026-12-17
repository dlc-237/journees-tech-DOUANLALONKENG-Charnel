

export default function Formulaire () {
    return(
        <div>
            <form action="" method="post">
                <fieldset>
                    <label htmlFor="">Nom <br />
                    <input type="text" placeholder="Votre nom s'il vous plait" required/>
                    </label><br />
                    <label htmlFor="">Email <br />
                    <input type="email" placeholder="Votre email s'il vous plait" required />
                    </label><br />
                    <fieldset>
                        <legend>Activités</legend>
                        <label><input type="checkbox" name="activites" value="conference" /> Conférence</label>
                        <label><input type="checkbox" name="activites" value="atelier" /> Atelier</label>
                        <label><input type="checkbox" name="activites" value="concours" /> Concours</label>
                    </fieldset>
                    <button type="submit">Envoyer</button>
                </fieldset>
            </form>
        </div>
    )
}