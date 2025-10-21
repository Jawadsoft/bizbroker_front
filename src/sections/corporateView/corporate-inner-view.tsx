import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';

import { _corporateUsers, _users } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import { ConfirmationModal } from 'src/layouts/components/confirmation-modal';

import { Scrollbar } from 'src/components/scrollbar';
// import DataGridTable from 'src/components/datagrid/Datagrid';
import { AddNewUserModal } from 'src/components/modal/add-user-modal';

import { useTable } from '../user/view';
import { TableNoData } from '../user/table-no-data';
import { UserTableHead } from '../user/user-table-head';
import SearchComponent from '../user/user-table-toolbar';
import { TableEmptyRows } from '../user/table-empty-rows';
import { UserProps, UserTableRow } from '../user/user-table-row';
import { applyFilter, emptyRows, getComparator } from '../user/utils';



// ----------------------------------------------------------------------

export function CorporateInnerView() {
  const table = useTable();

  const [filterName, setFilterName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [addUserModalOpen, setAddUserModalOpen] = useState(false);

  const [deleteUserModalOpen , setDeleteUserModalOpen] = useState(false)

  const handleDeleteUserModal = () => {
    setDeleteUserModalOpen(!deleteUserModalOpen)
  }

  const handleAddUserModalOpen = () => {
    setAddUserModalOpen(true);
  };
  const handleModalClose = () => {
    setAddUserModalOpen(false);
  };

  const dataFiltered: UserProps[] = applyFilter({
    inputData: _users, // Show data based on active tab
    comparator: getComparator(table.order, table.orderBy),
    filterName,
  });

  const notFound = !dataFiltered.length && !!filterName;

  const usersColumn = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Date of Joining', field: 'dateOfJoining' },
    { headerName: 'Email', field: 'email' },
    { headerName: 'Block / Unblock', field: 'status', type: 'status' },
  ];

  const adminColumn = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Date of Joining', field: 'dateOfJoining' },
    { headerName: 'Total Member', field: 'total' },
    { headerName: 'Block/Unblock', field: 'status', type: 'status' },
    { headerName: 'Subscription Plan', field: 'subscriptionPlan' },
  ];

  const adminData = [
    {
      id: 1,
      name: 'Neal Methews',
      dateOfJoining: '04 Oct, 2019',
      total: 8,
      status: true,
      subscriptionPlan: 'Yearly',
    },
  ];

  const usersData = [
    {
      id: 1,
      name: 'Neal Matthews',
      dateOfJoining: '07 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Individual',
      subscriptionPlan: 'Yearly',
      email: 'kenzi.lawson@example.com',
      totalMembers: 35,
      total: 35,
    },
    {
      id: 2,
      name: 'Jamal Burnett',
      dateOfJoining: '07 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Corporate',
      subscriptionPlan: 'Monthly',
      email: 'deanna.curtis@example.com',
      totalMembers: 34,
      total: 34,
    },
    {
      id: 3,

      name: 'Juan Mitchel',
      dateOfJoining: '06 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Individual',
      subscriptionPlan: 'Monthly',
      email: 'sara.cruz@example.com',
      totalMembers: 41,
      total: 41,
    },
    {
      id: 4,

      name: 'Barry Dick',
      dateOfJoining: '05 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Individual',
      subscriptionPlan: 'Yearly',
      email: 'felicia.reid@example.com',
      totalMembers: 37,
      total: 37,
    },
    {
      id: 5,

      name: 'Ronald Taylor',
      dateOfJoining: '04 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'None',
      subscriptionPlan: 'Monthly',
      email: 'debra.holt@example.com',
      totalMembers: 36,
      total: 36,
    },
    {
      id: 6,

      name: 'Jacob Hunter',
      dateOfJoining: '04 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Corporate',
      subscriptionPlan: 'Yearly',
      email: 'bill.sanders@example.com',
      totalMembers: 44,
      total: 44,
    },
  ];

  interface DataRow {
    id?: number,
    name: string;
    dateOfJoining: string;
    planName?: string;
    total?: number;
    subscriptionType?: string;
    subscriptionPlan?: string;
  }


  function handleAction(action:string , row:DataRow) {
      if(action === 'delete') {
        handleDeleteUserModal()
      }
  }
  return (
    <DashboardContent>
      <Box
        sx={{
          mt: 2,
          mx: 1,
          mb: 0,
          p: 0,
        }}
      >
        <Typography variant="h4">ABC Corporate</Typography>
      </Box>

      <Card sx={{ px: 3, pt: 2, my: 3, borderRadius: '9px' }}>
        <Box sx={{ mb: 0, display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h4">Admin</Typography>
        </Box>

        <Scrollbar className="scroll-sia" sx={{ p: 0 }}>
          {/* <DataGridTable
            showPagination={false}
            isView={false}
            isDelete
            onRowClick={handleAction}

            data={adminData}
            columns={adminColumn}
          /> */}
        </Scrollbar>
      </Card>

      <Card sx={{ px: 3, py: 2, borderRadius: '9px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4">Users</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
            <SearchComponent
              sx={{ right: 5 }}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              placeholder="Search users..."
              width="300px"
            />

            <Button
              variant="contained"
              sx={{ fontWeight: 400, minWidth: '200px' }}
              onClick={handleAddUserModalOpen}
              size='large'
            >
              Add New user
            </Button>
          </Box>
        </Box>
        <Scrollbar>
          <TableContainer sx={{ overflow: 'hidden' }}>
            <Table sx={{ minWidth: 800 }}>
              {/* <DataGridTable
                searchTerm={searchTerm}
                isView
                onRowClick={handleAction}
                columns={usersColumn}
                isDelete
                data={usersData}
              /> */}
            </Table>
          </TableContainer>
        </Scrollbar>
      </Card>
      <AddNewUserModal 
        open={addUserModalOpen}
        title="Add New User"
        onClose={handleModalClose}
        onSubmit={handleModalClose}
      />

      <ConfirmationModal
              open={deleteUserModalOpen}
              title="DELETE"
              message="Are you sure you want to delete this User?"
              onClose={handleDeleteUserModal}
              onConfirm={handleDeleteUserModal}
            />
    </DashboardContent>
  );
}
