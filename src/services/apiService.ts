import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('user_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

export const api = {
    //Auth
    register(credentials: any) {
        return apiClient.post('/auth/register', credentials);
    },

    login(credentials: any) {
        return apiClient.post('/auth/login', credentials);
    },

    //Modul
    getAllModules() {
        return apiClient.get('/modules');
    },

    getModuleById(id: number) {
        return apiClient.get(`/modules/${id}`);
    },

    createModule(moduleData: any) {
        return apiClient.post('/modules', moduleData);
    },
    
    updateModule(id: number, moduleData: any) {
        return apiClient.put(`/modules/${id}`, moduleData);
    },

    deleteModule(id: number) {
        return apiClient.delete(`/modules/${id}`);
    },

    //Material
    getMaterialsByModule(moduleId: number) {
        return apiClient.get(`/materials?moduleId=${moduleId}`);
    },

    getAllMaterials(params: { page?: number, search?: string }) {
        return apiClient.get('/materials', { params });
    },
    
    createMaterial(materialData: any) {
        return apiClient.post('/materials', materialData);
    },
    
    getMaterialById(id: number) {
        return apiClient.get(`/materials/${id}`);
    },
    
    updateMaterial(id: number, materialData: any) {
        return apiClient.put(`/materials/${id}`, materialData);
    },
    
    deleteMaterial(id: number) {
        return apiClient.delete(`/materials/${id}`);
    },
    getProfile() {
        return apiClient.get('/users/me');
    },

    uploadPhoto(formData: FormData) {
        return apiClient.post('/users/upload-photo', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
        });
    }


};