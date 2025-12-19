export interface Cliente {
  id?: number;
  nombre: string;
  cedula: string;
  licencia: string;
  telefono: string;
}

export interface Vehiculo {
  id?: number;
  marca: string;
  modelo: string;
  placa: string;
  precioDia: number;
  estado: string;
}

export interface Contrato {
  id?: number;
  clienteId: number;
  vehiculoId: number;
  fechaInicio: Date | string;
  fechaFin: Date | string;
  total: number;
  estado: string;
  cliente?: Cliente;
  vehiculo?: Vehiculo;
}

export interface Pago {
  id?: number;
  contratoId: number;
  fecha: Date | string;
  monto: number;
  contrato?: Contrato;
}

export interface ReporteCliente {
  clienteId: number;
  clienteNombre: string;
  clienteCedula: string;
  totalContratos: number;
  montoTotal: number;
  contratos: ContratoReporte[];
}

export interface ContratoReporte {
  id: number;
  fechaInicio: string;
  fechaFin: string;
  total: number;
  estado: string;
  vehiculo: string;
}
