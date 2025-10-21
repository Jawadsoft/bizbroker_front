import { Box , Typography  , Switch, styled} from "@mui/material"

export default function ToggleUserStatus({isUnblocked , handleChange}: any)  {

    const BlockSwitch = styled(Switch)(({ theme }) => ({
      width: 45,
      height: 25,
      padding: 0,
      '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
          transform: 'translateX(18px)',
          color: '#fff',
          '& + .MuiSwitch-track': {
            backgroundColor: '#fff', // Teal color when checked (unblocked)
            opacity: 1,
            border: '1px solid #37575B',
          },
        },
      },
      '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 22,
        height: 22,
        backgroundColor: '#37575B',
      },
      '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        backgroundColor: '#fff', // Dark slate color when unchecked (blocked)
        opacity: 1,
        border: '1px solid #37575B',
        transition: theme.transitions.create(['background-color'], {
          duration: 500,
        }),
      },
    }));


    return (
        <>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography 
                sx={{ 
                  color: !isUnblocked ? '#000' : '#666', 
                  mr: 1, 
                  fontSize: '0.875rem',
                  fontWeight: !isUnblocked ? 600 : 400 
                }}
              >
                Block
              </Typography>
            
              <BlockSwitch 
                checked={isUnblocked} 
                onChange={handleChange}
                inputProps={{ 'aria-label': 'block-unblock switch' }}
              />
            
              <Typography 
                sx={{ 
                  color: isUnblocked ? '#000' : '#666', 
                  ml: 1, 
                  fontSize: '0.875rem',
                  fontWeight: isUnblocked ? 600 : 400 
                }}
              >
                Unblock
              </Typography>
            </Box>
        </>
    )
}