import React, { useEffect } from 'react'
import { MenuTable } from './MenuTable'
import { Card } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { getMenuItemsByRestaurantId } from '../../component/State/Menu/Action'

export const Menu = () => {
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");
  const { restaurant } = useSelector(store => store);

  useEffect(() => {
    if (restaurant?.userRestaurant?.id) {
      dispatch(getMenuItemsByRestaurantId({
        restaurantId: restaurant.userRestaurant.id,
        jwt,
        vegetarian: false,
        nonVegetarian: false,
        seasonal: false,
        foodCategory: "",
      }));
    }
  }, [restaurant.userRestaurant]);

  return (
    <div className='p-8'>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
          Menu Items
        </h1>
        <p className="text-gray-400 mt-2">Manage your restaurant menu</p>
      </div>
      <MenuTable />
    </div>
  )
}
