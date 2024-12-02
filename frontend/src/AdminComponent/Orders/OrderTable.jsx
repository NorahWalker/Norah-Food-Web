import { Box, Card, CardHeader, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Table, AvatarGroup, Avatar, Chip, Menu, MenuItem, Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurantOrders, updateOrderStatus } from '../../component/State/Restaurant Order/Action';


const orderStatus = [
    { label: "Pending", value: "PENDING" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Out for delivery", value: "OUT_FOR_DELIVERY" },
    { label: "Delivered", value: "DELIVERED" },
]

export const OrderTable = () => {

    const dispatch = useDispatch();
    const jwt = localStorage.getItem("jwt");
    const { restaurant, restaurantOrder, ingredients, menu } = useSelector(store => store)
    const [menuState, setMenuState] = useState({});

    const handleClick = (event, orderId) => {
        setMenuState({
            ...menuState,
            [orderId]: event.currentTarget
        });
    };

    const handleClose = (orderId) => {
        setMenuState({
            ...menuState,
            [orderId]: null
        });
    };

    const handleUpdateOrder = (orderId, orderStatus) => {
        dispatch(updateOrderStatus({ orderId, orderStatus, jwt }))
        handleClose(orderId);
    }

    useEffect(() => {
        if (restaurant.userRestaurant?.id) {
            dispatch(fetchRestaurantOrders({
                restaurantId: restaurant.userRestaurant.id,
                jwt
            }));
        }
    }, [restaurant.userRestaurant?.id]);

    return (
        <Box>
            <Card className='mt-1'>
                <CardHeader title={"All Orders"}
                    sx={{ pt: 2, allignItems: "center" }} />

                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Id</TableCell>
                                <TableCell align="right">Image</TableCell>
                                <TableCell align="right">Customer</TableCell>
                                <TableCell align="right">Price</TableCell>
                                <TableCell align="right">Name</TableCell>
                                <TableCell align="right">Ingredients</TableCell>
                                <TableCell align="right">Status</TableCell>
                                <TableCell align="right">Update</TableCell>

                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {restaurantOrder.orders.map((item) => (
                                <TableRow
                                    key={item.name}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {item.id}
                                    </TableCell>
                                    <TableCell align="right">
                                        <AvatarGroup>
                                            {item.items.map((orderItem) => (
                                                <Avatar src={orderItem.food?.images[0]} />
                                            ))}
                                        </AvatarGroup>
                                    </TableCell>
                                    <TableCell align="right">{item.customer?.fullName}</TableCell>
                                    <TableCell align="right">${item.totalAmount}</TableCell>
                                    <TableCell align="right">
                                        {item.items.map((orderItem) => <p>{orderItem.food?.name}</p>)}
                                    </TableCell>
                                    <TableCell align="right">
                                        {item.items.map((orderItem) =>
                                            <div>
                                                {orderItem.ingredients.map((ingredient) => <Chip label={ingredient} />)}
                                            </div>
                                        )}
                                    </TableCell>
                                    <TableCell align="right">{item.orderStatus}</TableCell>
                                    <TableCell align="right">
                                        <Button
                                            onClick={(e) => handleClick(e, item.id)}
                                        >
                                            Dashboard
                                        </Button>
                                        <Menu
                                            anchorEl={menuState[item.id]}
                                            open={Boolean(menuState[item.id])}
                                            onClose={() => handleClose(item.id)}
                                        >
                                            {orderStatus.map((status) => (
                                                <MenuItem 
                                                    key={status.value}
                                                    onClick={() => handleUpdateOrder(item.id, status.value)}
                                                >
                                                    {status.label}
                                                </MenuItem>
                                            ))}
                                        </Menu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>


        </Box>
    )
}
