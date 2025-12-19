import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReporteService } from '../../services/reporte.service';
import { ReporteCliente } from '../../models/models';

@Component({
    selector: 'app-reportes',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './reportes.component.html'
})
export class ReportesComponent implements OnInit {
    reporteClientes: ReporteCliente[] = [];
    resumen: any = null;
    clienteExpandido: number | null = null;

    constructor(private reporteService: ReporteService) { }

    ngOnInit(): void {
        this.cargarReportes();
    }

    cargarReportes(): void {
        this.reporteService.getContratosPorCliente().subscribe({
            next: (data) => this.reporteClientes = data,
            error: (err) => console.error('Error al cargar reportes:', err)
        });

        this.reporteService.getResumen().subscribe({
            next: (data) => this.resumen = data,
            error: (err) => console.error('Error al cargar resumen:', err)
        });
    }

    toggleCliente(clienteId: number): void {
        this.clienteExpandido = this.clienteExpandido === clienteId ? null : clienteId;
    }

    getEstadoClass(estado: string): string {
        return estado === 'Activo' ? 'badge bg-primary' : 'badge bg-secondary';
    }
}
