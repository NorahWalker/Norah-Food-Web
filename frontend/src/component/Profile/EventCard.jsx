import { Card, CardActions, CardContent, CardMedia, IconButton, Typography } from '@mui/material'
import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';

export const EventCard = () => {
    return (
        <div>
            <Card sx={{ width: 345 }}>
                <CardMedia
                    sx={{ height: 345 }}
                    image='https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' />
                <CardContent>
                    <Typography variant='h5'>
                        Norah food
                    </Typography>

                    <Typography variant='body2'>
                        50% off on your first order
                    </Typography>

                    <div className='py-2 space-y-2'>
                        <p>{"Vietnam"}</p>
                        <p className='text-sm text-blue-500'>November 20, 2024 11:00 AM</p>
                        <p className='text-sm text-red-500'>November 23, 2024 11:00 PM</p>
                    </div>

                </CardContent>

                {false && <CardActions>
                    <IconButton>
                        <DeleteIcon />
                    </IconButton>
                </CardActions>}
            </Card>
        </div>
    )
}
