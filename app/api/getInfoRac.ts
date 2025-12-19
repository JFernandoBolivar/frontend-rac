import { Employee } from "@/lib/types/employee";
import {
  AcademyLevel,
  ApiResponse,
  Cargo,
  Code,
  CodeList,
  EmployeeCargoHistory,
  ErrorFetch,
  Grado,
  Municipality,
  Nomina,
  OrganismosAds,
  Parish,
  ReportTypeNomina,
  ReportTypePerson,
  States,
  Status,
  UbicacionAdministrativa,
  UbicacionFisica,
} from "../types/types";

export const getAcademyLevel = async (): Promise<
  ApiResponse<AcademyLevel[]>
> => {
  const academyLevel = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-nivel-academico`
  );
  const responseAcademyLevel: ApiResponse<AcademyLevel[]> =
    await academyLevel.json();

  return responseAcademyLevel;
};
export const getStatus = async (): Promise<ApiResponse<Status[]>> => {
  const status = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-estatus/`
  );
  const responseStatus: ApiResponse<Status[]> = await status.json();
  return responseStatus;
};
export const getStatusNomina = async (): Promise<ApiResponse<Status[]>> => {
  const status = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}estatus-gestion/`
  );
  const responseStatus: ApiResponse<Status[]> = await status.json();
  return responseStatus;
};
export const getStatusEmployee = async (): Promise<ApiResponse<Status[]>> => {
  const statusEmployee = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}estatus/`
  );
  const responseStatusEmployee: ApiResponse<Status[]> =
    await statusEmployee.json();
  return responseStatusEmployee;
};
export const getGrado = async (): Promise<ApiResponse<Grado[]>> => {
  const grado = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-grado/`
  );
  const responseGrado: ApiResponse<Grado[]> = await grado.json();
  return responseGrado;
};
export const getUbicacionAdministrativa = async (): Promise<
  ApiResponse<UbicacionAdministrativa[]>
> => {
  const ubicacionAdministrativa = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-ubicacion-administrativa/`
  );
  const responseUbicacionAdministrativa: ApiResponse<
    UbicacionAdministrativa[]
  > = await ubicacionAdministrativa.json();
  return responseUbicacionAdministrativa;
};
export const getUbicacionFisica = async (): Promise<
  ApiResponse<UbicacionFisica[]>
> => {
  const ubicacionFisica = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-ubicacion-fisica/`
  );
  const responseUbicacionFisica: ApiResponse<UbicacionFisica[]> =
    await ubicacionFisica.json();
  return responseUbicacionFisica;
};
export const getOrganismosAds = async (): Promise<
  ApiResponse<OrganismosAds[]>
> => {
  const organismosAdscritos = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}organismos-adscritos/`
  );
  const responseOrganismosAdscritos: ApiResponse<OrganismosAds[]> =
    await organismosAdscritos.json();
  return responseOrganismosAdscritos;
};
export const getNomina = async (): Promise<ApiResponse<Nomina[]>> => {
  const nomina = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-tipo-nomina/`
  );
  const responseNomina: ApiResponse<Nomina[]> = await nomina.json();
  return responseNomina;
};
export const getCargo = async (): Promise<ApiResponse<Cargo[]>> => {
  const cargo = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-denominacion-cargo/`
  );
  const responseCargo: ApiResponse<Cargo[]> = await cargo.json();
  return responseCargo;
};
export const getCargoEspecifico = async (): Promise<ApiResponse<Cargo[]>> => {
  const cargoEspecifico = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-denominacion-cargo-especifico/`
  );
  const responseCargoEspecifico: ApiResponse<Cargo[]> =
    await cargoEspecifico.json();
  return responseCargoEspecifico;
};
export const getStates = async (): Promise<ApiResponse<States[]>> => {
  const states = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}direccion/estados/`
  );
  const responseStates: ApiResponse<States[]> = await states.json();
  return responseStates;
};
export const getMunicipalitys = async (
  id: number
): Promise<ApiResponse<Municipality[]>> => {
  const responseMunicipalitys = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}direccion/municipios/${id}/`
  );
  const getMunicipalitys: ApiResponse<Municipality[]> =
    await responseMunicipalitys.json();
  return getMunicipalitys;
};

export const getParish = async (id: number): Promise<ApiResponse<Parish[]>> => {
  const responseParish = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}direccion/parroquias/${id}/`
  );
  const getParish: ApiResponse<Parish[]> = await responseParish.json();
  return getParish;
};

export const getCodigo = async (): Promise<
  ApiResponse<Code[] | ErrorFetch>
> => {
  const responseCode = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}listar-codigos/`
  );
  const getCode: ApiResponse<Code[]> = await responseCode.json();
  return getCode;
};

export const getEmployeeById = async (
  id: string
): Promise<ApiResponse<Employee>> => {
  const responseEmployee = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}empleados-cedula/${id}/`
  );
  const getEmployee: ApiResponse<Employee> = await responseEmployee.json();
  return getEmployee;
};

export const getHistoryMoveEmploye = async (
  id: string
): Promise<ApiResponse<EmployeeCargoHistory[]>> => {
  const responseEmployee = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}historyEmployee/historial/${id}/`
  );
  const getEmployee: ApiResponse<EmployeeCargoHistory[]> =
    await responseEmployee.json();
  return getEmployee;
};

export const getCodeList = async (): Promise<
  ApiResponse<CodeList[] | ErrorFetch>
> => {
  const responseCodeList = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}codigos_lister/`
  );
  const getCodeList: ApiResponse<CodeList[]> = await responseCodeList.json();
  return getCodeList;
};

export const getReportTypePerson = async (): Promise<
  ApiResponse<ReportTypePerson[]>
> => {
  const responseReportTypePerson = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}reporte-personal/`
  );
  const getReportTypePerson: ApiResponse<ReportTypePerson[]> =
    await responseReportTypePerson.json();
  return getReportTypePerson;
};

export const getReportTypeNomina = async (): Promise<
  ApiResponse<ReportTypeNomina[]>
> => {
  const responseReportTypeNomina = await fetch(
    `${process.env.NEXT_PUBLIC_DJANGO_API_URL}reporte-nomia/`
  );
  const getReportTypeNomina: ApiResponse<ReportTypeNomina[]> =
    await responseReportTypeNomina.json();
  return getReportTypeNomina;
};
