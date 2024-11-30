import { Grid, Card, CardHeader, TableContainer, Paper, IconButton } from '@mui/material'
import React, { useState, useEffect } from 'react'
import { MenuTable } from '../Menu/MenuTable'
import { OrderTable } from '../Orders/OrderTable'
import { ShoppingBagIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'
import { Bars3Icon as MenuIcon } from '@heroicons/react/24/outline'
import { MoreVert as MoreVertIcon } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { getRestaurantStats } from '../../component/State/Restaurant/Action'

export const RestaurantDashboard = () => {
  const dispatch = useDispatch()
  const { restaurant, restaurantOrder, menu } = useSelector(store => store)
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    activeMenuItems: 0
  });

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (restaurant?.userRestaurant?.id) {
      dispatch(getRestaurantStats(jwt));
    }
  }, [dispatch, restaurant?.userRestaurant?.id]);


  useEffect(() => {
    if (restaurant?.stats) {
      setStats({
        totalOrders: restaurant.stats.totalOrders || 0,
        revenue: restaurant.stats.revenue || 0,
        activeMenuItems: restaurant.stats.activeMenuItems || 0
      });
    }
  }, [restaurant?.stats]);

  return (
    <div className="p-8 bg-black min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-400">Welcome back to your restaurant command center</p>
      </div>

      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard 
          title="Total Orders"
          value={stats.totalOrders}
          icon={<ShoppingBagIcon className="h-8 w-8 text-pink-500"/>}
        />
        <StatsCard
          title="Revenue"
          value={`$${stats.revenue}`}
          icon={<CurrencyDollarIcon className="h-8 w-8 text-green-500"/>}
        />
        <StatsCard
          title="Active Menu Items"
          value={stats.activeMenuItems}
          icon={<MenuIcon className="h-8 w-8 text-purple-500"/>}
        />
      </div> */}

      <Grid container spacing={4}>
        <Grid item xs={12} lg={7}>
          <Card className="bg-gray-800 border border-gray-700 shadow-xl">
            <CardHeader
              title={<span className="text-xl font-bold text-gray-100">Recent Orders</span>}
              action={
                <IconButton>
                  <MoreVertIcon className="text-gray-400" />
                </IconButton>
              }
            />
            <OrderTable />
          </Card>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Card className="bg-gray-800 border border-gray-700 shadow-xl">
            <CardHeader
              title={<span className="text-xl font-bold text-gray-100">Popular Items</span>}
              action={
                <IconButton>
                  <MoreVertIcon className="text-gray-400" />
                </IconButton>
              }
            />
            <MenuTable />
          </Card>
        </Grid>
      </Grid>
    </div>
  )
}

const StatsCard = ({title, value, icon}) => {
  return (
    <Card className="bg-gray-900 border border-gray-800 p-6 hover:shadow-xl transition-all">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white">{value}</h3>
        </div>
        <div className="p-3 bg-gray-800 rounded-lg">{icon}</div>
      </div>
    </Card>
  )
}
