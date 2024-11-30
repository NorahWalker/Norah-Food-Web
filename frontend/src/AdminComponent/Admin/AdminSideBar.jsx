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
    { title: "Dashboard", icon: <Dashboard />, path: "/" },
    { title: "Orders", icon: <ShoppingBag />, path: "/orders" },
    { title: "Menu", icon: <ShopTwoIcon />, path: "/menu" },
    { title: "FoodCategory", icon: <CategoryIcon />, path: "/category" },
    { title: "Ingredients", icon: <FastfoodIcon />, path: "/ingredients" },
    { title: "Details", icon: <AdminPanelSettingsIcon />, path: "/details" },
    { title: "Logout", icon: <LogoutIcon />, path: "/logout" },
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
                    <svg viewBox="0 0 24 24" className="w-full h-full fill-current text-pink-500">
                        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
                    </svg>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-800"></div>
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                        Norah Food
                    </span>
                    <span className="text-sm text-gray-400">Restaurant Admin</span>
                </div>
            </div>
            
            <div className='py-8 flex flex-col gap-2'>
                {menu.map((item, i) => (
                    <div 
                        key={item.title}
                        onClick={() => handleNavigate(item)} 
                        className='px-6 py-3 flex items-center gap-4 cursor-pointer hover:bg-gray-800 transition-colors'
                    >
                        <span className="text-pink-500">{item.icon}</span>
                        <span className="text-gray-200">{item.title}</span>
                    </div>
                ))}
            </div>
        </Drawer>
    )
}
