import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IDictamen, IPaginatedDictamenes } from '../models';
import { ICreateDictamenDto } from './dtos';

/**
 * Servicio para gestionar dictámenes
 */
@Injectable({
  providedIn: 'root',
})
export class DictamenService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/dictamenes`;

  create(dto: ICreateDictamenDto): Observable<IDictamen> {
    return this.http.post<IDictamen>(this.baseUrl, dto);
  }

  getAll(page = 1, limit = 10): Observable<IPaginatedDictamenes> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());
    return this.http.get<IPaginatedDictamenes>(this.baseUrl, { params });
  }

  getById(id: string): Observable<IDictamen> {
    return this.http.get<IDictamen>(`${this.baseUrl}/${id}`);
  }

  update(id: string, dto: Partial<ICreateDictamenDto>): Observable<IDictamen> {
    return this.http.put<IDictamen>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
