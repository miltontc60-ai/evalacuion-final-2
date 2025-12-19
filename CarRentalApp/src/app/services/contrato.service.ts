import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contrato } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class ContratoService {
    private apiUrl = 'http://localhost:5025/api/Contratos';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Contrato[]> {
        return this.http.get<Contrato[]>(this.apiUrl);
    }

    getById(id: number): Observable<Contrato> {
        return this.http.get<Contrato>(`${this.apiUrl}/${id}`);
    }

    create(contrato: Contrato): Observable<Contrato> {
        return this.http.post<Contrato>(this.apiUrl, contrato);
    }

    update(id: number, contrato: Contrato): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, contrato);
    }

    finalizar(id: number): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}/finalizar`, {});
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
