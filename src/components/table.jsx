// import React from "react";
// import {
//   DataGrid,
//   GridToolbar,
//   GridColDef,
//   GridRowsProp,
// } from "@mui/x-data-grid";
// import { Box } from "@mui/material";

// // // Define the type for your data
// // interface DataGridProps {
// //   rows: GridRowsProp;
// //   columns: GridColDef[];
// //   height?: number;
// //   loading?: boolean;
// //   checkboxSelection?: boolean;
// // }

// const CustomDataGrid =
//   () =>
//   ({
//     rows,
//     columns,
//     height = 400,
//     loading = false,
//     checkboxSelection = false,
//   }) => {
//     return (
//       <Box sx={{ height: height, width: "100%" }}>
//         <DataGrid
//           rows={rows}
//           columns={columns}
//           loading={loading}
//           checkboxSelection={checkboxSelection}
//           slots={{
//             toolbar: GridToolbar,
//           }}
//           slotProps={{
//             toolbar: {
//               showQuickFilter: true,
//               csvOptions: {
//                 fileName: "data_export",
//                 delimiter: ",",
//                 utf8WithBom: true,
//               },
//               printOptions: {
//                 disableToolbarButton: false,
//               },
//               excelOptions: {
//                 includeHeaders: true,
//               },
//             },
//           }}
//           // Additional customization options
//           pagination
//           pageSizeOptions={[5, 10, 25, 50, 100]}
//           initialState={{
//             pagination: {
//               paginationModel: { pageSize: 10 },
//             },
//           }}
//           disableRowSelectionOnClick
//           autoPageSize
//           sx={{
//             "& .MuiDataGrid-toolbarContainer": {
//               backgroundColor: "#f0f0f0",
//               padding: "8px",
//               borderBottom: "1px solid #ddd",
//             },
//             "& .MuiDataGrid-columnHeaders": {
//               backgroundColor: "#f0f0f0",
//               fontWeight: "bold",
//             },
//           }}
//         />
//       </Box>
//     );
//   };

// export default CustomDataGrid;

// import React, { useState } from "react";
// import {
//   DataGrid,
//   GridToolbar,
//   GridColDef,
//   GridRowsProp,
//   GridRenderCellParams,
// } from "@mui/x-data-grid";
// import {
//   Button,
//   IconButton,
//   Box,
//   Chip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";

// const CustomDataGrid = () => {
//   // State for managing dialog
//   const [openDialog, setOpenDialog] = useState(false);
//   const [selectedRow, setSelectedRow] = useState(null);

//   // Custom column rendering function
//   const renderActionsColumn = (params) => {
//     const handleEdit = () => {
//       console.log("Edit", params.row);
//     };

//     const handleDelete = () => {
//       console.log("Delete", params.row);
//     };

//     const handleView = () => {
//       setSelectedRow(params.row);
//       setOpenDialog(true);
//     };

//     return (
//       <Box sx={{ display: "flex", gap: 1 }}>
//         <IconButton color="primary" size="small" onClick={handleEdit}>
//           <EditIcon fontSize="small" />
//         </IconButton>
//         <IconButton color="error" size="small" onClick={handleDelete}>
//           <DeleteIcon fontSize="small" />
//         </IconButton>
//         <IconButton color="info" size="small" onClick={handleView}>
//           <VisibilityIcon fontSize="small" />
//         </IconButton>
//       </Box>
//     );
//   };

//   // Custom status chip rendering
//   const renderStatusColumn = (params) => {
//     const getStatusColor = (status) => {
//       switch (status) {
//         case "Active":
//           return "success";
//         case "Pending":
//           return "warning";
//         case "Inactive":
//           return "error";
//         default:
//           return "default";
//       }
//     };

//     return (
//       <Chip
//         label={params.value}
//         color={getStatusColor(params.value)}
//         size="small"
//         variant="outlined"
//       />
//     );
//   };

//   // Custom column with conditional formatting
//   const renderQuantityColumn = (params) => {
//     const value = params.value;
//     return (
//       <Box
//         sx={{
//           color: value > 20000 ? "green" : "red",
//           fontWeight: "bold",
//         }}
//       >
//         {value.toLocaleString()}
//       </Box>
//     );
//   };

//   // Columns definition with custom renderers
//   const columns = [
//     {
//       field: "desk",
//       headerName: "Desk",
//       width: 130,
//     },
//     {
//       field: "commodity",
//       headerName: "Commodity",
//       width: 150,
//     },
//     {
//       field: "traderName",
//       headerName: "Trader Name",
//       width: 180,
//     },
//     {
//       field: "status",
//       headerName: "Status",
//       width: 120,
//       renderCell: renderStatusColumn,
//     },
//     {
//       field: "quantity",
//       headerName: "Quantity",
//       type: "number",
//       width: 130,
//       renderCell: renderQuantityColumn,
//     },
//     {
//       field: "actions",
//       headerName: "Actions",
//       width: 180,
//       sortable: false,
//       filterable: false,
//       renderCell: renderActionsColumn,
//     },
//   ];

