import {createContext} from "react";

/**
 * Context utilisé pour l'affichage de la bonne page Article (AddArticle, Modification ou Articles)
 * @type {React.Context<null>}
 */
export const InventoryPageContext = createContext(null);
