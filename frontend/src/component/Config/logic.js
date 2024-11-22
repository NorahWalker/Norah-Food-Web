export const isPresentInFavorite = (favorite, restaurant) => {
    for(let item of favorite){
        if(restaurant.id===item.id){
            return true
        }
    }
    return false;
}