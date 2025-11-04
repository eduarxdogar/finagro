import React from "react";
import DashboardLayout from "../components/DashboardLayaut";

import PrincipalBar from '../shared/components/admin-layout/PrincipalBar';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <PrincipalBar />
    </main>
  );
}

// export default function DashboardPage() {
//   return (
//     <DashboardLayout>
//       <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
//       <div className="bg-white p-6 rounded-lg shadow">
//         <p className="text-gray-500 text-sm text-center">
//           Aquí irá el contenido principal del Dashboard (gráficos, tablas, etc.)
//         </p>
//       </div>
//     </DashboardLayout>
//   );
// }
