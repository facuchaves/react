import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

const SkeletonRow = () => (
  <Card variant="outlined">
    <CardContent>
      <Stack spacing={1.5}>
        <Skeleton variant="rounded" width={48} height={48} />
        <Skeleton variant="text" sx={{fontSize: '1.25rem'}} />
        <Skeleton variant="text" width="70%" />
        <Skeleton variant="text" width="40%" />
      </Stack>
    </CardContent>
  </Card>
);

export default SkeletonRow;
