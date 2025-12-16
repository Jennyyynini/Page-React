import React from 'react';
import {
    FormControl,
    TextField,
    InputLabel,
    MenuItem,
    Select,
} from '@mui/material';
import MyDatePicker from './MyDatePicker';

function FilterBar({ filters, onFilterChange, onAddItem, getNextId, onLoadData, loading }) {
    const { date, name, gender, address } = filters;
    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 150 }}>
                <MyDatePicker date={date} setDate={(newDate) => onFilterChange('date', newDate)} />
            </FormControl>
            <FormControl sx={{ m: 1, minWidth: 150 }}>
                <TextField id="outlined-search" name={name}
                    onChange={e => onFilterChange('name', e.target.value)} label="Search Name..." type="search" />
            </FormControl>
            <FormControl sx={{ m: 1, width: 180 }}>
                <InputLabel>Search Gender...</InputLabel>
                <Select
                    value={gender}
                    onChange={e => onFilterChange('gender', e.target.value)}
                    autoWidth
                    label="Gender"
                >
                    <MenuItem value="">
                        <em>None</em>
                    </MenuItem>
                    <MenuItem value={"Female"}>Female</MenuItem>
                    <MenuItem value={"Male"}>Male</MenuItem>
                    <MenuItem value={"Other"}>Other</MenuItem>
                    <MenuItem value={"Walmart Shopping Bag"}>Walmart Shopping Bag</MenuItem>
                </Select>
            </FormControl>
            <FormControl sx={{ m: 1, minWidth: 150 }}>
                <TextField id="outlined-search" address={address}
                    onChange={e => onFilterChange('address', e.target.value)} label="Search Address..." type="search" />
            </FormControl>
        </>)
}

export default FilterBar;