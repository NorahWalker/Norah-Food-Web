import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconButton, TextField, Dialog, DialogContent } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export const SearchBar = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?keyword=${searchTerm}`);
      handleClose();
      setSearchTerm('');
    }
  };

  return (
    <>
      <IconButton onClick={handleOpen}>
        <SearchIcon sx={{ fontSize: "1.5rem", color: "white" }} />
      </IconButton>

      <Dialog 
        open={open} 
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          style: {
            backgroundColor: 'rgba(33, 33, 33, 0.95)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          },
        }}
      >
        <DialogContent>
          <form onSubmit={handleSearch}>
            <TextField
              autoFocus
              fullWidth
              variant="standard"
              placeholder="Search restaurants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                style: {
                  color: 'black',
                  fontSize: '1.2rem',
                  backgroundColor: 'white',
                  borderRadius: '5px',
                  padding: '5px 15px'
                }
              }}
            />
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
