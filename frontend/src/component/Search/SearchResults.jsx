import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { searchRestaurants } from '../State/Restaurant/Action';
import RestaurantCard from '../Restaurant/RestaurantCard';
import { Box, Typography } from '@mui/material';

export const SearchResults = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { restaurants } = useSelector(store => store.restaurant);
  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get('keyword');

  useEffect(() => {
    if (keyword) {
      dispatch(searchRestaurants({
        keyword,
        jwt: localStorage.getItem("jwt")
      }));
    }
  }, [keyword, dispatch]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, color: 'gray.400' }}>
        Search results for: {keyword}
      </Typography>
      
      <div className='flex flex-wrap items-center justify-around gap-5'>
        {restaurants.map((item) => (
          <RestaurantCard key={item.id} item={item} />
        ))}
      </div>
    </Box>
  );
};
