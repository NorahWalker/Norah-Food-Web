import { Dashboard, ShoppingBag } from '@mui/icons-material'
import React from 'react'
import ShopTwoIcon from '@mui/icons-material/ShopTwo';
import CategoryIcon from '@mui/icons-material/Category';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import { Divider, Drawer, useMediaQuery } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../component/State/Authentication/Action';


const menu = [
    { title: "Dashboard", heading: "Dashboard Overview", icon: <Dashboard className="text-green-600" />, path: "/" },
    { title: "Orders", heading: "Order Management", icon: <ShoppingBag className="text-green-600" />, path: "/orders" },
    { title: "Menu", heading: "Menu Items", icon: <ShopTwoIcon className="text-green-600" />, path: "/menu" },
    { title: "FoodCategory", heading: "Food Category", icon: <CategoryIcon className="text-green-600" />, path: "/category" },
    { title: "Ingredients", heading: "Ingredient Management", icon: <FastfoodIcon className="text-green-600" />, path: "/ingredients" },
    { title: "Details", heading: "Restaurant Details", icon: <AdminPanelSettingsIcon className="text-green-600" />, path: "/details" },
    { title: "Logout", icon: <LogoutIcon className="text-green-600" />, path: "/logout" }
]

export const AdminSideBar = ({ handleClose }) => {
    const isSmallScreen = useMediaQuery('(max-width: 1080px)');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleNavigate = (item) => {
        navigate(`/admin/restaurants${item.path}`);
        if (item.title === "Logout") {
            navigate('/');
            dispatch(logout());
            handleClose();
        }
    }
    return (
        <Drawer
            variant={isSmallScreen ? "temporary" : "permanent"}
            sx={{
                '& .MuiDrawer-paper': {
                    background: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
                    color: '#fff',
                    width: isSmallScreen ? '70vw' : '250px',
                    borderRight: '1px solid rgba(255,255,255,0.1)'
                }
            }}
        >
            <div className="p-4 flex items-center gap-3 border-b border-gray-700">
                <div className="w-10 h-10 relative">
                    <svg viewBox="0 0 24 24" className="w-full h-full fill-current text-green-600">
                        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
                    </svg>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-800"></div>
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                        Norah Food
                    </span>
                    <span className="text-sm text-green-400">Restaurant Admin</span>
                </div>
            </div>

            <div className="flex flex-col gap-2 mt-5">
                {menu.map((item, i) => (
                    <div 
                        key={item.title}
                        onClick={() => handleNavigate(item)} 
                        className='px-6 py-3 flex items-center gap-4 cursor-pointer hover:bg-green-900/30 transition-colors'
                    >
                        {item.icon}
                        <span className="text-gray-200 hover:text-green-400">{item.title}</span>
                    </div>
                ))}
            </div>
        </Drawer>
    )
}
