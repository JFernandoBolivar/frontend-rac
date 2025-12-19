"use server";
import z from "zod";
import { schemaRac } from "../schemas/schemaRac";
import { ApiResponse } from "@/app/types/types";

export async function registerEmployee(values: z.infer<typeof schemaRac>) {
  try {
    const { success, error } = schemaRac.safeParse(values);
    const { file, ...data } = values;

    if (!success) {
      return {
        success: false,
        message: "Error En Los Campos De Registros",
      };
    }
    console.log({ ...data, profile: file?.name });
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DJANGO_API_URL}employees/register/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, profile: file?.name }),
      }
    );
    const message: ApiResponse<string> = await response.json();
    if (!response.ok) {
      return {
        success: false,
        message: message.message,
      };
    }
    return {
      success: true,
      message: message.message,
    };
  } catch {
    return {
      success: false,
      message: "Ocurrio un error",
    };
  }
}
