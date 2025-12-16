import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TablePagination,
    ButtonGroup
} from '@mui/material';
import EditItem from './EditItem';
import DeleteItem from './DeleteItem';

function DataTable({ data, setData, page, setPage, rowsPerPage, setRowsPerPage }) {

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleDelete = (item) => {
        setData(currentData =>
            currentData.filter(curr => curr.id !== item.id)
        );
    }

    const handleEdit = (item) => {
        setData(currentData =>
            currentData.map(curr =>
                curr.id === item.id ? item : curr
            )
        );
    };

    const pageData = data.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <div>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width: 150 }}>Date</TableCell>
                            <TableCell sx={{ width: 200 }} align="left">Name</TableCell>
                            <TableCell sx={{ width: 200 }} align="left">Gender</TableCell>
                            <TableCell align="left">Address</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {pageData.map((row) => (
                            <TableRow
                                key={row.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell align="left">{row.date}</TableCell>
                                <TableCell align="left">{row.name}</TableCell>
                                <TableCell align="left">{row.gender}</TableCell>
                                <TableCell align="left">{row.address}</TableCell>
                                <TableCell align="center">
                                    <ButtonGroup variant="contained" aria-label="Basic button group">
                                        <EditItem item={row} onEdit={handleEdit} />
                                        <DeleteItem item={row} onDelete={handleDelete} />
                                    </ButtonGroup>
                                </TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[5, 10, 20]}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </div>
    );
}

export default DataTable;
