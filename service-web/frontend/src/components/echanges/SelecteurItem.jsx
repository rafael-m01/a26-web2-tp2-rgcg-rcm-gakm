import ItemCard from "./ItemCard.jsx";
import {getItemsDe} from "../../utils/echanges/donneesEchanges.js";
import {COULEUR} from "../../utils/echanges/constantes.js";

/**
 * Liste cliquable des articles d'un utilisateur; les articles
 * sélectionnés sont encadrés.
 * @param {object} props
 * @param {string[]} props.itemsSelectionnes identifiants des articles sélectionnés
 * @param {function(string): void} props.onToggle appelée avec l'id de l'article cliqué
 * @param {string|null} props.proprietaireId propriétaire des articles affichés
 * @returns {React.JSX.Element}
 */
export default function SelecteurItem({itemsSelectionnes, onToggle, proprietaireId}) {

    return (
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
            {getItemsDe(proprietaireId).map((item) => (
                <div
                    key={item.id}
                    onClick={() => onToggle(item.id)}
                    style={{
                        border: itemsSelectionnes.includes(item.id) ? `2px solid ${COULEUR.VIOLET}` : '1px solid #ddd',
                        borderRadius: 8,
                        padding: 8,
                        cursor: 'pointer',
                        width: 100,
                    }}
                >
                    <ItemCard titre={item.nom} src={item.src} point={item.point}/>
                </div>
            ))}
        </div>
    );
}