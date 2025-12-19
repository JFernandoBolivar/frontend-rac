import z from "zod";

export const schemaCode = z.object({
  codigo: z.string(),
  denominacioncargoespecificoid: z.number(),
  denominacioncargoid: z.number(),
  tiponominaid: z.number(),
  ubicacionadministrativaid: z.number(),
  ubicacionfisicaid: z.number(),
  gradoid: z.number().optional(),
  observaciones: z.string().optional(),
});
