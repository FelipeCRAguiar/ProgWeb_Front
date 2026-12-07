"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function PrivadoLayout({children}:{children: ReactNode}){
  const { token, isLoadingAuth}= useAuth();
  const router = useRouter();
  useEffect(()=>{
    if (!isLoadingAuth && !token) {
      router.replace("/login");
    }
  }, [isLoadingAuth, token, router]);
  if(isLoadingAuth || !token) {
    return null;
  }
  return <div data-hide-footer>{children}</div>;
}