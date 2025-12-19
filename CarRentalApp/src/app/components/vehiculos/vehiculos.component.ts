import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VehiculoService } from '../../services/vehiculo.service';
import { Vehiculo } from '../../models/models';

@Component({
    selector: 'app-vehiculos',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './vehiculos.component.html'
})
export class VehiculosComponent implements OnInit {
    vehiculos: Vehiculo[] = [];
    vehiculo: Vehiculo = { marca: '', modelo: '', placa: '', precioDia: 0, estado: 'Disponible' };
    editando = false;
    mostrarFormulario = false;

    constructor(private vehiculoService: VehiculoService) { }

    ngOnInit(): void {
        this.cargarVehiculos();
    }

    cargarVehiculos(): void {
        this.vehiculoService.getAll().subscribe({
            next: (data) => this.vehiculos = data,
            error: (err) => console.error('Error al cargar vehículos:', err)
        });
    }

    nuevoVehiculo(): void {
        this.vehiculo = { marca: '', modelo: '', placa: '', precioDia: 0, estado: 'Disponible' };
        this.editando = false;
        this.mostrarFormulario = true;
    }

    editarVehiculo(v: Vehiculo): void {
        this.vehiculo = { ...v };
        this.editando = true;
        this.mostrarFormulario = true;
    }

    guardar(): void {
        if (this.editando && this.vehiculo.id) {
            this.vehiculoService.update(this.vehiculo.id, this.vehiculo).subscribe({
                next: () => {
                    this.cargarVehiculos();
                    this.cancelar();
                },
                error: (err) => console.error('Error al actualizar:', err)
            });
        } else {
            this.vehiculoService.create(this.vehiculo).subscribe({
                next: () => {
                    this.cargarVehiculos();
                    this.cancelar();
                },
                error: (err) => console.error('Error al crear:', err)
            });
        }
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este vehículo?')) {
            this.vehiculoService.delete(id).subscribe({
                next: () => this.cargarVehiculos(),
                error: (err) => console.error('Error al eliminar:', err)
            });
        }
    }

    cancelar(): void {
        this.mostrarFormulario = false;
        this.vehiculo = { marca: '', modelo: '', placa: '', precioDia: 0, estado: 'Disponible' };
        this.editando = false;
    }

    getEstadoClass(estado: string): string {
        return estado === 'Disponible' ? 'badge bg-success' : 'badge bg-danger';
    }
}
