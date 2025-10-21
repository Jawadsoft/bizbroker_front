// services/filesApi.js
import api from 'src/services/api';
const BASE_URL = '/files';

export const filesApi = {
  // Get user's files
  async getUserFiles(userId, search = '') {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);

      const response = await api.get(`${BASE_URL}/user/${userId}?${params}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user files:', error);
      throw error;
    }
  },

  // Get all files (admin view)
  async getAllFiles(search = '', userId = '') {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (userId) params.append('userId', userId);

      const response = await api.get(`${BASE_URL}/all?${params}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching all files:', error);
      throw error;
    }
  },

  // Upload file for user
  async uploadFile(userId, file) {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post(`${BASE_URL}/user/${userId}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log('Upload progress:', percentCompleted);
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  },

  // Delete file
  async deleteFile(fileId) {
    try {
      const response = await api.delete(`${BASE_URL}/${fileId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting file:', error);
      throw error;
    }
  },

  // Download file (opens in new tab)
  downloadFile(fileUrl) {
    try {
      // Handle fallback URLs
      if (fileUrl.startsWith('local://')) {
        console.log('⚠️  Local file storage - download not available');
        alert('File is stored locally. Download not available.');
        return;
      }
      window.open(fileUrl, '_blank');
    } catch (error) {
      console.error('Error downloading file:', error);
      throw error;
    }
  },

  // Format file size for display
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },

  // Validate file before upload
  validateFile(file) {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'image/jpeg',
      'image/png',
      'image/gif'
    ];

    const maxSize = 10 * 1024 * 1024; // 10MB

    const errors = [];

    // Check file size
    if (file.size > maxSize) {
      errors.push(`File size exceeds 10MB limit (${this.formatFileSize(file.size)})`);
    }

    // Check file type
    if (!allowedTypes.includes(file.type)) {
      errors.push(`File type ${file.type} is not allowed. Only PDF, DOC, DOCX, XLS, XLSX, and image files are allowed.`);
    }

    // Check file name
    if (!file.name || file.name.trim() === '') {
      errors.push('File name is required');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Get file icon based on type
  getFileIcon(fileType) {
    switch (fileType) {
      case 'pdf':
        return 'picture_as_pdf';
      case 'doc':
        return 'description';
      case 'xls':
        return 'table_chart';
      case 'image':
        return 'image';
      default:
        return 'insert_drive_file';
    }
  }
}; 