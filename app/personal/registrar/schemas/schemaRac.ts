import z from "zod";
import { format } from "date-fns";
const dataCargo = z.object({
  codigo: z.string().optional(),
  denominacioncargoespecificoid: z.number(),
  denominacioncargoid: z.number(),
  tiponominaid: z.number(),
  OrganismoAdscritoid: z.number().optional(),
  ubicacionadministrativaid: z.number(),
  ubicacionfisicaid: z.number(),
  gradoid: z.number().optional(),
  observaciones: z.string().optional(),
});
export const schemaRac = z.object({
  cedulaidentidad: z.string(),
  sexoid: z.number(),
  nombres: z.string(),
  apellidos: z.string(),
  estadoid: z.number(),
  municipioid: z.number(),
  parroquiaid: z.number(),
  n_contrato: z.string(),
  direccionExacta: z.string(),
  fechaingresoorganismo: z.date(),
  fechaingresoapn: z.date(),
  fecha_nacimiento: z.date(),
  nivelAcademico: z.number(),
  DatosCargo: dataCargo,
  file: z.instanceof(File).nullable(),
  // file: z
  //   .any()
  //   .transform((val) => {
  //     if (typeof window !== "undefined" && val instanceof FileList) {
  //       return val.length > 0 ? val[0] : null;
  //     }
  //     return val || null;
  //   })
  //   .superRefine((file, ctx) => {
  //     if (!file) {
  //       ctx.addIssue({
  //         code: z.ZodIssueCode.custom,
  //         message: "Debe subir un archivo",
  //         path: ["file"],
  //       });
  //       return;
  //     }

  //     if (file instanceof File) {
  //       if (file.size > 50 * 1024 * 1024) {
  //         ctx.addIssue({
  //           code: z.ZodIssueCode.custom,
  //           message: "Sobre pasa el limite permitido (50mb)",
  //           path: ["file"],
  //         });
  //       }
  //       const validTypes = ["image/jpeg", "image/png"];
  //       if (!validTypes.includes(file.type)) {
  //         ctx.addIssue({
  //           code: z.ZodIssueCode.custom,
  //           message: "Solo se aceptan JPEG o PNG",
  //           path: ["file"],
  //         });
  //       }
  //     }
  //   }),
});

export const schemaEmployeeEdit = z.object({
  nombres: z.string(),
  apellidos: z.string(),
  sexoid: z.number(),
  estadoid: z.number(),
  municipioid: z.number(),
  nivelAcademico: z.number(),
  parroquiaid: z.number(),
  direccionExacta: z.string(),
  fecha_nacimiento: z
    .date()
    .or(z.string())
    .transform((v) => String(format(v, "yyyy-MM-dd"))),
});
