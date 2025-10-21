import { useState } from 'react';

import { Card, TableContainer, Box } from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';

import { Scrollbar } from 'src/components/scrollbar';
// import DataGridTable from 'src/components/datagrid/Datagrid';
import { PaymentTableModal } from 'src/components/modal/payment-modal';

import SearchComponent from '../user/user-table-toolbar';


export function PaymentManagementView() {
    const [selectedRow, setSelectedRow] = useState<any>(null); 
    const [modalOpen, setModalOpen] = useState(false); 
    const [searchTerm, setSearchTerm] = useState(''); 

    const handleRowClick = (action: string, row: any) => {
      if (action === 'view') {
        setSelectedRow(row); 
        setModalOpen(true); 
      }
    };
  
    const handleCloseModal = () => {
      setModalOpen(false); // Close the modal
      setSelectedRow(null); // Reset selected row
    };

    const columns = [
      { headerName: 'Name', field: 'name' },
      { headerName: 'Date of Joining', field: 'dateOfJoining' },
      { headerName: 'Total', field: 'total' },
      { headerName: 'Subscription Plan', field: 'subscriptionPlan' },
      { headerName: 'Block / Unblock', field: 'status', type:'status' },
    ];

    const usersData = [
      { id: 1, name: 'Neal Matthews', dateOfJoining: '07 Oct, 2019', total: 34, subscriptionPlan: 'Yearly', status: 'Active' },
      { id: 2, name: 'Jamal Burnett', dateOfJoining: '07 Oct, 2019', total: 2, subscriptionPlan: 'Monthly', status: 'Ended' },
      { id: 3, name: 'Juan Mitchel', dateOfJoining: '06 Oct, 2019', total: 4, subscriptionPlan: 'Yearly', status: 'Cancelled' },
      { id: 4, name: 'Neal Matthews', dateOfJoining: '07 Oct, 2019', total: 55, subscriptionPlan: 'Monthly', status: 'Active' },
      { id: 5, name: 'Jamal Burnett', dateOfJoining: '07 Oct, 2019', total: 34, subscriptionPlan: 'Yearly', status: 'Ended' },
      { id: 6, name: 'Juan Mitchel', dateOfJoining: '06 Oct, 2019', total: 6, subscriptionPlan: 'Monthly', status: 'Active' },
      { id: 7, name: 'Barry Dick', dateOfJoining: '05 Oct, 2019', total: 8, subscriptionPlan: 'Yearly', status: 'Cancelled' },
      { id: 8, name: 'Ronald Taylor', dateOfJoining: '04 Oct, 2019', total: 34, subscriptionPlan: 'Monthly', status: 'Active' },
    ];

    return (
      <DashboardContent>
        <Card sx={{ my: 3, p: 3, borderRadius: '9px' }}>
          <Box sx={{ mb: 0, display: 'flex', justifyContent: 'flex-end' }}>
            <SearchComponent
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              placeholder="Search payments..."
              width="300px"
            />
          </Box>

          <Scrollbar>
            <TableContainer sx={{ overflow: 'unset' }}>
              {/* <DataGridTable 
                columns={columns} 
                data={usersData} 
                onRowClick={handleRowClick}
                isView
                searchTerm={searchTerm}
              /> */}
            </TableContainer>
          </Scrollbar>
          
        </Card>
        <PaymentTableModal
          open={modalOpen}
          title={selectedRow?.name}
          onClose={handleCloseModal}
          userData={selectedRow} // Pass selected row data
        />
      </DashboardContent>
    );
}