import React from 'react';
import { 
    Button, 
    Dialog, 
    DialogActions, 
    DialogContent, 
    DialogContentText,
    FormControl,
    TextField,
    InputLabel,
    Select,
    MenuItem
} from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import dayjs from 'dayjs';
import MyDatePicker from './MyDatePicker.jsx';

function AddItem({ getNextId, setData, setPage }) {
    const [open, setOpen] = React.useState(false);

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);

        setFormState({
            date: null,
            name: '',
            gender: '',
            address: ''
        })
    };


    const [formState, setFormState] = React.useState({
        date: null,
        name: '',
        gender: '',
        address: ''
    });

    const handleConfirm = () => {
        const newItem = {
            id: getNextId(),
            date: formState.date ? dayjs(formState.date).format('YYYY-MM-DD') : '',
            name: formState.name,
            gender: formState.gender,
            address: formState.address
        };

        setData(prevData => [newItem, ...prevData]);
        setPage(0);
        handleClose();
    };

    return (
        <React.Fragment>
            <Button variant="contained" sx={{
                width: 40,
                height: 40,
                minWidth: 40,
                padding: 1,
                marginLeft: 'auto'
            }} onClick={handleOpen}>
                <AddBoxIcon />
            </Button>
            <Dialog open={open} onClose={handleClose}>
                <DialogContent>
                    <DialogContentText>
                        Add a person
                    </DialogContentText>
                    <FormControl sx={{ m: 1, minWidth: 150 }}>
                        <MyDatePicker value={formState.date}
                            setDate={date => setFormState({ ...formState, date: date })} />
                    </FormControl>
                    <FormControl sx={{ m: 1, minWidth: 150 }}>
                        <TextField id="outlined-search" value={formState.name}
                            onChange={e => setFormState({ ...formState, name: e.target.value })} label="Name" type="text" />
                    </FormControl>
                    <FormControl sx={{ m: 1, width: 180 }}>
                        <InputLabel>Gender</InputLabel>
                        <Select
                            value={formState.gender}
                            onChange={e => setFormState({ ...formState, gender: e.target.value })}
                            autoWidth
                            label="Gender"
                        >
                            <MenuItem value={"Female"}>Female</MenuItem>
                            <MenuItem value={"Male"}>Male</MenuItem>
                            <MenuItem value={"Other"}>Other</MenuItem>
                            <MenuItem value={"Walmart Shopping Bag"}>Walmart Shopping Bag</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControl sx={{ m: 1, minWidth: 150 }}>
                        <TextField id="outlined-search" value={formState.address}
                            onChange={e => setFormState({ ...formState, address: e.target.value })} label="Address" type="text" />
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleConfirm}>
                        Add
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}

export default AddItem;
