import { Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createIngredient } from '../../component/State/Ingredients/Action';



export const CreateIngredientsForm = () => {
    const { restaurant, ingredients } = useSelector((store) => store);
    const jwt = localStorage.getItem("jwt");
    const [formData, setFormData] = useState({
        name: "",
        categoryId: ""
    })
    const dispatch = useDispatch();
    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            ...formData,
            restaurantId: restaurant.userRestaurant.id
        }
        dispatch(createIngredient({data, jwt}))
        console.log(data)
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }
    return (
        <div className=''>
            <div className='p-5'>
                <h1 className='text-gray-400 text-center text-xl pb-10'>Create Ingredient</h1>
                <form className='space-y-5' onSubmit={handleSubmit}>
                    <TextField fullWidth
                        id="name"
                        name="name"
                        label="Ingredient Name"
                        variant="outlined"
                        onChange={handleInputChange}
                        value={formData.name}
                    />

                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Category Select</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="categoryId"
                            value={formData.ingredientsCategoryId}
                            label="Category Select"
                            onChange={handleInputChange}
                            name="categoryId"
                        >
                            {ingredients.category.map((item) => <MenuItem value={item.id}>{item.name}</MenuItem>)
                            }

                        </Select>
                    </FormControl>

                    <Button variant='contained' type='submit'>Create Ingredient</Button>

                </form>
            </div>
        </div>
    )
}
