const tasques = [];
const completades = [];

/**
 * Mostra el menú principal de l'aplicació i torna l'opció seleccionada.
 * @returns {number} Opció escollida per l'usuari.
 */
function mostrarMenu(){
    return Number(prompt(`
        1. Afegir tasca
        2. Mostrar tasques
        3. Marcar completada
        4. Eliminar tasca
        5. Estadístiques
        6. Mostrar tasques pendents
    `));
}

/**
 * Afegeix una nova tasca a la llista si el text és vàlid i no està duplicat.
 * @returns {string} Missatge amb el resultat de l'operació.
 */
function afegirTasca(){
    let novaTasca = prompt('Nova Tasca: ')?.trim() ?? '';
    if (novaTasca === '') return 'La tasca no pot estar buida';

    let duplicada = tasques.find(tasca => tasca.toLowerCase() === novaTasca.toLowerCase());
    if (duplicada) return 'Aquesta tasca ja existeix';

    tasques.push(novaTasca);
    completades.push(false);
    return 'Tasca afegida correctament';
}

/**
 * Mostra el llistat complet de tasques amb el seu estat.
 * @returns {string} Llistat de tasques o missatge si no n'hi ha.
 */
function mostrarTasques(){
    if (tasques.length === 0) return 'No hi ha tasques';
    let llistatTasques = '==== Llistat de tasques ====\n';

    tasques.forEach((tasca, index) =>{
        let estat = completades[index] ? 'Completada' : 'Pendent';
        let itemLlistat = `${index + 1}. ${tasca} - ${estat}`;
        llistatTasques += itemLlistat + '\n';
    });

    return llistatTasques;
}

/**
 * Mostra només les tasques que encara no s'han completat.
 * @returns {string} Llistat de tasques pendents o missatge si no n'hi ha.
 */
function mostrarTasquesPendents(){
    const resultat = tasques
        .filter((_, index) => !completades[index])
        .map((tasca, index) => `${index + 1}. ${tasca}`)
        .join(`\n`);
    
    if (!resultat) return `No hi ha tasques pendents`;

    return `==== Tasques Pendents ====\n${resultat}`;
}

/**
 * Demana un número de tasca i valida si correspon a una entrada existent.
 * @returns {number} Índex vàlid de la tasca o -1 si no és vàlid.
 */
function obtenirIndexValid(){
    let numero = Number(prompt('Número de tasca')?.trim() ?? '');
    if (isNaN(numero) || numero <= 0) return -1;

    let index = numero - 1;

    if (index < 0 || index >= tasques.length){
        return -1; 
    }

    return index;
}

/**
 * Marca una tasca com a completada o l'elimina segons l'acció indicada.
 * @param {number} index Índex de la tasca a modificar.
 * @param {string} accio Acció a realitzar: completar o esborrar.
 * @returns {string} Missatge amb el resultat de l'operació.
 */
function modificarTasca(index, accio){
    if (index === -1) return 'Tasca no vàlida';

    if (accio === 'completar'){
        if (completades[index]) return 'La tasca ja estaba completada!';
        completades[index] = true;
        return 'Tasca completada!!';
    }
  
    if (accio === 'esborrar'){
        tasques.splice(index, 1);
        completades.splice(index, 1);
        return 'Tasca eliminada!!';
    }
  
}

/**
 * Mostra les estadístiques generals del gestor de tasques.
 * @returns {string} Resum de totals, completades i pendents.
 */
function mostrarEstadistiques(){
    if (tasques.length === 0) return 'No hi ha estadístiques!';

    let total = tasques.length;

    let fetes = completades.filter(estat => estat).length;

    let pendents = total - fetes;

    let estadistica = `
        - Total: ${total}
        - Completades: ${fetes}
        - Pendents: ${pendents}
    `;
    return estadistica;
}

/**
 * Funció principal que controla el bucle del programa.
 */
function main(){
    let opcio;

    while(true){
        opcio = mostrarMenu();
        console.clear();
        switch (opcio) {
            case 1:
                console.log(afegirTasca());
                break;
            case 2:
                console.log(mostrarTasques());
                break;
            case 3:
                console.log(mostrarTasques());
                if (tasques.length > 0) console.log(modificarTasca(obtenirIndexValid(),'completar'));
                break;
            case 4:
                console.log(mostrarTasques());
                if (tasques.length > 0) console.log(modificarTasca(obtenirIndexValid(),'esborrar'));
                break;
            case 5:
                console.log(mostrarEstadistiques());
                break;
            case 6:
                console.log(mostrarTasquesPendents());
                break;
            case 7:
                console.log("Fins aviat");
                return false;
            default:
                console.log("Opció no vàlida");
        }
    }
}

main();