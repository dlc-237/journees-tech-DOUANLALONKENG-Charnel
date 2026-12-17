import Header from "./components/Header.jsx";
import Accueil from "./components/Accueil.jsx";
import Chiffres_cles from "./components/Chiffres_cles.jsx";
import Programme from "./components/Programme.jsx";
import Activite_a_la_une from "./components/Activite_a_la_une.jsx";
import Inscription from "./components/Inscription.jsx";
import Infos_pratique from "./components/Infos_pratiques.jsx";
import Footer from "./components/Footer.jsx";


export default function App() {
  return (
    <>
      <Header />
      <main>
        <Accueil />
        <Chiffres_cles />
        <Programme />
        <Activite_a_la_une />
        <Inscription />
        <Infos_pratique />
        <Footer />
      </main>
    </>
    
  );
}
