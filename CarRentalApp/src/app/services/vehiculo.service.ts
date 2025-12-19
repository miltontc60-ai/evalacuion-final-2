import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehiculo } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class VehiculoService {
    private apiUrl = 'http://localhost:5025/api/Vehiculos';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Vehiculo[]> {
        return this.http.get<Vehiculo[]>(this.apiUrl);
    }

    getDisponibles(): Observable<Vehiculo[]> {
        return this.http.get<Vehiculo[]>(`${this.apiUrl}/disponibles`);
    }

    getById(id: number): Observable<Vehiculo> {
        return this.http.get<Vehiculo>(`${this.apiUrl}/${id}`);
    }

    create(vehiculo: Vehiculo): Observable<Vehiculo> {
        return this.http.post<Vehiculo>(this.apiUrl, vehiculo);
    }

    update(id: number, vehiculo: Vehiculo): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, vehiculo);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
