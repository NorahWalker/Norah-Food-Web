import { Grid, Card, CardHeader } from '@mui/material'
import React from 'react'
import { IngredientsTable } from './IngredientsTable'
import { IngredientsCategoryTable } from './IngredientsCategoryTable'

export const Ingredients = () => {
  return (
    <div className="p-8 bg-black min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
          Ingredient Management
        </h1>
        <p className="text-gray-400">Track and manage your ingredient inventory</p>
      </div>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={8}>
          <Card className="bg-gray-800 border border-gray-700 shadow-xl">
            <CardHeader
              title={<span className="text-xl font-bold text-white">Ingredients List</span>}
            />
            <IngredientsTable />
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card className="bg-gray-800 border border-gray-700 shadow-xl">
            <CardHeader
              title={<span className="text-xl font-bold text-white">Categories</span>}
            />
            <IngredientsCategoryTable />
          </Card>
        </Grid>
      </Grid>
    </div>
  )
}
