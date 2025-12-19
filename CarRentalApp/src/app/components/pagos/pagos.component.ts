import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PagoService } from '../../services/pago.service';
import { ContratoService } from '../../services/contrato.service';
import { Pago, Contrato } from '../../models/models';

@Component({
    selector: 'app-pagos',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './pagos.component.html'
})
export class PagosComponent implements OnInit {
    pagos: Pago[] = [];
    contratos: Contrato[] = [];
    pago: Pago = { contratoId: 0, fecha: '', monto: 0 };
    mostrarFormulario = false;

    constructor(
        private pagoService: PagoService,
        private contratoService: ContratoService
    ) { }

    ngOnInit(): void {
        this.cargarPagos();
        this.cargarContratos();
    }

    cargarPagos(): void {
        this.pagoService.getAll().subscribe({
            next: (data) => this.pagos = data,
            error: (err) => console.error('Error al cargar pagos:', err)
        });
    }

    cargarContratos(): void {
        this.contratoService.getAll().subscribe({
            next: (data) => this.contratos = data.filter(c => c.estado === 'Activo'),
            error: (err) => console.error('Error al cargar contratos:', err)
        });
    }

    nuevoPago(): void {
        this.pago = { contratoId: 0, fecha: new Date().toISOString().split('T')[0], monto: 0 };
        this.mostrarFormulario = true;
    }

    guardar(): void {
        this.pagoService.create(this.pago).subscribe({
            next: () => {
                this.cargarPagos();
                this.cancelar();
            },
            error: (err) => console.error('Error al crear pago:', err)
        });
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este pago?')) {
            this.pagoService.delete(id).subscribe({
                next: () => this.cargarPagos(),
                error: (err) => console.error('Error al eliminar:', err)
            });
        }
    }

    cancelar(): void {
        this.mostrarFormulario = false;
    }

    getContratoInfo(contratoId: number): string {
        const contrato = this.contratos.find(c => c.id === contratoId);
        if (contrato && contrato.cliente) {
            return `Contrato #${contrato.id} - ${contrato.cliente.nombre}`;
        }
        return `Contrato #${contratoId}`;
    }
}
