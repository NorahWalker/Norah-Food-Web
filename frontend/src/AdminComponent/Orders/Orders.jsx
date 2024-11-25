import { Card, FormControl, FormControlLabel, Radio, RadioGroup, Typography } from '@mui/material'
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
    const [filterValue, setFilterValue] = useState("all")

    const handleFilter = (e, value) => {
        setFilterValue(value)
    }

    return (
        <div className='px-2'>
        <OrderTable />
    </div>
    )
}
