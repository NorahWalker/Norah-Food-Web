import React from 'react'
import RestaurantCard from '../Restaurant/RestaurantCard'
import { useSelector } from 'react-redux'

export const Favourites = () => {
    const {auth} = useSelector(store=>store)
    return (
        <div>
            <h1 className='py-5 texta-xl font-semibold text-center'>My Favorites</h1>

            <div className='flex flex-wrap gap-5 justify-center'>
                {auth.favorite.map((item) => <RestaurantCard item={item} />)}
            </div>
        </div>
    )
}
