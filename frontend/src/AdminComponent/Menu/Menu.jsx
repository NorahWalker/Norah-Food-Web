import React from 'react'
import { MenuTable } from './MenuTable'
import { Card, Typography, FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material'

export const Menu = () => {
  return (
    <div className="p-8 bg-black min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
          Menu Items
        </h1>
        <p className="text-gray-400">Manage your restaurant's menu offerings</p>
      </div>

      <Card className="bg-gray-800 border border-gray-700 shadow-xl">
        <MenuTable />
      </Card>
    </div>
  )
}
