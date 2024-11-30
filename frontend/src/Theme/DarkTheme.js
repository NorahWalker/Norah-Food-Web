const { createTheme } = require("@mui/material");

export const darkTheme = createTheme({
    palette:{
        mode:"dark",
        primary:{
            main:"#e91e63"
        },
        background:{
            default:"#000000",
            paper:"#121212"
        }
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                    fontWeight: 600
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    backgroundImage: 'linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%)'
                }
            }
        }
    }
})