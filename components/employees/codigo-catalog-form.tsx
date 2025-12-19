"use client";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  getAcademyLevel,
  getCargo,
  getCargoEspecifico,
  getGrado,
  getNomina,
  getStates,
  getStatus,
  getUbicacionAdministrativa,
  getUbicacionFisica,
} from "@/app/api/getInfoRac";
import {
  ApiResponse,
  Cargo,
  Grado,
  Nomina,
  Status,
  UbicacionAdministrativa,
  UbicacionFisica,
} from "@/app/types/types";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schemaCode } from "@/app/personal/asignar-codigo/schemas/schemaCode";
import z, { boolean } from "zod";
import { toast } from "sonner";
import { createCodeAction } from "@/app/personal/asignar-codigo/actions/createCode";
import { Spinner } from "../ui/spinner";

interface CodigoCatalogFormProps {
  onSuccess?: (bool: boolean) => true | false;
}

export function CodigoCatalogForm({ onSuccess }: CodigoCatalogFormProps) {
  const [cargoEspecifico, setCargoEspecifico] = useState<ApiResponse<Cargo[]>>({
    status: "",
    message: "",
    data: [],
  });
  const [cargo, setCargo] = useState<ApiResponse<Cargo[]>>({
    status: "",
    message: "",
    data: [],
  });
  const [nomina, setNomina] = useState<ApiResponse<Nomina[]>>({
    status: "",
    message: "",
    data: [],
  });

  const [ubicacionFisica, setUbicacionFisica] = useState<
    ApiResponse<UbicacionFisica[]>
  >({
    status: "",
    message: "",
    data: [],
  });
  const [ubicacionAdministrativa, setUbicacionAdministrativa] = useState<
    ApiResponse<UbicacionAdministrativa[]>
  >({
    status: "",
    message: "",
    data: [],
  });

  const [grado, setGrado] = useState<ApiResponse<Grado[]>>({
    status: "",
    message: "",
    data: [],
  });
  const [status, setStatus] = useState<ApiResponse<Status[]>>({
    status: "",
    message: "",
    data: [],
  });
  const [isPending, startTransition] = useTransition();
  useEffect(() => {
    const loadData = async () => {
      const [
        denominacionCargoEspecifico,
        denominacionCargo,
        tipoNomina,
        ubicacionAdministrativa,
        ubicacionFisica,
        grado,
        status,
      ] = await Promise.all([
        getCargoEspecifico(),
        getCargo(),
        getNomina(),
        getUbicacionAdministrativa(),
        getUbicacionFisica(),
        getGrado(),
        getStatus(),
      ]);
      setCargoEspecifico(denominacionCargoEspecifico);
      setCargo(denominacionCargo);
      setNomina(tipoNomina);
      setUbicacionAdministrativa(ubicacionAdministrativa);
      setUbicacionFisica(ubicacionFisica);
      setGrado(grado);
      setStatus(status);
    };
    loadData();
  }, []);

  const form = useForm({
    resolver: zodResolver(schemaCode),
    defaultValues: {
      codigo: "",
      denominacioncargoespecificoid: 0,
      denominacioncargoid: 0,
      tiponominaid: 0,
      ubicacionadministrativaid: 0,
      ubicacionfisicaid: 0,
      gradoid: 0,
      observaciones: "",
    },
  });
  async function onSubmit(data: z.infer<typeof schemaCode>) {
    startTransition(async () => {
      try {
        const response = await createCodeAction(data);
        if (response.success) {
          toast.success(response.message);
          onSuccess?.(true);
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        console.log(error);
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registrar Código de Posición</CardTitle>
        <CardDescription>
          Ingrese los datos del nuevo código y sus atributos asociados
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2 grid grid-cols-2 items-center gap-6">
              <FormField
                control={form.control}
                name="codigo"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel>Codigo</FormLabel>
                    <FormControl>
                      <Input placeholder="000" {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="denominacioncargoespecificoid"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Denominacion De Cargo Especifico</FormLabel>
                    <Select
                      onValueChange={(values) => {
                        field.onChange(Number.parseInt(values));
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full truncate">
                          <SelectValue
                            placeholder={
                              "Seleccione una Denominacion De Cargo Especifico"
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {cargoEspecifico.data.map((cargo, i) => (
                          <SelectItem key={i} value={`${cargo.id}`}>
                            {cargo.cargo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="denominacioncargoid"
                render={({ field }) => (
                  <FormItem className=" ">
                    <FormLabel>Denominacion De Cargo</FormLabel>
                    <Select
                      onValueChange={(values) => {
                        field.onChange(Number.parseInt(values));
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full truncate">
                          <SelectValue
                            placeholder={"Seleccione una Denominacion De Cargo"}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {cargo.data.map((cargo, i) => (
                          <SelectItem key={i} value={`${cargo.id}`}>
                            {cargo.cargo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tiponominaid"
                render={({ field }) => (
                  <FormItem className=" ">
                    <FormLabel>Tipo de Nomina</FormLabel>
                    <Select
                      onValueChange={(values) => {
                        field.onChange(Number.parseInt(values));
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full truncate">
                          <SelectValue
                            placeholder={"Seleccione un Tipo de Nomina"}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {nomina.data.map((nomina, i) => (
                          <SelectItem key={i} value={`${nomina.id}`}>
                            {nomina.nomina}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gradoid"
                render={({ field }) => (
                  <FormItem className=" ">
                    <FormLabel>Grado</FormLabel>
                    <Select
                      onValueChange={(values) => {
                        field.onChange(Number.parseInt(values));
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full truncate">
                          <SelectValue placeholder={"Seleccione un Grado"} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {grado.data.map((grado, i) => (
                          <SelectItem key={i} value={`${grado.id}`}>
                            {grado.grado}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Ubicación Física */}
              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="ubicacionadministrativaid"
                  render={({ field }) => (
                    <FormItem className=" ">
                      <FormLabel>Ubicacion Administrativa</FormLabel>
                      <Select
                        onValueChange={(values) => {
                          field.onChange(Number.parseInt(values));
                        }}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full truncate">
                            <SelectValue
                              placeholder={
                                "Seleccione una Ubicacion Administrativa"
                              }
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ubicacionAdministrativa.data.map((ubicacion, i) => (
                            <SelectItem key={i} value={`${ubicacion.id}`}>
                              {ubicacion.ubicacionadministrativa}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Ubicación Administrativa */}
              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="ubicacionfisicaid"
                  render={({ field }) => (
                    <FormItem className=" w-full">
                      <FormLabel>Ubicacion Fisica</FormLabel>
                      <Select
                        onValueChange={(values) => {
                          field.onChange(Number.parseInt(values));
                        }}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full truncate">
                            <SelectValue
                              placeholder={"Seleccione una Ubicacion Fisica"}
                              className="w-full"
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="w-full">
                          {ubicacionFisica.data.map((ubicacion, i) => (
                            <SelectItem key={i} value={`${ubicacion.id}`}>
                              {ubicacion.ubicacionfisica}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="space-y-2">
              <FormField
                control={form.control}
                name="observaciones"
                render={({ field }) => (
                  <FormItem className="text-center">
                    <FormLabel className="text-center m-auto">
                      Observaciones *
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        id="observaciones"
                        placeholder="Notas adicionales..."
                        value={field.value}
                        onChange={field.onChange}
                        className="mt-1 text-center"
                        rows={4}
                      />
                    </FormControl>
                    <FormDescription>Esto Sera Publico</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 justify-end">
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Spinner />
                    Creando Nuevo Codigo...
                  </>
                ) : (
                  "Crear Nuevo Codigo"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
