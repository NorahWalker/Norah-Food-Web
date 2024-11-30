import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createCategoryAction, getRestaurantsCategory } from '../../component/State/Restaurant/Action';

export const CreateFoodCategoryForm = () => {
    const { restaurant } = useSelector((store) => store);
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({ categoryName: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            name: formData.categoryName,
            restaurantId: {
                id: restaurant.userRestaurant.id
            }
        }
        
        const jwt = localStorage.getItem("jwt");
        dispatch(createCategoryAction({reqData:data, jwt}))
            .then(() => {
                dispatch(getRestaurantsCategory({ 
                    jwt, 
                    restaurantId: restaurant.userRestaurant.id 
                }));
                setFormData({ categoryName: "" });
            });
    }
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData, [name]: value
        })
    }
    return (
        <div className=''>
            <div className='p-5'>
                <h1 className='text-gray-400 text-center text-xl pb-10'>Create category</h1>
                <form className='space-y-5' onSubmit={handleSubmit}>
                    <TextField fullWidth
                        id="categoryName"
                        name="categoryName"
                        label="Category Name"
                        variant="outlined"
                        onChange={handleInputChange}
                        value={formData.categoryName}
                    />

                    <Button variant='contained' type='submit'>Create Category</Button>

                </form>
            </div>
        </div>
    )
}
