"use client";

import { useListagens } from "../hooks/useListagens";
import { ListagensLayout } from "../layouts/ListagensLayout";
import { ProtectedRoute } from "../routes/ProtectedRoute";

export default function Page() {
    const listagem = useListagens("visitas");
    return <ProtectedRoute><ListagensLayout {...listagem} /></ProtectedRoute>;
}