import Header from "../_components/header";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Search from "./_components/search";
import BookingItem from "../_components/ui/booking-item";
import BarbershopItem from "./_components/barbershop-item";
import { db } from "../lib/prisma";

interface HomeProps {
  searchParams?: {
    query?: string;
    booking?: string;
  };
}

export default async function Home({ searchParams }: HomeProps) {
  const query = searchParams?.query?.trim() ?? "";

  const [barbershops, booking] = await Promise.all([
    db.barbershop.findMany({
      where: query
        ? {
            OR: [
              {
                name: {
                  contains: query,
                  mode: "insensitive",
                },
              },
              {
                address: {
                  contains: query,
                  mode: "insensitive",
                },
              },
            ],
          }
        : undefined,
      orderBy: { name: "asc" },
    }),
    db.booking.findFirst({
      include: {
        service: true,
        barbershop: true,
      },
      orderBy: { date: "asc" },
    }),
  ]);

  const todayLabel = format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", {
    locale: ptBR,
  });

  return (
    <div>
      <Header />
      <div className="px-5 pt-5">
        <h2 className="text-xl font-bold">Olá, Felipe</h2>
        <p className="capitalize text-sm">
          {todayLabel}
        </p>
      </div>

      <div className="px-5 mt-6">
        <Search defaultValue={query} />
      </div>

      {searchParams?.booking === "success" ? (
        <div className="px-5 mt-4">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            Reserva criada com sucesso. Ela ja aparece na sua home.
          </div>
        </div>
      ) : null}

      <div className="px-5 mt-6">
        <h2 className="text-xs mb-3 uppercase text-gray-400 font-bold">Agendamentos</h2>
        {booking ? (
          <BookingItem booking={booking} />
        ) : (
          <p className="text-sm text-gray-400">Nenhum agendamento encontrado.</p>
        )}
      </div>

      <div className="mt-6">
        <h2 className="text-xs px-5 mb-3 uppercase text-gray-400 font-bold">Recomendados</h2>
        {barbershops.length > 0 ? (
          <div className="flex gap-4 px-5 overflow-x-auto [&::-webkit-scrollbar]:hidden">
            {barbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        ) : (
          <p className="px-5 text-sm text-gray-400">Nenhuma barbearia encontrada para sua busca.</p>
        )}
      </div>

      <div className="mt-6 mb-[4.5rem]">
        <h2 className="text-xs px-5 mb-3 uppercase text-gray-400 font-bold">Populares</h2>
        {barbershops.length > 0 ? (
          <div className="flex gap-4 px-5 overflow-x-auto [&::-webkit-scrollbar]:hidden">
            {barbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        ) : (
          <p className="px-5 text-sm text-gray-400">Adicione dados no banco para popular esta secao.</p>
        )}
      </div>
    </div>
  );
}