//   // Sample data with status
//   const rows = [
//     {
//       id: 1,
//       desk: "D-7366",
//       commodity: "Soybean Meal",
//       traderName: "Franklin Wong",
//       status: "Active",
//       quantity: 24181,
//     },
//     {
//       id: 2,
//       desk: "D-4584",
//       commodity: "Cocoa",
//       traderName: "Alfred Graves",
//       status: "Pending",
//       quantity: 9374,
//     },
//     {
//       id: 3,
//       desk: "D-9240",
//       commodity: "Soybeans",
//       traderName: "Nora Holmes",
//       status: "Inactive",
//       quantity: 28890,
//     },
//   ];

//   // Detail Dialog
//   const DetailDialog = () => {
//     const handleClose = () => {
//       setOpenDialog(false);
//       setSelectedRow(null);
//     };

//     return (
//       <Dialog open={openDialog} onClose={handleClose}>
//         <DialogTitle>Row Details</DialogTitle>
//         <DialogContent>
//           {selectedRow && (
//             <Box>
//               {Object.entries(selectedRow).map(([key, value]) => (
//                 <Box key={key} sx={{ mb: 1 }}>
//                   <strong>{key}:</strong> {String(value)}
//                 </Box>
//               ))}
//             </Box>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose}>Close</Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   return (
//     <Box sx={{ height: 400, width: "100%" }}>
//       <DataGrid
//         rows={rows}
//         columns={columns}
//         slots={{ toolbar: GridToolbar }}
//         pageSizeOptions={[5, 10, 25]}
//         checkboxSelection
//         disableRowSelectionOnClick
//       />
//       <DetailDialog />
//     </Box>
//   );
// };

// export default CustomDataGrid;

import { useState } from "react";

import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";

export function ReusableDataGrid({ columns, rows }) {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [pageSize, setPageSize] = useState(10); // Default page size
//  Dummy data for testing
  // const columns = [
  //     { headerName: 'Name', field: 'name' },
  //     { headerName: 'Date of Joining', field: 'dateOfJoining' },
  //     { headerName: 'Plan Name', field: 'planName' },
  //     { headerName: 'Block / Unblock', field: 'blockUnblock' },
  //     { headerName: 'Subscription Type', field: 'subscriptionType' },
  //     {
  //       field: "actions",
  //       headerName: "Actions",
  //       renderCell: (params: any) => (
  //         <>
  //           <Button onClick={() => console.log('Watch')}>
  //             <img alt="Purchase orders" src="/assets/icons/glass/ic-glass-eye.svg" />
  //           </Button>
  //             <Button onClick={() => console.log('Delete')}>
  //               <img alt="Purchase orders" src="/assets/icons/glass/ic-glass-trash.svg" />
  //             </Button>
  //         </>
  //       ),
  //     },
  //   ];
  //   const usersData = [
  //     { id: 0, name: 'Neal Matthews', dateOfJoining: '07 Oct, 2019', planName: 'Lorem ipsum', blockUnblock: true, subscriptionType: 'Individual'  },
  //     { id: 1, name: 'Jamal Burnett', dateOfJoining: '07 Oct, 2019', planName: 'Lorem ipsum', blockUnblock: false, subscriptionType: 'Corporate' },
  //     { id: 2, name: 'Juan Mitchel', dateOfJoining: '06 Oct, 2019', planName: 'Lorem ipsum', blockUnblock: true, subscriptionType: 'Individual' },
  //     { id: 3, name: 'Barry Dick', dateOfJoining: '05 Oct, 2019', planName: 'Lorem ipsum', blockUnblock: false, subscriptionType: 'Individual' },
  //     { id: 4, name: 'Ronald Taylor', dateOfJoining: '04 Oct, 2019', planName: 'Lorem ipsum', blockUnblock: true, subscriptionType: 'None' },
  //     // More rows...
  //   ];

  return (
    <Box sx={{ height: 500, width: "100%" }}>
      <DataGrid
        className="data-table-grid"
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
          },
        }}
        pageSizeOptions={[5, 10, 25, 50]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10 },
          },
        }}
        paginationMode="client"
        pageSize={pageSize}
        onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
        checkboxSelection
        disableRowSelectionOnClick
      />
      {/**<DetailDialog /> */}
    </Box>
  );
}
