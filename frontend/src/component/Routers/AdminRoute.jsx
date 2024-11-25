import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { CreateRestaurantForm } from '../../AdminComponent/CreateRestaurantForm/CreateRestaurantForm'
import { Admin } from '../../AdminComponent/Admin/Admin'
import { useDispatch, useSelector } from 'react-redux'
import { getRestaurantByUserId } from '../State/Restaurant/Action'

export const AdminRoute = () => {
    
    const { restaurant } = useSelector((store) => store);

    return (
        <div>
            <Routes>
                <Route path='/*' element={
                    !restaurant.userRestaurant
                        ? <CreateRestaurantForm /> : <Admin />}>

                </Route>
            </Routes>
        </div>
    )
}
