import React from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Skeleton from '@mui/material/Skeleton';

const skeletonCells = [...Array(7).keys()];

const SkeletonRow = () => (
  <TableRow>
    {skeletonCells.map((cell) => (
      <TableCell key={cell}>
        <Skeleton variant="text" sx={{fontSize: '1rem'}} />
      </TableCell>
    ))}
  </TableRow>
);

export default SkeletonRow;
