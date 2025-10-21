import React, { useState } from "react";
import { DataGrid, GridColDef, GridRowsProp, GridToolbar } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import "./table.css";

interface ReusableDataGridProps {
  columns: GridColDef[];
  rows: GridRowsProp;
}

export function ReusableDataGrid({ columns, rows }: ReusableDataGridProps) {
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<any>(null); // Replace `any` with proper row type if available
  const [pageSize, setPageSize] = useState<number>(10); // Default page size

  return (
    <Box sx={{ height: 'max-content', width: "100%" }}>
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
        // pageSize={pageSize}
        // onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
        checkboxSelection
        disableRowSelectionOnClick
      />
      {/** <DetailDialog /> */}
    </Box>
  );
}
