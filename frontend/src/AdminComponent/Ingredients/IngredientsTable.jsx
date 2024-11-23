import { Box, Card, CardHeader, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Table, IconButton } from '@mui/material'
import React from 'react'
import CreateIcon from '@mui/icons-material/Create';
import { Delete } from '@mui/icons-material';


const orders = [1, 1, 1, 1, 1, 1]

export const IngredientsTable = () => {
    return (
        <Box>
            <Card className='mt-1'>
                <CardHeader action={
                    <IconButton aria-label="settings">
                        <CreateIcon />
                    </IconButton>
                } title={"Ingredients"}
                    sx={{ pt: 2, allignItems: "center" }} />

                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell align="left">Id</TableCell>
                                <TableCell align="right">Name</TableCell>
                                <TableCell align="right">Category</TableCell>
                                <TableCell align="right">Avaiblability</TableCell>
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
                             
                                    <TableCell align="right">{"$99"}</TableCell>
                                    <TableCell align="right">{"borgor"}</TableCell>
                                  
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

        </Box>
    )
}
