import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReporteCliente } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class ReporteService {
    private apiUrl = 'http://localhost:5025/api/Reportes';

    constructor(private http: HttpClient) { }

    getContratosPorCliente(): Observable<ReporteCliente[]> {
        return this.http.get<ReporteCliente[]>(`${this.apiUrl}/contratos-por-cliente`);
    }

    getResumen(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/resumen`);
    }
}
