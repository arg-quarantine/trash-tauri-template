import { Outlet } from "react-router";

export default function MainLayout() {
    return (
        <main className="h-screen p-3 overflow-auto">
            <Outlet />
        </main>
    )
}