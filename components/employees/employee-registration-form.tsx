"use client";
import { format, set } from "date-fns";
import { useState, useEffect, use, useTransition } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon, Upload, X } from "lucide-react";
import { z } from "zod";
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
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { zodResolver } from "@hookform/resolvers/zod";
import { schemaRac } from "@/app/personal/registrar/schemas/schemaRac";
import { registerEmployee } from "@/app/personal/registrar/actions/registerEmployeesActions";
import { toast } from "sonner";
import {
  AcademyLevel,
  ApiResponse,
  Cargo,
  Grado,
  Municipality,
  Nomina,
  OrganismosAds,
  Parish,
  States,
  Status,
  UbicacionAdministrativa,
  UbicacionFisica,
} from "@/app/types/types";
import {
  getAcademyLevel,
  getCargo,
  getCargoEspecifico,
  getGrado,
  getNomina,
  getOrganismosAds,
  getStates,
  getStatus,
  getUbicacionAdministrativa,
  getUbicacionFisica,
} from "@/app/api/getInfoRac";
interface EmployeeRegistrationProps {
  onSuccess?: () => void;
}

export function EmployeeRegistration({ onSuccess }: EmployeeRegistrationProps) {
  const [step, setStep] = useState(1);
  const [photoPreview, setPhotoPreview] = useState<string | null | undefined>(
    null
  );
  const [academyLevel, setAcademyLevel] = useState<ApiResponse<AcademyLevel[]>>(
    {
      status: "",
      message: "",
      data: [],
    }
  );
  const [states, setStates] = useState<ApiResponse<States[]>>({
    status: "",
    message: "",
    data: [],
  });

  const [municipalitys, setMunicipalitys] = useState<
    ApiResponse<Municipality[]>
  >({
    status: "",
    message: "",
    data: [],
  });
  const [parish, setParish] = useState<ApiResponse<Parish[]>>({
    status: "",
    message: "",
    data: [],
  });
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

  const [organismosAdscritos, setOrganismosAdscritos] = useState<
    ApiResponse<OrganismosAds[]>
  >({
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
        organismosAdscritos,
        academyLevel,
        states,
        denominacionCargoEspecifico,
        denominacionCargo,
        tipoNomina,
        ubicacionAdministrativa,
        ubicacionFisica,
        grado,
      ] = await Promise.all([
        getOrganismosAds(),
        getAcademyLevel(),
        getStates(),
        getCargoEspecifico(),
        getCargo(),
        getNomina(),
        getUbicacionAdministrativa(),
        getUbicacionFisica(),
        getGrado(),
      ]);

      setOrganismosAdscritos(organismosAdscritos);
      setAcademyLevel(academyLevel);
      setStates(states);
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
    resolver: zodResolver(schemaRac),
    defaultValues: {
      cedulaidentidad: "",
      sexoid: 1,
      nombres: "",
      apellidos: "",
      estadoid: 0,
      municipioid: 0,
      parroquiaid: 0,
      n_contrato: "",
      nivelAcademico: 0,
      direccionExacta: "",
      fecha_nacimiento: new Date(),
      fechaingresoorganismo: new Date(),
      fechaingresoapn: new Date(),
      file: null,
      DatosCargo: {
        gradoid: 0,
        codigo: "",
        observaciones: "",
        denominacioncargoespecificoid: 0,
        denominacioncargoid: 0,
        tiponominaid: 0,
        OrganismoAdscritoid: 0,
        ubicacionadministrativaid: 0,
        ubicacionfisicaid: 0,
      },
    },
  });
  const handleRemovePhoto = () => {
    setPhotoPreview(null);
    form.setValue("file", null);
  };

  const getMunicipalitys = async (id: number) => {
    const responseMunicipalitys = await fetch(
      `${process.env.NEXT_PUBLIC_DJANGO_API_URL}direccion/municipios/${id}/`
    );
    const getMunicipalitys = await responseMunicipalitys.json();
    setMunicipalitys(getMunicipalitys);
  };

  const getParish = async (id: number) => {
    const responseParish = await fetch(
      `${process.env.NEXT_PUBLIC_DJANGO_API_URL}direccion/parroquias/${id}/`
    );
    const getParish = await responseParish.json();
    setParish(getParish);
  };
  const onSubmit = (data: z.infer<typeof schemaRac>) => {
    startTransition(async () => {
      const response = await registerEmployee(data);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    });
  };
  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle>Registrar Nuevo Empleado</CardTitle>
        <CardDescription>
          Paso {step} de 2 - El código asignará automáticamente cargo y
          ubicación
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-6">
              {step === 1 ? (
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <FormField
                      control={form.control}
                      name="DatosCargo.codigo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Codigo</FormLabel>
                          <FormControl>
                            <Input placeholder="000" {...field} />
                          </FormControl>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="border rounded-lg p-4 space-y-3">
                    <Label>Foto del Empleado</Label>
                    {photoPreview ? (
                      <div className="relative w-full h-40">
                        <img
                          src={photoPreview || "/placeholder.svg"}
                          alt="Preview"
                          className="w-full h-full object-contain rounded-lg"
                        />
                        <Button
                          onClick={handleRemovePhoto}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                        <FormField
                          control={form.control}
                          name="file"
                          render={({
                            field: { value, onChange, ...fieldProps },
                          }) => (
                            <FormItem className="w-full h-full text-center flex flex-col justify-center items-center">
                              <Upload className="h-8 w-8 text-gray-400" />
                              <FormLabel className="text-center p-1.5 bg-gray-300 text-black rounded-2xl animate-bounce cursor-pointer">
                                Haz clic aqui para seleccionar foto
                              </FormLabel>
                              <FormControl>
                                <Input
                                  {...fieldProps}
                                  type="file"
                                  accept=".pdf,.png,.jpeg,.jpg"
                                  className="hidden"
                                  onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    onChange(file);
                                    if (file) {
                                      setPhotoPreview(
                                        URL.createObjectURL(file)
                                      );
                                    } else {
                                      setPhotoPreview("/placeholder.svg");
                                    }
                                  }}
                                />
                              </FormControl>
                              <FormDescription>
                                PNG, JPG hasta 5MB
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <FormField
                        control={form.control}
                        name="cedulaidentidad"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cedula de identidad *</FormLabel>
                            <FormControl>
                              <Input placeholder="000000000" {...field} />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="sexoid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Sexo *</FormLabel>
                          <Select
                            onValueChange={(values) => {
                              field.onChange(Number.parseInt(values));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={"Seleccione un Genero"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">Masculino</SelectItem>
                              <SelectItem value="2">Femenino</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="nombres"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre *</FormLabel>
                          <FormControl>
                            <Input placeholder="Juan Bernardo" {...field} />
                          </FormControl>
                          <FormDescription>
                            Este Nombre Sera Publico
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="apellidos"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Apellidos *</FormLabel>
                          <FormControl>
                            <Input placeholder="Perez Gutierrez" {...field} />
                          </FormControl>
                          <FormDescription>
                            Este Apellido Sera Publico
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="estadoid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Estado</FormLabel>
                          <Select
                            onValueChange={(value) => {
                              field.onChange(Number.parseInt(value));
                              getMunicipalitys(Number.parseInt(value));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={"Seleccione un Estado"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {states.data.map((state, i) => (
                                <SelectItem
                                  key={i}
                                  value={`${state.id}`}
                                  onClick={() => getMunicipalitys(state.id)}
                                >
                                  {state.estado}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Esta Informacion Sera Publica
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="municipioid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Municpio</FormLabel>
                          <Select
                            onValueChange={(value) => {
                              field.onChange(Number.parseInt(value));
                              getParish(Number.parseInt(value));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={"Seleccione un Municpio"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {municipalitys.data.map((municipality, i) => (
                                <SelectItem
                                  key={i}
                                  value={`${municipality.id}`}
                                >
                                  {municipality.municipio}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Esta Informacion Sera Publica
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="parroquiaid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Parroquia</FormLabel>
                          <Select
                            onValueChange={(values) => {
                              field.onChange(Number.parseInt(values));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={"Seleccione una Parroquia"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {parish.data.map((parish, i) => (
                                <SelectItem key={i} value={`${parish.id}`}>
                                  {parish.parroquia}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Esta Informacion Sera Publica
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="n_contrato"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Numero de Contrato *</FormLabel>
                          <FormControl>
                            <Input placeholder="CTR-2024-001" {...field} />
                          </FormControl>
                          <FormDescription>Esto Sera Privado</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="direccionExacta"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Direccion Detallada *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Calle Principal 123, Apartamento 4B, Entre calles 5 y 6"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>Esto Sera Privado</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="DatosCargo.gradoid"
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
                                <SelectValue
                                  placeholder={"Seleccione un Grado"}
                                />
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
                    <FormField
                      control={form.control}
                      name="nivelAcademico"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Nivel Academico</FormLabel>
                          <Select
                            onValueChange={(values) => {
                              field.onChange(Number.parseInt(values));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={"Seleccione un Nivel Academico"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {academyLevel.data.map((nivel, i) => (
                                <SelectItem key={i} value={`${nivel.id}`}>
                                  {nivel.nivelacademico}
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
                      name="fechaingresoorganismo"
                      render={({ field }) => (
                        <FormItem className="flex flex-col  grow shrink basis-40">
                          <FormLabel>
                            {" "}
                            Fecha de Ingreso al Organismo *
                          </FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className="font-light"
                                >
                                  {field.value ? (
                                    format(field.value, "yyyy-MM-dd")
                                  ) : (
                                    <span>Selecciona una fecha</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                selected={
                                  field.value
                                    ? new Date(field.value)
                                    : undefined
                                }
                                mode="single"
                                onSelect={(date) => field.onChange(date)}
                                disabled={(date: Date) =>
                                  date > new Date() ||
                                  date < new Date("1900-01-01")
                                }
                                captionLayout="dropdown"
                              />
                            </PopoverContent>
                          </Popover>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fecha_nacimiento"
                      render={({ field }) => (
                        <FormItem className="flex flex-col  grow shrink basis-40">
                          <FormLabel> Fecha de Nacimiento *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className="font-light"
                                >
                                  {field.value ? (
                                    format(field.value, "yyyy-MM-dd")
                                  ) : (
                                    <span>Selecciona una fecha</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                selected={
                                  field.value
                                    ? new Date(field.value)
                                    : undefined
                                }
                                mode="single"
                                onSelect={(date) => field.onChange(date)}
                                disabled={(date: Date) =>
                                  date > new Date() ||
                                  date < new Date("1900-01-01")
                                }
                                captionLayout="dropdown"
                              />
                            </PopoverContent>
                          </Popover>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="fechaingresoapn"
                    render={({ field }) => (
                      <FormItem className="flex flex-col  grow shrink basis-40">
                        <FormLabel> Fecha de Ingreso al APN *</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className="font-light"
                              >
                                {field.value ? (
                                  format(field.value, "yyyy-MM-dd")
                                ) : (
                                  <span>Selecciona una fecha</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              onSelect={field.onChange}
                              disabled={(date: Date) =>
                                date > new Date() ||
                                date < new Date("1900-01-01")
                              }
                              captionLayout="dropdown"
                            />
                          </PopoverContent>
                        </Popover>

                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ) : (
                <></>
              )}

              {/* Step 2: Additional Info */}
              {step === 2 ? (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="DatosCargo.denominacioncargoespecificoid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>
                            Denominacion De Cargo Especifico
                          </FormLabel>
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
                      name="DatosCargo.denominacioncargoid"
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
                                  placeholder={
                                    "Seleccione una Denominacion De Cargo"
                                  }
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
                      name="DatosCargo.tiponominaid"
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
                      name="DatosCargo.OrganismoAdscritoid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Organismo Adscrito</FormLabel>
                          <Select
                            onValueChange={(values) => {
                              field.onChange(Number.parseInt(values));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={
                                    "Seleccione un Organismo Adscrito"
                                  }
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {organismosAdscritos.data.map((organos, i) => (
                                <SelectItem key={i} value={`${organos.id}`}>
                                  {organos.Organismoadscrito}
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
                      name="DatosCargo.ubicacionadministrativaid"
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
                              {ubicacionAdministrativa.data.map(
                                (ubicacion, i) => (
                                  <SelectItem key={i} value={`${ubicacion.id}`}>
                                    {ubicacion.ubicacionadministrativa}
                                  </SelectItem>
                                )
                              )}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="DatosCargo.ubicacionfisicaid"
                      render={({ field }) => (
                        <FormItem className=" ">
                          <FormLabel>Ubicacion Fisica</FormLabel>
                          <Select
                            onValueChange={(values) => {
                              field.onChange(Number.parseInt(values));
                            }}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full truncate">
                                <SelectValue
                                  placeholder={
                                    "Seleccione una Ubicacion Fisica"
                                  }
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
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
                  <div className="space-y-4">
                    <div>
                      <FormField
                        control={form.control}
                        name="DatosCargo.observaciones"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Observaciones *</FormLabel>
                            <FormControl>
                              <Textarea
                                id="observaciones"
                                placeholder="Notas adicionales..."
                                value={field.value}
                                onChange={field.onChange}
                                className="mt-1"
                                rows={4}
                              />
                            </FormControl>
                            <FormDescription>Esto Sera Privado</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-3">
                        Resumen del Registro
                      </h4>
                      <div className="space-y-2 text-sm text-blue-800">
                        <p>
                          <strong>Código:</strong>{" "}
                          {form.watch("DatosCargo.codigo")}
                        </p>
                        <p>
                          <strong>Empleado:</strong> {form.watch("nombres")}{" "}
                          {form.watch("apellidos")}
                        </p>
                        <p>
                          <strong>Cédula:</strong>{" "}
                          {form.watch("cedulaidentidad")}
                        </p>
                        <p>
                          <strong>Ubicación:</strong>{" "}
                          {
                            states.data.find(
                              (state) => state.id === form.watch("estadoid")
                            )?.estado
                          }
                          ,{" "}
                          {
                            municipalitys.data.find(
                              (municipality) =>
                                municipality.id === form.watch("municipioid")
                            )?.municipio
                          }
                          ,{" "}
                          {
                            parish.data.find(
                              (parish) =>
                                parish.id === form.watch("parroquiaid")
                            )?.parroquia
                          }
                        </p>
                        <p>
                          <strong>Dirección:</strong>{" "}
                          {form.watch("direccionExacta")}
                        </p>
                        <p>
                          <strong>Contrato:</strong> {form.watch("n_contrato")}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <></>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 justify-end pt-4">
                {step > 1 && (
                  <Button variant="outline" onClick={() => setStep(step - 1)}>
                    Anterior
                  </Button>
                )}
                {step < 2 ? (
                  <span
                    className={`cursor-pointer ${buttonVariants({
                      variant: "default",
                    })}`}
                    onClick={() => setStep(step + 1)}
                  >
                    Siguiente
                  </span>
                ) : (
                  <Button disabled={isPending}>
                    {isPending ? "Registrando..." : "Registrar Empleado"}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
