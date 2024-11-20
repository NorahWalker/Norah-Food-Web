import React from 'react'
import RestaurantCard from '../Restaurant/RestaurantCard'

export const Favourites = () => {
    return (
        <div>
            <h1 className='py-5 texta-xl font-semibold text-center'>My Favorites</h1>

            <div className='flex flex-wrap gap-5 justify-center'>
                {[1, 1, 1].map((item) => <RestaurantCard />)}
            </div>
        </div>
    )
}
