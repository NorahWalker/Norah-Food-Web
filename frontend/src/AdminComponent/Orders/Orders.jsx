import { Card, FormControl, FormControlLabel, Radio, RadioGroup, Typography, Chip } from '@mui/material'
import React, { useState } from 'react'
import { OrderTable } from './OrderTable'

const orderStatus = [
    { label: "All", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Out for delivery", value: "OUT_FOR_DELIVERY" },
    { label: "Delivered", value: "DELIVERED" },
    { label: "Completed", value: "COMPLETED" },

    
]

export const Orders = () => {
    return (
        <div className='p-8'>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                    Order Management
                </h1>
                <p className="text-gray-400 mt-2">Manage your restaurant orders</p>
            </div>
            <OrderTable />
        </div>
    )
}
