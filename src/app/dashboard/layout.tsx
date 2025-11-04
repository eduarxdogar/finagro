import PrincipalBar from "@/shared/components/admin-layout/PrincipalBar";
import Sidebar from "@/shared/components/admin-layout/Sidebar";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {


return <div className="flex flex-row">
    <Sidebar></Sidebar>
    <PrincipalBar></PrincipalBar>
    </div>

}


