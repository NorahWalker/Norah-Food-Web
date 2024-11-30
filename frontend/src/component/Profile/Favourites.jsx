import React, { useEffect } from 'react'
import RestaurantCard from '../Restaurant/RestaurantCard'
import { useDispatch, useSelector } from 'react-redux'
import { getUser } from '../State/Authentication/Action';
import { getRestaurantById } from '../State/Restaurant/Action';

export const Favourites = () => {
    const dispatch = useDispatch();
    const {auth} = useSelector(store=>store);
    const jwt = localStorage.getItem("jwt");
    
    useEffect(() => {
        if(jwt) {
            dispatch(getUser(jwt));
            auth.favorite.forEach(restaurant => {
                dispatch(getRestaurantById({restaurantId: restaurant.id, jwt}));
            });
        }
    }, []);
    return (
        <div>
            <h1 className='py-5 texta-xl font-semibold text-center'>My Favorites</h1>

            <div className='flex flex-wrap gap-5 justify-center'>
                {auth.favorite.map((item) => <RestaurantCard item={item} />)}
            </div>
        </div>
    )
}
