"use server";

import z from "zod";
import { schemaCode } from "../schemas/schemaCode";
import { ApiResponse } from "@/app/types/types";

export async function createCodeAction(values: z.infer<typeof schemaCode>) {
  try {
    const { success, error } = schemaCode.safeParse(values);
    console.log(values);
    if (!success) {
      return {
        success: false,
        message: error.message,
      };
    }
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DJANGO_API_URL}empleados-codigo/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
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
      message: "Ocurrio un error Inesperado",
    };
  }
}
