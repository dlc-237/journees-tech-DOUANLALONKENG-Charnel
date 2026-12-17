export function calculerStatistiques(liste) {
    const places = liste.reduce((total, a) => total + a.places, 0)
    const inscrits = liste.reduce((total, a) => total + a.inscrits, 0)

    return {
        nombreActivites: liste.length,
        places,
        inscrits,
        placesRestantes: places - inscrits,
        tauxRemplissage: places === 0 ? 0 : Math.round((inscrits / places) * 100),
        activitesCompletes: liste.filter((a) => a.inscrits >= a.places).length,
    }
}