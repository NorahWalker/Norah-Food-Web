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
    const [filterValue, setFilterValue] = useState("ALL")

    return (
        <div className="p-8 bg-black min-h-screen">
            <div className="mb-8">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
                    Order Management
                </h1>
                <p className="text-gray-400">Track and manage all your restaurant orders</p>
            </div>

            {/* <div className="flex flex-wrap gap-4 mb-8">
                {orderStatus.map((status) => (
                    <Chip
                        key={status.value}
                        label={status.label}
                        onClick={() => setFilterValue(status.value)}
                        className={`px-6 py-4 ${
                            filterValue === status.value 
                                ? "bg-pink-500 text-white" 
                                : "bg-gray-800 text-gray-300"
                        }`}
                    />
                ))}
            </div> */}

            <Card className="bg-gray-800 border border-gray-700 shadow-xl">
                <OrderTable filterValue={filterValue} />
            </Card>
        </div>
    )
}
