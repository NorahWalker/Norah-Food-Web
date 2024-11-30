import { Box, Card, CardHeader, TableBody, TableCell, TableContainer, 
         TableHead, TableRow, Paper, Table, IconButton, Modal } from '@mui/material'
import React, { useEffect, useState } from 'react'
import CreateIcon from '@mui/icons-material/Create';
import { Delete } from '@mui/icons-material';
import { CreateFoodCategoryForm } from './CreateFoodCategoryForm';
import { useDispatch, useSelector } from 'react-redux';
import { getRestaurantsCategory } from '../../component/State/Restaurant/Action';
import { deleteCategory } from '../../component/State/Category/Action';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

export const FoodCategoryTable = () => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    
    const dispatch = useDispatch();
    const jwt = localStorage.getItem("jwt");
    const { restaurant } = useSelector(store => store);

    useEffect(() => {
        if (restaurant?.userRestaurant?.id) {
            dispatch(getRestaurantsCategory({ 
                jwt, 
                restaurantId: restaurant.userRestaurant.id 
            }));
        }
    }, [restaurant.userRestaurant]);

    const handleDeleteCategory = (id) => {
        dispatch(deleteCategory({ id, jwt }))
            .then(() => {
                dispatch(getRestaurantsCategory({ 
                    jwt, 
                    restaurantId: restaurant.userRestaurant.id 
                }));
            });
    };

    return (
        <Box>
            <Card className='mt-1'>
                <CardHeader 
                    title="Food Category"
                    action={
                        <IconButton onClick={handleOpen} aria-label="settings">
                            <CreateIcon />
                        </IconButton>
                    }
                />
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Id</TableCell>
                                <TableCell align="right">Name</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {restaurant?.categories?.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.id}</TableCell>
                                    <TableCell align="right">{item.name}</TableCell>
                                    <TableCell align="right">
                                        <IconButton 
                                            color="error"
                                            onClick={() => handleDeleteCategory(item.id)}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <CreateFoodCategoryForm />
                </Box>
            </Modal>
        </Box>
    );
};
