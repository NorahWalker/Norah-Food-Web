import { Grid } from '@mui/material'
import React from 'react'
import { IngredientsTable } from './IngredientsTable'
import { IngredientsCategoryTable } from './IngredientsCategoryTable'

export const Ingredients = () => {
  return (
    <div className='p-8'>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
          Ingredient Management
        </h1>
        <p className="text-gray-400 mt-2">Manage your restaurant ingredients</p>
      </div>
      
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <IngredientsCategoryTable />
        </Grid>
        <Grid item xs={12}>
          <IngredientsTable />
        </Grid>
      </Grid>
    </div>
  )
}
