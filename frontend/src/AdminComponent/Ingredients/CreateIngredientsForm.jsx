import { Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { createIngredientCategory } from '../../component/State/Ingredients/Action';


export const CreateIngredientsForm = () => {
    const [formData, setFormData] = useState({ name: "", ingredientsCategoryId: "" })
    const handleSubmit = (e) => {
        e.preventDefault(); 
        const data = {
            name: formData.ingredientName,
            ingredientsCategoryId: {
                id: 1,
            }
        }
        console.log(data)
        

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
                <h1 className='text-gray-400 text-center text-xl pb-10'>Create Ingredient</h1>
                <form className='space-y-5' onSubmit={handleSubmit}>
                    <TextField fullWidth
                        id="ingredientName"
                        name="ingredientName"
                        label="Ingredient Name"
                        variant="outlined"
                        onChange={handleInputChange}
                        value={formData.ingredientName}
                    />

                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Category Select</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="ingredientsCategoryId"
                            value={formData.ingredientsCategoryId}
                            label="ingredientsCategoryId"
                            onChange={handleInputChange}
                            name="ingredientsCategoryId"
                        >
                            <MenuItem value={10}>Yes</MenuItem>
                            <MenuItem value={20}>No</MenuItem>
                        </Select>
                    </FormControl>

                    <Button variant='contained' type='submit'>Create Category</Button>

                </form>
            </div>
        </div>
    )
}
