import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import TableContainer from '@mui/material/TableContainer';

import { DashboardContent } from 'src/layouts/dashboard';
import { ConfirmationModal } from 'src/layouts/components/confirmation-modal';

import { Scrollbar } from 'src/components/scrollbar';
// import DataGridTable from 'src/components/datagrid/Datagrid';
import { AddNewUserModal } from 'src/components/modal/add-user-modal';
import { AddNewCorporateModal } from 'src/components/modal/add-corporate-modal';

import SearchComponent from '../user-table-toolbar';



// ----------------------------------------------------------------------

export function UserView() {
  const table = useTable();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [addCorporateModalOpen, setAddCorporateModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(''); // State for search term
  const [addUserModalOpen, setAddUserModalOpen] = useState(false);

  const handleModalOpen = () => {
    setModalOpen(true);
  };
  
  const handleModalClose = () => {
    setModalOpen(false);
    setAddCorporateModalOpen(false);
    setAddUserModalOpen(false);
  };
  
  const handleAddCorporateOpen = () => {
    setAddCorporateModalOpen(true);
  };
  const handleAddUserModalOpen = () => {
    setAddUserModalOpen(true);
  };

  const [deleteUserModalOpen , setDeleteUserModalOpen] = useState(false)

  const handleDeleteUserModal = () => {
    setDeleteUserModalOpen(!deleteUserModalOpen)
  }

  const allColumns = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Date of Joining', field: 'dateOfJoining' },
    { headerName: 'Plan Name', field: 'planName' },
    { headerName: 'Block / Unblock', field: 'status', type:'status' },
    { headerName: 'Subscription Type', field: 'subscriptionType' },
  ];

  const individualColumns = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Email', field: 'email' },
    { headerName: 'Plan Name', field: 'planName' },
    { headerName: 'Block / Unblock', field: 'status', type:'status' },
    { headerName: 'Subscription Plan', field: 'subscriptionPlan' },
  ];

  const corporateColumns = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Date of Joining', field: 'dateOfJoining' },
    { headerName: 'Total Members', field: 'total' },
    { headerName: 'Plan Name', field: 'planName' },
    { headerName: 'Block / Unblock', field: 'status', type:'status' },
    { headerName: 'Subscription Plan', field: 'subscriptionPlan' },
  ];

  const tableData = [
    {
      id: 1,
      name: 'Neal Matthews',
      dateOfJoining: '07 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true, // true for Unblock, false for Block
      subscriptionType: 'Individual',
      subscriptionPlan: 'Yearly',
      email: 'kenzi.lawson@example.com',
      totalMembers: 35,
      total: 35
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
      total: 34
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
      total: 41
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
      total: 37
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
      total: 36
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
      total: 44
    },
    {
      id: 7,
  
      name: 'Neal Matthews',
      dateOfJoining: '07 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'None',
      subscriptionPlan: 'Yearly',
      email: 'tanya.hill@example.com',
      totalMembers: 38,
      total: 38
    },
    {
      id: 7,
  
      name: 'Jamal Burnett',
      dateOfJoining: '07 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Individual',
      subscriptionPlan: 'Monthly',
      email: 'dolores.chambers@example.com',
      totalMembers: 45,
      total: 45
    },
    {
      id: 8,
  
      name: 'Juan Mitchel',
      dateOfJoining: '06 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Individual',
      subscriptionPlan: 'Monthly',
      email: 'michael.mitc@example.com',
      totalMembers: 42,
      total: 42
    },
    {
      id: 9,
  
      name: 'Barry Dick',
      dateOfJoining: '05 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'None',
      subscriptionPlan: 'Yearly',
      email: 'jackson.graham@example.com',
      totalMembers: 39,
      total: 39
    },
    {
      id: 10,
  
      name: 'Ronald Taylor',
      dateOfJoining: '04 Oct, 2019', 
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'Corporate',
      subscriptionPlan: 'Yearly',
      email: 'debbie.baker@example.com',
      totalMembers: 43,
      total: 43
    },
    {
      id: 11,
  
      name: 'Jacob Hunter',
      dateOfJoining: '04 Oct, 2019',
      planName: 'Lorem ipsum',
      status: true,
      subscriptionType: 'None',
      subscriptionPlan: 'Yearly',
      email: 'curtis.weaver@example.com',
      totalMembers: 40,
      total: 40
    }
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

  function onHandleAction(action: string, row: DataRow) {
    if(action === 'view' && activeTab === 'corporate') {
      navigate(`/corporate-view/${row?.id}`);
    }
    if(action === 'delete') {
      handleDeleteUserModal()
    }
  }

  // Get active columns based on tab
  const getActiveColumns = () => {
    switch (activeTab) {
      case 'individual':
        return individualColumns;
      case 'corporate':
        return corporateColumns;
      default:
        return allColumns;
    }
  };

  return (
    <DashboardContent>
      <Card sx={{ my: 3, borderRadius: '9px' }}>
        <Box sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: 1 }}> 
            <Button 
              variant={activeTab === 'all' ? 'contained' : 'outlined'}
              onClick={() => setActiveTab('all')}
              size='medium'
              sx={{fontWeight: 400, py: 1, borderRadius: '4px', backgroundColor: activeTab === 'all' ? '#D3E8EA' : '#F2F7F8', color: '#37575B', border: 'none' }}
            >
              All
            </Button>   
            <Button 
              variant={activeTab === 'individual' ? 'contained' : 'outlined'} 
              onClick={() => setActiveTab('individual')}
              size='medium'
              sx={{fontWeight: 400, py: 1, borderRadius: '4px', backgroundColor: activeTab === 'individual' ? '#D3E8EA' : '#F2F7F8', color: '#37575B', border: 'none'}}
            >
              Individual
            </Button>
            <Button 
              variant={activeTab === 'corporate' ? 'contained' : 'outlined'} 
              sx={{ fontWeight: 400, py: 1, borderRadius: '4px', backgroundColor: activeTab === 'corporate' ? '#D3E8EA' : '#F2F7F8', color: '#37575B', border: 'none' }} 
              onClick={() => setActiveTab('corporate')}
              size='medium'
            >
              Corporate
            </Button>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2,  }}>
            {/* Search Component */}
            <SearchComponent 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              placeholder={`Search ${activeTab === 'all' ? 'users' : activeTab}`}
            />
            
            {/* Action Buttons */}
            {activeTab === 'individual' ? (
              <Button 
                variant='contained'
                onClick={handleAddUserModalOpen}
                sx={{fontWeight: 400, minWidth: '220px',}}
                size='large'
              >
                Add New User
              </Button>
            ) : activeTab === 'corporate' ? (
              <Button 
                variant='contained'
                sx={{ fontWeight: 400, minWidth: '220px' }} 
                onClick={handleAddCorporateOpen}
                size='large'
              >
                Add New Corporate
              </Button>
            ) : null}
          </Box>
        </Box>
      </Card>

      <Card sx={{p: 3, borderRadius: '9px'}}>
        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            {/* <DataGridTable 
              isView 
              isDelete
              onRowClick={onHandleAction} 
              columns={getActiveColumns()} 
              data={tableData} 
              searchTerm={searchTerm} // Pass search term to DataGridTable
            /> */}
          </TableContainer>
        </Scrollbar>
      </Card>
      
      <ConfirmationModal
        open={modalOpen}
        title="DELETE"
        message="Are you sure you want to delete this Package?"
        onClose={handleModalClose}
        onConfirm={handleModalClose}
      />

      <AddNewCorporateModal 
        open={addCorporateModalOpen}
        title="ADD NEW Corporate"
        onClose={handleModalClose}
        onSubmit={handleModalClose}
      />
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

// ----------------------------------------------------------------------

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('name');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selected, setSelected] = useState<string[]>([]);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const onSort = useCallback(
    (id: string) => {
      const isAsc = orderBy === id && order === 'asc';
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    },
    [order, orderBy]
  );

  const onSelectAllRows = useCallback((checked: boolean, newSelecteds: string[]) => {
    if (checked) {
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  }, []);

  const onSelectRow = useCallback(
    (inputValue: string) => {
      const newSelected = selected.includes(inputValue)
        ? selected.filter((value) => value !== inputValue)
        : [...selected, inputValue];

      setSelected(newSelected);
    },
    [selected]
  );

  const onResetPage = useCallback(() => {
    setPage(0);
  }, []);

  const onChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const onChangeRowsPerPage = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      onResetPage();
    },
    [onResetPage]
  );

  return {
    page,
    order,
    onSort,
    orderBy,
    selected,
    rowsPerPage,
    onSelectRow,
    onResetPage,
    onChangePage,
    onSelectAllRows,
    onChangeRowsPerPage,
  };
}