import { Box, Card, CardHeader, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Table, IconButton, Modal } from '@mui/material'
import React, { useEffect } from 'react'
import CreateIcon from '@mui/icons-material/Create';
import { Delete } from '@mui/icons-material';
import { CreateIngredientsCategoryForm } from './CreateIngredientsCategoryForm';
import { useDispatch, useSelector } from 'react-redux';
import { getIngredientCategory, deleteIngredientCategory } from '../../component/State/Ingredients/Action';


const orders = [1, 1, 1, 1, 1, 1]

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

export const IngredientsCategoryTable = () => {

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const dispatch = useDispatch();
    const jwt = localStorage.getItem("jwt");
    const { restaurant, ingredients } = useSelector(store => store)

    useEffect(() => {
        dispatch(getIngredientCategory({id: restaurant.userRestaurant.id, jwt}))
    }, [])

    const handleDeleteCategory = (id) => {
        dispatch(deleteIngredientCategory({ id, jwt }));
    }

    return (
        <Box>
            <Card className='mt-1'>
                <CardHeader action={
                    <IconButton onClick={handleOpen} aria-label="settings">
                        <CreateIcon />
                    </IconButton>
                } title={"Ingredients Category"}
                    sx={{ pt: 2, allignItems: "center" }} />

                <TableContainer component={Paper}>
                    <Table aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell align="left">Id</TableCell>
                                <TableCell align="right">Name</TableCell>
                                <TableCell align="right">Delete</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {ingredients.category.map((item) => (
                                <TableRow
                                    key={item.name}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {item.id}
                                    </TableCell>
                                    <TableCell align="right">{item.name}</TableCell>
                                    <TableCell align="right">
                                        <IconButton color='error' onClick={() => handleDeleteCategory(item.id)}>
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
                    <CreateIngredientsCategoryForm />
                </Box>

            </Modal>

        </Box>
    )
}
