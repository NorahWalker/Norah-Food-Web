import React, { useEffect } from 'react';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { green } from '@mui/material/colors';
import { Button, Card } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { clearCartAction } from '../State/Cart/Action';
import { useDispatch } from 'react-redux';

export const PaymentSuccess = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(clearCartAction());
    }, []);

    return (
        <div className='min-h-screen px-5'>
            <div className='flex flex-col items-center justify-center h-[90vh]'>
                <Card className='box w-full lg:w-1/4 flex flex-col items-center rounded-md p-5'>
                    <TaskAltIcon sx={{ fontSize: "5rem", color: green[500] }} />
                    <h1 className='py-5 text-2xl font-semibold'>Order Success!</h1>
                    <p className='py-3 text-center text-gray-400'>
                        Thank you for your order! We truly appreciate your support and look forward to serving you again.
                    </p>

                    <p className='py-2 text-center text-gray-200 text-lg'>Enjoy your meal!</p>

                    <Button onClick={() => navigate("/")} variant='contained' className='py-5' sx={{ margin: "1rem 0rem" }}>Go to Home page</Button>
                </Card>
            </div>
        </div>
    )
}
