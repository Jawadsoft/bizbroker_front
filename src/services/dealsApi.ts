// services/dealsApi.ts
import api from 'src/services/api';

const BASE_URL = '/deals';

export interface Stage {
  id: string;
  name: string;
  description: string;
  order: number;
  status: 'completed' | 'pending' | 'in-progress';
  progress: number;
  documents: Document[];
}

export interface Document {
  id: string;
  name: string;
  originalName: string;
  fileUrl: string;
  fileSize: string;
  mimeType: string;
  status: 'completed' | 'pending' | 'in-progress';
  uploadedBy: string;
  uploadDate: string;
}

export interface Deal {
  id: string;
  name: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  stages: Stage[];
  documents: Document[];
}

export interface DealsResponse {
  success: boolean;
  data: Deal[];
  total: number;
  message?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const dealsApi = {
  // Get user's deals with stages and documents
  async getUserDeals(userId: string, search = '', status = ''): Promise<DealsResponse> {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (status) params.append('status', status);

      const response = await api.get(`${BASE_URL}/user/${userId}?${params}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user deals:', error);
      throw error;
    }
  },

  // Create new deal
  async createDeal(dealData: { name: string; description?: string; userId: string }): Promise<ApiResponse<Deal>> {
    try {
      const response = await api.post(BASE_URL, dealData);
      return response.data;
    } catch (error) {
      console.error('Error creating deal:', error);
      throw error;
    }
  },

  // Update deal
  async updateDeal(dealId: string, dealData: { name?: string; description?: string; status?: string }): Promise<ApiResponse<Deal>> {
    try {
      const response = await api.put(`${BASE_URL}/${dealId}`, dealData);
      return response.data;
    } catch (error) {
      console.error('Error updating deal:', error);
      throw error;
    }
  },

  // Update stage status
  async updateStage(dealId: string, stageId: string, stageData: { status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'; progress?: number }): Promise<ApiResponse<Stage>> {
    try {
      const response = await api.put(`${BASE_URL}/${dealId}/stages/${stageId}`, stageData);
      return response.data;
    } catch (error) {
      console.error('Error updating stage:', error);
      throw error;
    }
  },

  // Upload document to stage
  async uploadDocument(dealId: string, stageId: string, file: File, status = 'PENDING'): Promise<ApiResponse<Document>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('status', status);

      const response = await api.post(`${BASE_URL}/${dealId}/stages/${stageId}/documents`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
          console.log('Upload progress:', percentCompleted);
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading document:', error);
      throw error;
    }
  },

  // Update document status
  async updateDocumentStatus(dealId: string, documentId: string, status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'): Promise<ApiResponse<Document>> {
    try {
      const response = await api.put(`${BASE_URL}/${dealId}/documents/${documentId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating document status:', error);
      throw error;
    }
  },

  // Delete document
  async deleteDocument(dealId: string, documentId: string): Promise<ApiResponse<void>> {
    try {
      const response = await api.delete(`${BASE_URL}/${dealId}/documents/${documentId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting document:', error);
      throw error;
    }
  },

  // Download document (opens in new tab)
  downloadDocument(fileUrl: string): void {
    try {
      // Handle fallback URLs
      if (fileUrl.startsWith('local://')) {
        console.log('⚠️  Local file storage - download not available');
        alert('File is stored locally. Download not available.');
        return;
      }
      window.open(fileUrl, '_blank');
    } catch (error) {
      console.error('Error downloading document:', error);
      throw error;
    }
  },

  // Format file size for display
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },

  // Validate file before upload
  validateFile(file: File): { isValid: boolean; errors: string[] } {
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

    const errors: string[] = [];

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
  getFileIcon(fileName: string): string {
    const extension = fileName.split('.').pop()?.toLowerCase();
    
    switch (extension) {
      case 'pdf':
        return 'picture_as_pdf';
      case 'doc':
      case 'docx':
        return 'description';
      case 'xls':
      case 'xlsx':
        return 'table_chart';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'image';
      default:
        return 'insert_drive_file';
    }
  },

  // Calculate overall progress for a deal
  calculateOverallProgress(stages: Stage[]): number {
    if (!stages || stages.length === 0) return 0;
    
    const completedStages = stages.filter(stage => stage.status === 'completed').length;
    const inProgressStages = stages.filter(stage => stage.status === 'in-progress').length;
    
    return Math.round(((completedStages + (inProgressStages * 0.5)) / stages.length) * 100);
  },

  // Get overall status for a deal
  getOverallStatus(stages: Stage[]): 'completed' | 'pending' | 'in-progress' {
    if (!stages || stages.length === 0) return 'pending';
    
    const completedStages = stages.filter(stage => stage.status === 'completed').length;
    const inProgressStages = stages.filter(stage => stage.status === 'in-progress').length;
    
    if (completedStages === stages.length) {
      return 'completed';
    } else if (completedStages > 0 || inProgressStages > 0) {
      return 'in-progress';
    } else {
      return 'pending';
    }
  },

  // Get status color
  getStatusColor(status: 'completed' | 'pending' | 'in-progress'): string {
    switch (status) {
      case 'completed':
        return '#10B981'; // Green
      case 'in-progress':
        return '#F59E0B'; // Amber
      case 'pending':
        return '#6B7280'; // Gray
      default:
        return '#6B7280';
    }
  },

  // Get status icon
  getStatusIcon(status: 'completed' | 'pending' | 'in-progress'): string {
    switch (status) {
      case 'completed':
        return 'check';
      case 'in-progress':
        return 'play_arrow';
      case 'pending':
        return 'pause';
      default:
        return 'pause';
    }
  }
}; 