import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  IDeficiencyChapter,
  ISeverityGrade,
  IOccupationalRoleClass,
  IDepartment,
  ICity,
  IEps,
  IAfp,
  IArl,
  IContingencyOrigin,
  IBiologicalGender,
  IMaritalStatus,
  IDocumentType,
  IAffiliationType,
  IEducationLevel,
  IQualificationReason,
  IDictamenType,
  IDictamenStatus,
} from '../models';

/**
 * Servicio para obtener catálogos del backend
 */
@Injectable({
  providedIn: 'root',
})
export class CatalogsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/catalogs`;

  getDeficiencyChapters(): Observable<IDeficiencyChapter[]> {
    return this.http.get<IDeficiencyChapter[]>(`${this.baseUrl}/deficiency-chapters`);
  }

  getSeverityGrades(): Observable<ISeverityGrade[]> {
    return this.http.get<ISeverityGrade[]>(`${this.baseUrl}/severity-grades`);
  }

  getOccupationalRoleClasses(): Observable<IOccupationalRoleClass[]> {
    return this.http.get<IOccupationalRoleClass[]>(`${this.baseUrl}/occupational-role-classes`);
  }

  getDepartments(): Observable<IDepartment[]> {
    return this.http.get<IDepartment[]>(`${this.baseUrl}/departments`);
  }

  getCities(departmentCode: string): Observable<ICity[]> {
    return this.http.get<ICity[]>(`${this.baseUrl}/cities`, {
      params: { departmentCode },
    });
  }

  getEps(): Observable<IEps[]> {
    return this.http.get<IEps[]>(`${this.baseUrl}/eps`);
  }

  getAfp(): Observable<IAfp[]> {
    return this.http.get<IAfp[]>(`${this.baseUrl}/afp`);
  }

  getArl(): Observable<IArl[]> {
    return this.http.get<IArl[]>(`${this.baseUrl}/arl`);
  }

  getContingencyOrigins(): Observable<IContingencyOrigin[]> {
    return this.http.get<IContingencyOrigin[]>(`${this.baseUrl}/contingency-origins`);
  }

  getBiologicalGenders(): Observable<IBiologicalGender[]> {
    return this.http.get<IBiologicalGender[]>(`${this.baseUrl}/biological-genders`);
  }

  getMaritalStatuses(): Observable<IMaritalStatus[]> {
    return this.http.get<IMaritalStatus[]>(`${this.baseUrl}/marital-statuses`);
  }

  getDocumentTypes(): Observable<IDocumentType[]> {
    return this.http.get<IDocumentType[]>(`${this.baseUrl}/document-types`);
  }

  getAffiliationTypes(): Observable<IAffiliationType[]> {
    return this.http.get<IAffiliationType[]>(`${this.baseUrl}/affiliation-types`);
  }

  getEducationLevels(): Observable<IEducationLevel[]> {
    return this.http.get<IEducationLevel[]>(`${this.baseUrl}/education-levels`);
  }

  getQualificationReasons(): Observable<IQualificationReason[]> {
    return this.http.get<IQualificationReason[]>(`${this.baseUrl}/qualification-reasons`);
  }

  getDictamenTypes(): Observable<IDictamenType[]> {
    return this.http.get<IDictamenType[]>(`${this.baseUrl}/dictamen-types`);
  }

  getDictamenStatuses(): Observable<IDictamenStatus[]> {
    return this.http.get<IDictamenStatus[]>(`${this.baseUrl}/dictamen-statuses`);
  }
}
