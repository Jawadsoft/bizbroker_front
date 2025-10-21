import type { CardProps } from '@mui/material/Card';

import { useState } from 'react';

import { Card, CardHeader, Table, TableBody, TableContainer } from '@mui/material';

import { _users } from 'src/_mock';

import { useTable } from '../user/view';
import { emptyRows } from '../user/utils';
import { UserTableRow } from '../user/user-table-row';
import { UserTableHead } from '../user/user-table-head';
import { TableEmptyRows } from '../user/table-empty-rows';



type Props = CardProps & {
  title?: string;
//   subheader?: string;
//   list: { value: string; label: string; total: number }[];
};

export function AnalyticsUsersTable({ title, sx, ...other }: Props) {
    const table = useTable();

  return (
    <Card sx={sx} {...other}>
        <CardHeader title={title} />
        <TableContainer sx={{ overflow: 'unset', mt: 2 }}>
            <Table sx={{ minWidth: 800 }}>
                <UserTableHead
                    order={table.order}
                    orderBy={table.orderBy}
                    rowCount={_users.length}
                    numSelected={table.selected.length}
                    onSort={table.onSort}
                    onSelectAllRows={(checked) =>
                        table.onSelectAllRows(
                        checked,
                        _users.map((user) => user.id)
                        )
                    }
                    headLabel={[
                        { id: 'name', label: 'Name' },
                        { id: 'dateOfJoining', label: 'Date of Joining' },
                        { id: 'blockUnblock', label: 'Block/Unblock' },
                        { id: 'subscriptionType', label: 'Subscription Type', align: 'center' },
                        { id: 'action', label: 'Action' },
                        // { id: '' },
                    ]}
                />
                <TableBody>
                    {_users.slice(1,5).map((row) => (
                        <UserTableRow
                            key={row.id}
                            row={row}
                            selected={table.selected.includes(row.id)}
                            onSelectRow={() => table.onSelectRow(row.id)}
                            
                        />
                    ))}

                    <TableEmptyRows
                        height={68}
                        emptyRows={emptyRows(table.page, table.rowsPerPage, _users.length)}
                    />

                </TableBody>
            </Table>
        </TableContainer>
    </Card>
  )
}