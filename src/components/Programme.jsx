

export default function Programme(){
    return(
        <section className="programme" id="programme">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Titre</th>
                        <th>Type</th>
                        <th>Jour</th>
                        <th>Créneau</th>
                        <th>Salle</th>
                        <th>Places</th>
                        <th>Inscrits</th>
                    </tr>
                </thead>
                 
                 <tbody>
                    <tr>
                        <th>1</th>
                        <th>Introduction a REACT</th>
                        <th>Atelier</th>
                        <th>1</th>
                        <th>08 h 30</th>
                        <th>Labo</th>
                        <th>30</th>
                        <th>30</th>
                    </tr>
                    <tr>
                        <th>2</th>
                        <th>Git et Github en equipe</th>
                        <th>Atelier</th>
                        <th>1</th>
                        <th>10 h 30</th>
                        <th>Labo</th>
                        <th>25</th>
                        <th>18</th>
                    </tr>
                    <tr>
                        <th>3</th>
                        <th>Introduction a REACT</th>
                        <th>Conference</th>
                        <th>1</th>
                        <th>14 h 00</th>
                        <th>Salle des actes</th>
                        <th>120</th>
                        <th>96</th>
                    </tr>
                 </tbody>
            </table>
        </section>
       
    )
}