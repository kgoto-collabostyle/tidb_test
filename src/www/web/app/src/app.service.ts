import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

const DJANGO_API_BASE = process.env.API_BASE || 'http://api:8000';

@Injectable()
export class AppService {
  constructor(private readonly http: HttpService) {}

  async createCustomer(name: string, email: string) {
    const DJANGO_API_BASE = process.env.API_BASE || 'http://api:8000';
    const url = `${DJANGO_API_BASE}/api/customers/`;
    const response = await firstValueFrom(
      this.http.post<any>(url, { name, email }, { headers: { 'Content-Type': 'application/json' } })
    );
    return response.data;
  }
}
