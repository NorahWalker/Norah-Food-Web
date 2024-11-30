import React from 'react'
import { FoodCategoryTable } from './FoodCategoryTable'

export const FoodCategory = () => {
  return (
    <div className='p-10'>
        <div className="mb-8">
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                Food Category
            </h1>
            <p className="text-gray-400 mt-2">Manage your restaurant's food categories</p>
        </div>
        <FoodCategoryTable/>
    </div>
  )
}
