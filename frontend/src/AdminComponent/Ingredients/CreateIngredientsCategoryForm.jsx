import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { createIngredientCategory } from '../../component/State/Ingredients/Action'
import { useDispatch } from 'react-redux';

export const CreateIngredientsCategoryForm = () => {
    const dispatch = useDispatch();
    const jwt = localStorage.getItem("jwt");
    const [formData, setFormData] = useState({ name: ""})
    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            name: formData.categoryName,
            restaurantId: {
                id: 1,
            }
        }
        console.log(formData)
        dispatch(createIngredientCategory({jwt, data:formData}))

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
                        id="name"
                        name="name"
                        label="Category Name"
                        variant="outlined"
                        onChange={handleInputChange}
                        value={formData.name}
                    />

                    <Button variant='contained' type='submit'>Create Category</Button>

                </form>
            </div>
        </div>
    )
}
