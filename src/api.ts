import axios from 'axios';
import { Partner, LoginResponse, ApiResponse, FreightQuote, FreightQuoteDetails } from './types';

const API_BASE_URL = 'https://transmena-api-gg9i3.ondigitalocean.app';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
};

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>('/auth/login', { email, password });
    setAuthToken(response.data.token);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPartners = async (membershipPlans?: string[]): Promise<Partner[]> => {
  try {
    let url = '/partner';
    if (membershipPlans && membershipPlans.length > 0) {
      url += `?membershipPlans=${membershipPlans[0]}`;
    }
    const response = await api.get<ApiResponse<Partner[]>>(url);
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      setAuthToken(null);
    }
    throw error;
  }
};

export const getPartnerDetails = async (id: string): Promise<Partner> => {
  try {
    const response = await api.get<Partner>(`/partner/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      setAuthToken(null);
    }
    throw error;
  }
};

export const updatePartner = async (id: string, field: keyof Partner, value: any): Promise<Partner> => {
  try {
    const response = await api.patch<Partner>(`/partner/${id}`, { [field]: value });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      setAuthToken(null);
    }
    throw error;
  }
};

export const activatePartner = async (id: string, from: string, to: string): Promise<void> => {
  await api.patch(`/partner/${id}/activate`, { from, to });
};

export const deactivatePartner = async (id: string): Promise<void> => {
  await api.patch(`/partner/${id}/deactivate`);
};

export const verifyPartner = async (id: string): Promise<void> => {
  await api.patch(`/partner/${id}/verify`, { verified: true });
};

export interface QuotationFilters {
  origin?: string;
  destination?: string;
  readyDate?: string;
  incoterms?: 'FOB' | 'EXW' | 'DTD' | 'DDP' | 'DDU';
  isStackable?: boolean;
  isHazardous?: boolean;
  createdAt?: string;
  page?: number;
  limit?: number;
}

export const getFreightQuotes = async (filters?: QuotationFilters): Promise<FreightQuote[]> => {
  try {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, value.toString());
        }
      });
    }
    
    const response = await api.get<ApiResponse<FreightQuote[]>>(`/freight-quote/admin?${params.toString()}`);
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      setAuthToken(null);
    }
    throw error;
  }
};

export const getFreightQuoteDetails = async (id: string): Promise<FreightQuoteDetails> => {
  try {
    const response = await api.get<FreightQuoteDetails>(`/freight-quote/${id}/admin`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      setAuthToken(null);
    }
    throw error;
  }
};