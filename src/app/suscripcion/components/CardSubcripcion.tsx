"use client"

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { DollarSign, Download, Users } from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils"; 

interface Datos {
  titulo: string;
  descripcion: string;
  precio: string;
  tiempo: string;
  incluye: { icon: string; text: string }[];
  buttonText: string;
}

function SubscriptionCard({ datos }: { datos: Datos }) {
  const isAnual = datos.tiempo.toLowerCase().includes("anual");
  const isSemestral = datos.tiempo.toLowerCase().includes("semestral");
  const [datosEnviar, setDatosEnviar] = useState({
    precio: datos.precio,
    titulo: datos.titulo
  })

  const guardarDatos = () => {
   
    setDatosEnviar({
      precio: datos.precio,
      titulo: datos.titulo
    })
    localStorage.setItem('datosSuscripcion', JSON.stringify(datosEnviar));
    console.log('Datos de suscripción guardados en localStorage:', datosEnviar);
  }

  const cardClasses = cn(
    "w-[310px] border rounded-2xl shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg",
    {
      "bg-gradient-to-b from-yellow-100 via-white to-yellow-50 border-yellow-400":
        isSemestral,
      "bg-gradient-to-b from-blue-100 via-white to-blue-50 border-blue-500":
        isAnual,
    }
  );

  const badgeClasses = cn("text-xs font-semibold", {
    "bg-blue-600 text-white": isAnual,
    "bg-yellow-500 text-white": isSemestral,
  });

  const buttonClasses = cn("w-full", {
    "bg-blue-600 hover:bg-blue-700 text-white": isAnual,
    "bg-yellow-500 hover:bg-yellow-600 text-white": isSemestral,
  });

  return (
    <Card className={cardClasses}>
      <CardHeader>
        <CardTitle
          className={cn("text-lg font-bold", {
            "text-blue-700": isAnual,
            "text-yellow-700": isSemestral,
          })}
        >
          {datos.titulo}
        </CardTitle>
        <CardDescription>{datos.descripcion}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">Bs. {datos.precio}</span>
            <Badge className={badgeClasses}>{datos.tiempo}</Badge>
          </div>

          <ul className="space-y-2 text-sm">
            <li className="flex items-center">
              <DollarSign className="mr-2 h-4 w-4 text-muted-foreground" />
              {datos.incluye[0].text}
            </li>
            <li className="flex items-center">
              <Users className="mr-2 h-4 w-4 text-muted-foreground" />
              {datos.incluye[1].text}
            </li>
            <li className="flex items-center">
              <Download className="mr-2 h-4 w-4 text-muted-foreground" />
              {datos.incluye[2].text}
            </li>
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <Button onClick={guardarDatos} className={buttonClasses}>{datos.buttonText}</Button>
      </CardFooter>
    </Card>
  );
}

export default SubscriptionCard;
