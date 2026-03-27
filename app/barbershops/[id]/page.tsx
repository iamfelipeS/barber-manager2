import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon, MapPinIcon, ScissorsIcon } from "lucide-react";
import { Button } from "../../_components/ui/button";
import { Card, CardContent } from "../../_components/ui/card";
import { db } from "../../lib/prisma";
import { createBooking } from "../actions";

interface BarbershopPageProps {
  params: {
    id: string;
  };
}

export default async function BarbershopPage({ params }: BarbershopPageProps) {
  const barbershop = await db.barbershop.findUnique({
    where: {
      id: params.id,
    },
    include: {
      services: {
        orderBy: {
          name: "asc",
        },
      },
      bookings: true,
    },
  });

  if (!barbershop) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-10">
      <div className="relative h-[240px] w-full">
        <Image
          src={barbershop.imageUrl}
          alt={barbershop.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute left-5 top-5">
          <Button asChild variant="secondary" size="icon">
            <Link href="/">
              <ChevronLeftIcon size={18} />
            </Link>
          </Button>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <h1 className="text-2xl font-bold">{barbershop.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-200">
            <MapPinIcon size={16} />
            <span>{barbershop.address}</span>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6">
        <Card className="rounded-2xl border-secondary">
          <CardContent className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-sm text-gray-400">Servicos disponiveis</p>
              <p className="text-lg font-semibold">{barbershop.services.length} opcoes para reservar</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Reservas registradas</p>
              <p className="text-lg font-semibold">{barbershop.bookings.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="px-5 pt-6">
        <div className="mb-4 flex items-center gap-2">
          <ScissorsIcon size={16} className="text-primary" />
          <h2 className="text-sm font-bold uppercase text-gray-400">Servicos</h2>
        </div>

        <div className="space-y-4">
          {barbershop.services.map((service) => (
            <Card key={service.id} className="rounded-2xl border-secondary">
              <CardContent className="flex gap-4 p-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={service.imageUrl}
                    alt={service.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">{service.description}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-primary">
                      {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(Number(service.price))}
                    </p>

                    <form action={createBooking}>
                      <input type="hidden" name="serviceId" value={service.id} />
                      <input type="hidden" name="barbershopId" value={barbershop.id} />
                      <Button type="submit">Reservar agora</Button>
                    </form>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
