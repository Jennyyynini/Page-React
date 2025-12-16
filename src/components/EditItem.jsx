import React from 'react';
import { 
    Button, 
    Dialog, 
    DialogActions, 
    DialogContent, 
    DialogContentText,
    FormControl,
    IconButton,
    TextField,
    InputLabel,
    Select,
    MenuItem
} from '@mui/material';
import dayjs from 'dayjs';
import MyDatePicker from './MyDatePicker.jsx';
import EditSquareIcon from '@mui/icons-material/EditSquare';


function EditItem({ item, onEdit }) {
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
        ...item,
    });

    const isEdited = () => {
        return JSON.stringify(newItem) !== JSON.stringify(item);
    };

    const newItem = {
        id: formState.id,
        date: formState.date ? dayjs(formState.date).format('YYYY-MM-DD') : item.date,
        name: formState.name || item.name,
        gender: formState.gender || item.gender,
        address: formState.address || item.address
    }

    const handleConfirm = () => {
        onEdit(newItem);
        handleClose();
    };

    return (
        <React.Fragment>
            <IconButton onClick={handleOpen}>
                <EditSquareIcon />
            </IconButton>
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
                    <Button disabled={!isEdited()} onClick={handleConfirm}>
                        Edit
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}

export default EditItem;