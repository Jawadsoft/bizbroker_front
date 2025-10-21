import 'react-quill-new/dist/quill.snow.css';

import { useRef, useState } from 'react';
import ReactQuill from 'react-quill-new';

import ExpandIcon from '@mui/icons-material/Fullscreen';
import { Box, Checkbox, FormGroup, IconButton, Typography, FormControlLabel } from '@mui/material';

// Custom CSS for the Quill editor
const customStyles = `
  /* Custom toolbar styling */
  .custom-quill .ql-toolbar {
    border-top: none;
    border-left: none;
    border-right: none;
    border-bottom: 1px solid #e0e0e0;
    background-color: #f3f4f4;
    padding: 8px 15px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    
  }

  .custom-quill .ql-toolbar .ql-formats {
    margin-right: 15px;
  }
    .custom-quill .ql-picker.ql-header{
        height: 28px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: #fff;
        border: 1px solid #00000017;
    }

  /* Buttons in toolbar */
  .custom-quill .ql-toolbar button {
    width: 28px;
    height: 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 0;
    background: #fff;
    border: 1px solid #00000017;
  }

  .custom-quill .ql-toolbar button:hover {
    background-color: #e6e6e6;
  }

  .custom-quill .ql-toolbar button.ql-active {
    background-color: #e0e0e0;
  }

  /* Separator styling */
  .custom-quill .ql-toolbar .ql-formats:not(:last-child)::after {
    content: '';
    display: inline-block;
    width: 1px;
    height: 24px;
    background-color: #e0e0e0;
    margin-left: 15px;
    vertical-align: middle;
  }

  /* Editor content area styling */
  .custom-quill .ql-container {
    border: none;
    font-size: 16px;
    box-shadow: 0px 0px 18px 0px #00000017 inset;
  }

  .custom-quill .ql-editor {
    padding: 20px;
    min-height: 300px;
    line-height: 1.6;
  }

  .custom-quill .ql-editor:focus {
    outline: none;
  }

  .custom-quill .ql-editor p {
    margin-bottom: 1em;
  }

  /* Placeholder styling */
  .custom-quill .ql-editor.ql-blank::before {
    font-style: normal;
    color: #aaa;
    font-size: 14px;
  }
`;

export function CustomTextEditor() {
  const [value, setValue] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const quillRef = useRef(null);

  // Quill modules configuration
  const modules = {
    toolbar: [
      [{ header: [false, 1, 2, 3, 4, 5, 6] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image', 'code-block'],
      ['clean'],
    ],
  };

  // Handle editor expand
  const handleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Toggle between edit and preview modes
  const handlePreviewToggle = () => {
    setIsPreview(!isPreview);
  };

  return (
    <Box>
      {/* Inject custom CSS */}
      <style>{customStyles}</style>
      <Box
        sx={{
          border: '1px solid #F4F4F4',
          background: '#fafafb',
          // borderRadius: '4px',
          height: isExpanded ? '95vh' : 'auto',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          width: '100%',
        }}
      >
        {/* Editor Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            //   borderBottom: '2px solid #e0e0e0',
            padding: '8px 16px',
            alignItems: 'center',
            backgroundColor: '#F4F4F4',
          }}
        >
          {/* Title input placeholder */}
          <Typography variant="body2">Detailed_content</Typography>

          {/* Switch to preview option */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={isPreview}
                    onChange={handlePreviewToggle}
                    sx={{ opacity: 0, width: 0, padding: 0 }}
                  />
                }
                label={isPreview ? 'Back to editor' : 'Switch to preview'}
                sx={{
                  borderRadius: '4px',
                  padding: '6px 8px',
                  border: '1px solid #e0e0e0',
                  minWidth: '150px',
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              />
            </FormGroup>
          </Box>
        </Box>

        {/* Editor Content Area */}
        <Box
          sx={{
            flexGrow: 1,
            position: 'relative',
            minHeight: isExpanded ? '85vh' : '400px',
          }}
          className="custom-quill"
        >
          {!isPreview ? (
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={value}
              onChange={setValue}
              modules={modules}
              placeholder="Type here"
              style={{
                height: isExpanded ? 'calc(85vh - 25px)' : '360px',
                backgroundColor: '#F4F4F4',
              }}
            />
          ) : (
            <Box
              sx={{
                padding: '20px',
                height: '100%',
                overflow: 'auto',
                '& img': { maxWidth: '100%' },
              }}
              dangerouslySetInnerHTML={{ __html: value }}
            />
          )}
        </Box>

        {/* Expand Button - Positioned Bottom Right */}
        <IconButton
          sx={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            backgroundColor: 'none',
            borderRadius: '0',
            zIndex: 5,
          }}
          onClick={handleExpand}
          size="small"
        >
          <Typography variant="body2" sx={{ mr: 1 }}>
            {isExpanded ? 'Collapse' : 'Expand'}
          </Typography>
          <ExpandIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}
