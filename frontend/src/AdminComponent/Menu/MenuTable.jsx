import { Box, Card, CardHeader, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Table, IconButton } from '@mui/material'
import React from 'react'
import CreateIcon from '@mui/icons-material/Create';
import { Delete } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';


const orders = [1, 1, 1, 1, 1, 1]

export const MenuTable = () => {

    const navigate = useNavigate()
    return (
        <Box>
            <Card className='mt-1'>
                <CardHeader action={
                    <IconButton onClick={()=>navigate("/admin/restaurants/add-menu")} aria-label="settings">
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
                            {orders.map((row) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {1}
                                    </TableCell>
                                    <TableCell align="right">{"image"}</TableCell>
                                    <TableCell align="right">
                                        {"aduvjpbeobeo@gmail.com"}
                                        </TableCell>
                                    <TableCell align="right">{"$99"}</TableCell>
                                    <TableCell align="right">{"borgor"}</TableCell>
                                    <TableCell align="right">
                                        <IconButton>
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
