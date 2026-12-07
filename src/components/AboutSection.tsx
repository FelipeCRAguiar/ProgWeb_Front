"use client";

import { useEffect, useState } from "react";
import About from "@/components/About";
import {
  cardsBaseImpacto,
  fetchImpactMetricsFromApi,
  type MetricaImpacto,
} from "@/services/AboutService";

export default function AboutSection(){
  const [metrics, setMetrics]= useState<MetricaImpacto[]>(cardsBaseImpacto);
  useEffect(()=>{
    let ativo = true;
    fetchImpactMetricsFromApi().then((data)=>{
      if (ativo) {
        setMetrics(data);
      }
    });
    return ()=>{
      ativo = false;
    };
  }, []);
  return <About metrics={metrics}/>;
}