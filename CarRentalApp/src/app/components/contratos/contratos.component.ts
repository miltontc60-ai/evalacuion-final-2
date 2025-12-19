import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContratoService } from '../../services/contrato.service';
import { ClienteService } from '../../services/cliente.service';
import { VehiculoService } from '../../services/vehiculo.service';
import { Contrato, Cliente, Vehiculo } from '../../models/models';

@Component({
    selector: 'app-contratos',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './contratos.component.html'
})
export class ContratosComponent implements OnInit {
    contratos: Contrato[] = [];
    clientes: Cliente[] = [];
    vehiculosDisponibles: Vehiculo[] = [];
    contrato: Contrato = {
        clienteId: 0,
        vehiculoId: 0,
        fechaInicio: '',
        fechaFin: '',
        total: 0,
        estado: 'Activo'
    };
    mostrarFormulario = false;
    error = '';

    constructor(
        private contratoService: ContratoService,
        private clienteService: ClienteService,
        private vehiculoService: VehiculoService
    ) { }

    ngOnInit(): void {
        this.cargarContratos();
        this.cargarClientes();
    }

    cargarContratos(): void {
        this.contratoService.getAll().subscribe({
            next: (data) => this.contratos = data,
            error: (err) => console.error('Error al cargar contratos:', err)
        });
    }

    cargarClientes(): void {
        this.clienteService.getAll().subscribe({
            next: (data) => this.clientes = data,
            error: (err) => console.error('Error al cargar clientes:', err)
        });
    }

    cargarVehiculosDisponibles(): void {
        this.vehiculoService.getDisponibles().subscribe({
            next: (data) => this.vehiculosDisponibles = data,
            error: (err) => console.error('Error al cargar vehículos:', err)
        });
    }

    nuevoContrato(): void {
        this.contrato = {
            clienteId: 0,
            vehiculoId: 0,
            fechaInicio: new Date().toISOString().split('T')[0],
            fechaFin: '',
            total: 0,
            estado: 'Activo'
        };
        this.error = '';
        this.cargarVehiculosDisponibles();
        this.mostrarFormulario = true;
    }

    guardar(): void {
        if (!this.contrato.clienteId || !this.contrato.vehiculoId) {
            this.error = 'Debe seleccionar un cliente y un vehículo';
            return;
        }

        this.contratoService.create(this.contrato).subscribe({
            next: () => {
                this.cargarContratos();
                this.cancelar();
            },
            error: (err) => {
                this.error = err.error || 'Error al crear el contrato';
                console.error('Error al crear contrato:', err);
            }
        });
    }

    finalizarContrato(id: number): void {
        if (confirm('¿Está seguro de finalizar este contrato? El vehículo quedará disponible.')) {
            this.contratoService.finalizar(id).subscribe({
                next: () => this.cargarContratos(),
                error: (err) => console.error('Error al finalizar contrato:', err)
            });
        }
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este contrato?')) {
            this.contratoService.delete(id).subscribe({
                next: () => this.cargarContratos(),
                error: (err) => console.error('Error al eliminar:', err)
            });
        }
    }

    cancelar(): void {
        this.mostrarFormulario = false;
        this.error = '';
    }

    getEstadoClass(estado: string): string {
        return estado === 'Activo' ? 'badge bg-primary' : 'badge bg-secondary';
    }
}
