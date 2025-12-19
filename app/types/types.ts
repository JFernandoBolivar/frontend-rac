export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export type AcademyLevel = {
  id: number;
  nivelacademico: string;
};
export interface Municipality {
  id: number;
  municipio: string;
  estadoid: number;
}
export interface Parish {
  id: number;
  municipioid: string;
  parroquia: string;
  estadoid: number;
  municipio: string;
}

export type Cargo = {
  id: number;
  cargo: string;
};

export type Nomina = {
  id: number;
  nomina: string;
};

export type OrganismosAds = {
  id: number;
  Organismoadscrito: string;
};

export type UbicacionFisica = {
  id: number;
  ubicacionfisica: string;
};

export type UbicacionAdministrativa = {
  id: number;
  ubicacionadministrativa: string;
};

export type Grado = {
  id: number;
  grado: string;
};

export type Status = {
  id: number;
  estatus: string;
};
export interface States {
  id: number;
  estado: string;
}
export interface TypePerson {
  tipo_personal: string;
  id: number;
}
export interface Code {
  codigo: string;
  denominacion_cargo: string;
  denominacion_cargo_especifico: string;
  estatus: string;
  grado: string;
  tipo_nomina: string;
  OrganismoAdscrito: string;
  ubicacion_administrativa: string;
  ubicacion_fisica: string;
  observaciones: string;
  fecha_actualizacion: string;
}
export interface EmployeeCargoHistory {
  empleado_cedula: string;
  puesto_codigo: string;
  fecha_movimiento: string;
  modificado_por_usuario: string;
  prev_cargo_especifico: string;
  prev_cargo_general: string;
  prev_nomina: string;
  prev_grado: string;
  prev_ubicacion_admin: string;
  prev_ubicacion_fisica: string;
  prev_estatus: string;
  new_cargo_especifico: string;
  new_cargo_general: string;
  new_nomina: string;
  new_grado: string;
  new_ubicacion_admin: string;
  new_ubicacion_fisica: string;
  new_estatus: string;
  motivo_movimiento: string;
}

export interface ErrorFetch {
  status: "Error";
  message: string;
}
export interface CodeList {
  id: number;
  codigo: string;
  gradoid: Grado | null;
  observaciones: string | null;
  fecha_actualizacion: string | Date;
  OrganismoAdscritoid: OrganismosAds;
  denominacioncargoespecificoid: Cargo;
  denominacioncargoid: Cargo;
  tiponominaid: Nomina;
  ubicacionadministrativaid: UbicacionAdministrativa;
  ubicacionfisicaid: UbicacionFisica;
  estatusid: Status;
}
export interface ReportTypePerson {
  tipo_personal: string;
  count: number;
}
export interface ReportTypeNomina {
  tiponominaid__nomina: string;
  count: number;
}
