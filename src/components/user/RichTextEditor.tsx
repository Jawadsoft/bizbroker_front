import React from 'react';
import { 
  Box, 
  Paper, 
  Divider,
  TextField,
  IconButton,
  Tooltip,
} from '@mui/material';
import { 
  FormatBold as FormatBoldIcon,
  FormatItalic as FormatItalicIcon,
  FormatUnderlined as FormatUnderlinedIcon,
  FormatListBulleted as FormatListBulletedIcon,
  FormatListNumbered as FormatListNumberedIcon,
  FormatQuote as FormatQuoteIcon,
  InsertLink as InsertLinkIcon,
  FormatAlignLeft as FormatAlignLeftIcon,
  FormatAlignCenter as FormatAlignCenterIcon,
  FormatAlignRight as FormatAlignRightIcon,
} from '@mui/icons-material';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Type here...',
  minHeight = 150,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  // In a real implementation, these would be connected to the editor state
  const formatCommands = [
    { icon: <FormatBoldIcon />, tooltip: 'Bold' },
    { icon: <FormatItalicIcon />, tooltip: 'Italic' },
    { icon: <FormatUnderlinedIcon />, tooltip: 'Underline' },
    { icon: <FormatListBulletedIcon />, tooltip: 'Bullet List' },
    { icon: <FormatListNumberedIcon />, tooltip: 'Numbered List' },
    { icon: <FormatQuoteIcon />, tooltip: 'Quote' },
    { icon: <InsertLinkIcon />, tooltip: 'Insert Link' },
    { icon: <FormatAlignLeftIcon />, tooltip: 'Align Left' },
    { icon: <FormatAlignCenterIcon />, tooltip: 'Align Center' },
    { icon: <FormatAlignRightIcon />, tooltip: 'Align Right' },
  ];

  return (
    <Paper variant="outlined" sx={{ mt: 2 }}>
      <Box sx={{ p: 1, display: 'flex', flexWrap: 'wrap' }}>
        {formatCommands.map((command, index) => (
          <Tooltip key={index} title={command.tooltip}>
            <IconButton size="small">
              {command.icon}
            </IconButton>
          </Tooltip>
        ))}
      </Box>
      <Divider />
      <TextField
        multiline
        fullWidth
        minRows={5}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        variant="standard"
        sx={{
          '& .MuiInputBase-root': { p: 2 },
          '& .MuiInputBase-input': { 
            minHeight: minHeight, 
            alignItems: 'flex-start' 
          },
        }}
        InputProps={{
          disableUnderline: true,
        }}
      />
    </Paper>
  );
};