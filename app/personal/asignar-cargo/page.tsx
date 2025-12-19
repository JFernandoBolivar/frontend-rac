import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { CargoAssignment } from "@/components/employees/cargo-assignment-form"

export default function AsignarCargoPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            <CargoAssignment />
          </div>
        </main>
      </div>
    </div>
  )
}
