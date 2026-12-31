import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private apiUrl = 'http://localhost:8000/api/properties';
  constructor(private http: HttpClient) { }
  getProperties(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getProperty(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  createProperty(property: any): Observable<any> {
    return this.http.post(this.apiUrl, property);
  }
  
  updateProperty(id: number, property: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, property);
  }
  

  deleteProperty(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
