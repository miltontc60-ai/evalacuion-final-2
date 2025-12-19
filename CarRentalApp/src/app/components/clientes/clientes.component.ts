import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/models';

@Component({
    selector: 'app-clientes',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './clientes.component.html'
})
export class ClientesComponent implements OnInit {
    clientes: Cliente[] = [];
    cliente: Cliente = { nombre: '', cedula: '', licencia: '', telefono: '' };
    editando = false;
    mostrarFormulario = false;

    constructor(private clienteService: ClienteService) { }

    ngOnInit(): void {
        this.cargarClientes();
    }

    cargarClientes(): void {
        this.clienteService.getAll().subscribe({
            next: (data) => this.clientes = data,
            error: (err) => console.error('Error al cargar clientes:', err)
        });
    }

    nuevoCliente(): void {
        this.cliente = { nombre: '', cedula: '', licencia: '', telefono: '' };
        this.editando = false;
        this.mostrarFormulario = true;
    }

    editarCliente(c: Cliente): void {
        this.cliente = { ...c };
        this.editando = true;
        this.mostrarFormulario = true;
    }

    guardar(): void {
        if (this.editando && this.cliente.id) {
            this.clienteService.update(this.cliente.id, this.cliente).subscribe({
                next: () => {
                    this.cargarClientes();
                    this.cancelar();
                },
                error: (err) => console.error('Error al actualizar:', err)
            });
        } else {
            this.clienteService.create(this.cliente).subscribe({
                next: () => {
                    this.cargarClientes();
                    this.cancelar();
                },
                error: (err) => console.error('Error al crear:', err)
            });
        }
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este cliente?')) {
            this.clienteService.delete(id).subscribe({
                next: () => this.cargarClientes(),
                error: (err) => console.error('Error al eliminar:', err)
            });
        }
    }

    cancelar(): void {
        this.mostrarFormulario = false;
        this.cliente = { nombre: '', cedula: '', licencia: '', telefono: '' };
        this.editando = false;
    }
}
