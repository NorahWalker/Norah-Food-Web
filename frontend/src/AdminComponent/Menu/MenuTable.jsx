import { Box, Card, CardHeader, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Table, IconButton, Avatar, Chip, Button } from '@mui/material'
import React, { useEffect } from 'react'
import CreateIcon from '@mui/icons-material/Create';
import { Delete } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { deleteFoodAction, getMenuItemsByRestaurantId, updateMenuItemsAvaibility } from '../../component/State/Menu/Action';



export const MenuTable = () => {

    const dispatch = useDispatch();
    const jwt = localStorage.getItem("jwt");
    const { restaurant, ingredients, menu } = useSelector(store => store)

    const navigate = useNavigate()

    useEffect(() => {
        dispatch(getMenuItemsByRestaurantId({
            restaurantId: restaurant.userRestaurant.id,
            jwt,
            vegetarian: false,
            nonVegetarian: false,
            seasonal: false,
            foodCategory: "",
        }))
    }, [])

    const handleDeleteFood = (foodId) => {
        dispatch(deleteFoodAction({ foodId, jwt }))
    }

    const handleUpdateAvailability = (foodId) => {
        dispatch(updateMenuItemsAvaibility({ foodId, jwt }));
    }

    return (
        <Box>
            <Card className='mt-1'>
                <CardHeader action={
                    <IconButton onClick={() => navigate("/admin/restaurants/add-menu")} aria-label="settings">
                        <CreateIcon />
                    </IconButton>
                } title={"Menu"}
                    sx={{ pt: 2, allignItems: "center" }} />

                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell align="left">Image</TableCell>
                                <TableCell align="right">Tittle</TableCell>
                                <TableCell align="right">Ingredients</TableCell>
                                <TableCell align="right">Price</TableCell>
                                <TableCell align="right">Avaiblability</TableCell>
                                <TableCell align="right">Delete</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {menu.menuItems?.map((item) => (
                                <TableRow
                                    key={item.id}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        <Avatar src={item.images[0]}></Avatar>
                                    </TableCell>
                                    <TableCell align="right">{item.name}</TableCell>
                                    <TableCell align="right">
                                        {item.ingredients.map((ingredient) => <Chip label={ingredient.name} />)}
                                    </TableCell>
                                    <TableCell align="right">$ {item.price}</TableCell>
                                    <TableCell align="right">
                                        <Button onClick={() => handleUpdateAvailability(item.id)}>
                                            {item.available ? "in_stock" : "out_of_stock"}
                                        </Button>
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton color='primary' onClick={() => handleDeleteFood(item.id)}>
                                            <Delete />
                                        </IconButton>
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
