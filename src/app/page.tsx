import Link from "next/link";
import { Card, Button } from "@/components/ui";

export default function HomePage() {
  const dashboards = [
    {
      title: "Reception",
      description: "Patient check-in and queue management",
      icon: "📋",
      href: "/reception",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Cashier",
      description: "Payment validation and processing",
      icon: "💳",
      href: "/cashier",
      color: "from-green-500 to-green-600",
    },
    {
      title: "Medical",
      description: "Medical attention and consultation",
      icon: "👨‍⚕️",
      href: "/medical",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          RLAPP
        </h1>
        <p className="text-xl text-gray-300">
          Healthcare Queue Management System
        </p>
      </div>

      {/* Dashboards Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 md:gap-8">
        {dashboards.map((dashboard) => (
          <Link key={dashboard.href} href={dashboard.href} className="group">
            <Card className="h-full p-0 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Header background */}
              <div
                className={`bg-linear-to-r ${dashboard.color} h-24 flex items-center justify-center group-hover:shadow-lg transition-shadow`}
              >
                <span className="text-6xl">{dashboard.icon}</span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {dashboard.title}
                </h2>
                <p className="text-gray-600 mb-4">{dashboard.description}</p>

                <div className="flex justify-end">
                  <Button
                    variant="primary"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Enter →
                  </Button>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Public Waiting Room Section */}
      <div className="mt-16 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Pantalla Pública
          </h2>
          <p className="text-gray-300">
            Monitoreo de colas en tiempo real para pacientes
          </p>
        </div>

        <Link href="/public">
          <Card className="p-8 bg-linear-to-r from-purple-600 to-pink-600 border-2 border-purple-400 hover:shadow-2xl transition-all hover:scale-105 cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Pantalla de Espera 📺
                </h3>
                <p className="text-purple-100 text-lg">
                  Ver estado de colas en tiempo real • Información pública para
                  pacientes
                </p>
              </div>
              <Button variant="primary" size="lg">
                Acceder →
              </Button>
            </div>
          </Card>
        </Link>
      </div>

      {/* Footer */}
      <div className="mt-16 text-center text-gray-400">
        <p className="text-sm">
          RLAPP v1.0.0 — Healthcare Queue Management System
        </p>
      </div>
    </main>
  );
}
