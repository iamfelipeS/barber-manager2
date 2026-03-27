import Header from "../_components/header";
import BarbershopItem from "../(home)/_components/barbershop-item";
import { db } from "../lib/prisma";

interface BarbershopsPageProps {
  searchParams?: {
    query?: string;
  };
}

export default async function BarbershopsPage({ searchParams }: BarbershopsPageProps) {
  const query = searchParams?.query?.trim() ?? "";

  const barbershops = await db.barbershop.findMany({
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
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="pb-[4.5rem]">
      <Header />
      <section className="px-5 pt-5">
        <h1 className="text-xl font-bold">Todas as barbearias</h1>
        <p className="mt-1 text-sm text-gray-400">
          {query ? `Resultados para "${query}"` : "Explore todas as opcoes cadastradas."}
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 px-5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {barbershops.map((barbershop) => (
          <BarbershopItem key={barbershop.id} barbershop={barbershop} />
        ))}
      </section>
    </main>
  );
}
