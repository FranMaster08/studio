// ====== Generic & Auth ======

export type Role = 'user' | 'admin';

export interface LoginDto {
  email: string;
  password?: string;
}

export interface AuthUserDto {
  id: string;
  email: string;
  role: Role;
}

export interface LoginResponseDto {
  access_token: string;
  token_type: string;
  user: AuthUserDto;
}

export interface MeResponseDto {
  id: string;
  email: string;
  role: Role;
}

export interface LoginAsDto {
  role: Role;
}

// ====== Users ======

export interface CreateUserDto {
  name: string;
  lastName: string;
  email: string;
  password?: string;
  birthDate?: string;
  phone: string;
  address: string;
  role: Role;
}

export interface UpdateUserDto {
  name?: string;
  lastName?: string;
  email?: string;
  password?: string;
  birthDate?: string;
  phone?: string;
  address?: string;
  role?: Role;
}

export interface UserResponseDto {
  id: string;
  name: string;
  email: string;
  birthDate: string;
  rol: string; // Note: 'rol' not 'role'
  isActive: boolean;
  createdAt: string;
}

export interface UserQuery {
  name?: string;
  email?: string;
  role?: Role;
  isActive?: boolean;
  birthDateFrom?: string;
  birthDateTo?: string;
  documentTypeId?: number;
  page?: number;
  limit?: number;
  sortBy?: 'name' | 'email' | 'createdAt' | 'birthDate';
  order?: 'ASC' | 'DESC';
}

// ====== Puntos de Venta ======

export interface CreatePuntosVentaDto {
  name: string;
  address: string;
  phone: string;
  lat: string;
  lng: string;
  status?: boolean;
}

export interface UpdatePuntosVentaDto {
  name?: string;
  address?: string;
  phone?: string;
  lat?: string;
  lng?: string;
  status?: boolean;
}

export interface PuntosVentaResponseDto {
  id: string;
  name: string;
  address: string;
  phone: string;
  lat: string;
  lng: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

// ====== Productos ======

export interface CreateProductoDto {
  nombre: string;
  precio_unitario: string;
  sku?: string;
  status?: boolean;
}

export interface UpdateProductoDto {
  nombre?: string;
  precio_unitario?: string;
  sku?: string;
  status?: boolean;
}

export interface ProductoResponseDto {
  id: string;
  nombre: string;
  precio_unitario: string;
  sku: string | null;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

// ====== Pedidos y Líneas ======

export interface CreateLineaDto {
  productoId: string;
  cantidad: number;
}

export interface UpdateLineaDto {
  productoId?: string;
  cantidad?: number;
}

export interface CreatePedidoDto {
  codigo: string;
  estado: string;
  notas?: string;
  userId: string;
  puntoVentaId?: string;
  createBy: string;
  status?: boolean;
  lineas: CreateLineaDto[];
}

export interface UpdatePedidoDto {
  codigo?: string;
  estado?: string;
  notas?: string;
  userId?: string;
  puntoVentaId?: string;
  createBy?: string;
  status?: boolean;
  lineas?: UpdateLineaDto[];
}

export interface LineaPedidoResponseDto {
  id: string;
  productoId: string;
  cantidad: number;
  precioUnitarioSnapshot: number | null;
  subtotalSnapshot: number | null;
}

export interface PedidoResponseDto {
  id: string;
  codigo: string;
  estado: string;
  notas: string | null;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  createBy: string;
  userId: string;
  puntoVentaId: string;
  lineas: LineaPedidoResponseDto[];
}

// ====== Operador-PDV ======

export interface CreateOperadorPdvDto {
  operadorId: string;
  puntoVentaId: string;
  enabled?: boolean;
}

export interface UpdateOperadorPdvDto {
  operadorId?: string;
  puntoVentaId?: string;
  enabled?: boolean;
}
