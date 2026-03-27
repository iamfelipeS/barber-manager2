"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "../lib/prisma";

export async function createBooking(formData: FormData) {
  const serviceId = formData.get("serviceId");
  const babershopId = formData.get("barbershopId");

  if (typeof serviceId !== "string" || typeof babershopId !== "string") {
    throw new Error("Dados da reserva invalidos.");
  }

  let user = await db.user.findFirst({
    orderBy: {
      id: "asc",
    },
  });

  if (!user) {
    user = await db.user.create({
      data: {
        name: "Felipe",
        email: "felipe@example.com",
      },
    });
  }

  const nextBookingDate = new Date();
  nextBookingDate.setDate(nextBookingDate.getDate() + 1);
  nextBookingDate.setHours(14, 0, 0, 0);

  await db.booking.create({
    data: {
      userId: user.id,
      serviceId,
      babershopId,
      date: nextBookingDate,
      status: "CONFIRMADO",
    },
  });

  revalidatePath("/");
  revalidatePath(`/barbershops/${babershopId}`);
  redirect("/?booking=success");
}
