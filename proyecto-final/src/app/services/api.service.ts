import { Injectable } from '@angular/core';
import api from './api-instance';
import { AuthRequest, AuthResponse, LoginRequest } from './auth.types';
import { AxiosResponse } from 'axios';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  login(data: LoginRequest): Promise<AxiosResponse<AuthResponse>> {
    return api.post<AuthResponse>('/auth/login', data);
  }

  register(data: AuthRequest): Promise<AxiosResponse<AuthResponse>> {
    return api.post<AuthResponse>('/auth/register', data);
  }

  calculateRateQuote(rateData: any): Promise<AxiosResponse<any>> {
    return api.post('/rateQuote', rateData);
  }

  generateBol(): Promise<AxiosResponse<any>> {
    return api.get('/shipment');
  }
}