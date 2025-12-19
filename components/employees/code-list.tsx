"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ApiResponse, CodeList, ErrorFetch } from "@/app/types/types";
import { getCodeList } from "@/app/api/getInfoRac";
import { formatDate } from "date-fns";
import { ScrollArea } from "../ui/scroll-area";

export function CodeListPage() {
  const [codeList, setCodeList] = useState<
    ApiResponse<CodeList[] | ErrorFetch>
  >({
    status: "",
    message: "",
    data: [],
  });
  const loadData = async () => {
    const codeList = await getCodeList();
    if (Array.isArray(codeList)) {
      setCodeList(codeList);
    }
    setCodeList(codeList);
  };

  useEffect(() => {
    const load = async () => {
      await loadData();
    };
    load();
  }, []);
  return (
    <>
      <Card>
        <CardContent>
          <CardHeader>
            <CardTitle>Listado De Cargos</CardTitle>
            <CardDescription>
              Listado Detallado De Cargos Registrados En El Sistema
            </CardDescription>
          </CardHeader>
          <Table className="mt-6">
            <TableHeader className="bg-gray-100 ">
              <TableRow>
                <TableHead>Codigo</TableHead>
                <TableHead>Grado</TableHead>
                <TableHead>Tipo De Nomina</TableHead>
                <TableHead>Denominacion De Cargo Especifico</TableHead>
                <TableHead>Denominacion De Cargo</TableHead>
                <TableHead>Ubicacion Administrativa</TableHead>
                <TableHead>Ubicacion fisica</TableHead>
                <TableHead>Estatus</TableHead>
                <TableHead>Organismo Adscrito</TableHead>
                <TableHead>Fecha de Actualizacion</TableHead>
                <TableHead>Observaciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.isArray(codeList.data)
                ? codeList.data.map((code, i) => (
                    <TableRow key={i}>
                      <TableCell>{code.codigo}</TableCell>

                      <TableCell
                        className={`${code.gradoid ? "" : "text-gray-400"}`}
                      >
                        {code.gradoid?.grado ? code.gradoid.grado : "N/A"}
                      </TableCell>
                      <TableCell>{code.tiponominaid.nomina}</TableCell>
                      <TableCell>
                        {code.denominacioncargoespecificoid.cargo}
                      </TableCell>
                      <TableCell>{code.denominacioncargoid.cargo}</TableCell>
                      <TableCell>
                        {code.ubicacionadministrativaid.ubicacionadministrativa}
                      </TableCell>
                      <TableCell>
                        {code.ubicacionfisicaid.ubicacionfisica}
                      </TableCell>
                      <TableCell>{code.estatusid.estatus}</TableCell>
                      <TableCell
                        className={`${
                          code.OrganismoAdscritoid ? "" : "text-gray-400"
                        }`}
                      >
                        {code.OrganismoAdscritoid.Organismoadscrito
                          ? code.OrganismoAdscritoid.Organismoadscrito
                          : "N/A"}
                      </TableCell>
                      <TableCell>
                        {formatDate(code.fecha_actualizacion, "dd/MM/yyyy")}
                      </TableCell>
                      <TableCell
                        className={`${
                          code.observaciones ? "" : "text-gray-400"
                        }`}
                      >
                        {code.observaciones ? code.observaciones : "N/A"}
                      </TableCell>
                    </TableRow>
                  ))
                : "NO HAY CODIGOS"}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
