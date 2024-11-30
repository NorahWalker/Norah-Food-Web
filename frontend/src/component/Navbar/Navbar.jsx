import { IconButton, Avatar, Badge, Box } from '@mui/material'
import React, { useEffect } from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { pink } from '@mui/material/colors';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import './Navbar.css'
import { Person } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { findCart } from '../../component/State/Cart/Action';

export const Navbar = () => {
    const { auth, cart } = useSelector(store => store);
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        if (auth.jwt) {
            dispatch(findCart(auth.jwt));
        }
    }, [auth.jwt, cart.cartItems.length]);

    const handleAvatarClick = () => {
        if (auth.user?.role === "ROLE_CUSTOMER") {
            navigate("/my-profile")
        } else {
            navigate("/admin/restaurants")
        }
    }

    return (
        <Box className='px-5 sticky top-0 z-50 py-[.8rem] bg-[#e91e63] lg:px-20 flex justify-between'>

            <div className='lg:mr-10 cursor-pointer flex items-center space-x-4'>
                <li onClick={() => navigate("/")} className='logo font-semibold text-gray-300 text-2xl'>
                    Norah Food
                </li>

            </div>


            <div className='flex items-center space-x-2 lg:space-x-10'>

                <div className=''>
                    <IconButton>
                        <SearchIcon sx={{ fontSize: "1.5rem" }} />
                    </IconButton>

                </div>
                <div className=''>

                    {auth.user ? <Avatar onClick={handleAvatarClick} sx={{ bgcolor: "white", color: pink.A400 }}>{auth.user?.fullName[0].toUpperCase()}</Avatar> :
                        <IconButton onClick={() => navigate("/account/login")}>
                            <Person />
                        </IconButton>}

                </div>

                <div className=''>
                    <IconButton onClick={() => navigate("/cart")}>
                        <Badge 
                            color="warning"
                            badgeContent={cart.cart?.items.length}
                            sx={{
                                "& .MuiBadge-badge": {
                                    backgroundColor: "#ff9800",
                                    color: "black"
                                }
                            }}
                        >
                            <ShoppingCartIcon sx={{ fontSize: "1.5rem" }} />
                        </Badge>

                    </IconButton>

                </div>


            </div>

        </Box>
    )
}