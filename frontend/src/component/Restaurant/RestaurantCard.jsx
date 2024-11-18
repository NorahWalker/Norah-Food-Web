import { Card, IconButton, Chip } from '@mui/material'
import React from 'react'
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const RestaurantCard = () => {
    return (
        <Card className='w-[18rem]'>

            <div className={`${true ? 'cursor-pointer' : "cursor-not-allowed"} relative`}>

                <img
                    className='w-full h-[10rem] rounded-t-md object-cover'
                    src="https://scontent.fsgn2-9.fna.fbcdn.net/v/t39.30808-6/466360651_526485730355686_1903025422346053563_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=4B7HO-0i_qEQ7kNvgHwkGxG&_nc_zt=23&_nc_ht=scontent.fsgn2-9.fna&_nc_gid=AmBkpyoJ_4Yv7V5ZKRPmcJm&oh=00_AYCZHcUcobksDvTnsPKffrdYBqqJjKo8TtgGDSUaYjTU4g&oe=673FF620"
                    alt=""
                />

                <Chip
                    size="small"
                    className="absolute top-2 left-2"
                    color={true ? "success" : "error"}
                    label={true ? "open" : 'close'}
                />
            </div>
            <div className='p-4 textPart lg:flex w-full justify-between'>
                <div className='space-y-1'>
                    <p className='font-semibold text-lg'>TCG Card Shoppee</p>

                    <p className='text-gray-50 text-sm'>
                        Gacha vjp pro...
                    </p>
                </div>

                <div>
                    <IconButton>
                        {true ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    </IconButton>
                </div>
            </div>

        </Card>
    )
}

export default RestaurantCard