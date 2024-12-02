import React, { useEffect, useState } from 'react'
import RestaurantCard from '../Restaurant/RestaurantCard'
import { useDispatch, useSelector } from 'react-redux'
import { getUser } from '../State/Authentication/Action';

export const Favourites = () => {
    const dispatch = useDispatch();
    const { auth } = useSelector(store => store);
    const jwt = localStorage.getItem("jwt");
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        const loadFavorites = async () => {
            try {
                setIsLoading(true);
                await dispatch(getUser(jwt));
            } catch (error) {
                console.error("Error loading favorites:", error);
            } finally {
                setIsLoading(false);
            }
        };
        
        if (jwt) {
            loadFavorites();
        }
    }, [dispatch, jwt]);

    if (isLoading) {
        return <div className="text-center py-10">Loading favorites...</div>;
    }

    if (!auth.favorite || auth.favorite.length === 0) {
        return (
            <div className="text-center py-10">
                <h1 className="text-xl font-semibold">My Favorites</h1>
                <p className="text-gray-500 mt-4">No favorite restaurants yet</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className='py-5 text-xl font-semibold text-center'>My Favorites</h1>
            <div className='flex flex-wrap gap-5 justify-center'>
                {auth.favorite.map((item) => (
                    <RestaurantCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};
