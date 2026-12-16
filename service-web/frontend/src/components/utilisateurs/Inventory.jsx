import {useRef, useState} from "react";
import Articles from "./Articles.jsx";
import AddArticle from "./AddArticle.jsx";
import Modification from "./Modification.jsx";
import {InventoryPageContext} from "../../contexts/InventoryPageContext.jsx";

/**
 * Fonction responsable de la gestion d'affichage des section Articles du menu usager
 * @returns {JSX.Element}
 * @constructor
 */
function Inventory(){

    const [currentPage, setCurrentPage] = useState('Articles');
    const article = useRef(null)

    const renderActivePage = () =>
    {
        switch(currentPage) {
            case 'Articles':
                return <Articles />

            case 'Modification':
                return <Modification article={article}/>

            case 'AddArticle':
                return <AddArticle />


            default:
                return <Articles />
        }

    }

    return(
        <>
            <InventoryPageContext value={{setCurrentPage, article}}>
                {renderActivePage()}
            </InventoryPageContext>
        </>

    );

}export default Inventory