"use client";

import {
  Users,
  Users2,
  ArrowRightLeft,
  BarChart3,
  UserPlus,
  Badge,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const menuItems = [
    { icon: Users, label: "Personal Activo", href: "/personal" },
    {
      icon: UserPlus,
      label: "Registrar Empleado",
      href: "/personal/registrar",
    },
    {
      icon: Badge,
      label: "Crear Nuevo Código",
      href: "/personal/asignar-codigo",
    },
    { icon: ArrowRightLeft, label: "Movimientos", href: "/movimientos" },
    { icon: Users2, label: "Familiares", href: "/familiares" },
    { icon: BarChart3, label: "Reportes", href: "/reportes" },
  ];

  return (
    <aside className="w-64 border-r border-border ">
      <div className="flex h-16 items-center border-b border-border px-6">
        <h2 className="text-lg font-bold text-black">RAC</h2>
      </div>
      <nav className="space-y-2 p-4">
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant="ghost"
              className="w-full justify-start text-black hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
