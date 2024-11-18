import { Accordion, AccordionSummary, AccordionDetails, FormGroup, FormControlLabel, Checkbox, Button } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import React from 'react'
import { Category } from '@mui/icons-material';


const ingredients = [
    {
        category: "Nuts & seeds",
        ingredient: ["Cashews"]
    },
    {
        category: "Protein",
        ingredient: ["Ground beef", "Bacon strips"]
    },
]


const MenuCard = () => {
    const handleCheckBoxChange = (value) => {
        console.log("value")
    }

    return (
        <Accordion>
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                id="panel1-header"
            >
                <div className='lg:flex items-center justify-between'>
                    <div className='lg:flex items-center lg:gap-5'>
                        <img className='w-[7rem] h-[7rem] object-cover'
                            src="https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg" alt="" />

                        <div className='space-y-1 lg:space-y-5 lg:max-w-2xl'>
                            <p className='font-semibold text-xl'>Borgor</p>
                            <p>$499</p>
                            <p className='text-gray-400'>This is a description</p>
                        </div>
                    </div>
                </div>
            </AccordionSummary>
            <AccordionDetails>
                <form>
                    <div className='flex gap-5 flex-wrap'>
                        {
                            ingredients.map((item) =>
                                <div>
                                    <p>{item.category}</p>
                                    <FormGroup>
                                        {item.ingredient.map((item) => <FormControlLabel
                                            control={<Checkbox onChange={() => handleCheckBoxChange(item)} />} label={item} />)}

                                    </FormGroup>
                                </div>
                            )
                        }
                    </div>
                    <div className='pt-5'>
                        <Button variant='contained' disable={false} type='submit'>{true ? "Add to cart" : "Out of stock"}</Button>
                    </div>
                </form>
            </AccordionDetails>
        </Accordion>

    )
}

export default MenuCard