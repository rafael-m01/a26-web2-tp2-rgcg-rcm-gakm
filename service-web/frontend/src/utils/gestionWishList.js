import {getUserConnected, setUserConnected} from "./connection.js";
import {v4 as uuidv4} from "uuid";


const CLE = "users"

export function removeWishFromUser(id){
    let users = JSON.parse(localStorage.getItem(CLE))

    let userToUpdate = users.find(user => user.id === getUserConnected().id)

    if(userToUpdate){

        userToUpdate.wishList = userToUpdate.wishList.filter(item => item.id !== id);

    }

    setUserConnected(userToUpdate)

    localStorage.setItem(CLE, JSON.stringify(users));
}

export function addWishToUser(userConnected, wish){
    let users = JSON.parse(localStorage.getItem(CLE))

    const userToUpdate = users.find(user => user.id === userConnected.id)

    if(userToUpdate){
        const nouveauWish = {id: uuidv4(),...wish}
        userToUpdate.wishList = [nouveauWish, ...userToUpdate?.wishList ?? [],]
    }

    setUserConnected(userToUpdate)

    localStorage.setItem(CLE, JSON.stringify(users))

}

export function getAllWishes(userConnected){
    let users = JSON.parse(localStorage.getItem(CLE))

    const currentUser = users.find(user => user.id === userConnected.id)

    if(currentUser){

        return users
            .filter(user => user.id !== userConnected.id)
            .flatMap(user => user.wishList || []);

    }
}

export function getSearchedWishes(keyword,userConnected){

    return getAllWishes(userConnected).filter(wish => {

        if (!wish || !wish.titre) return false;

        return wish.titre.toLowerCase().includes(keyword.toLocaleLowerCase())

    })

}