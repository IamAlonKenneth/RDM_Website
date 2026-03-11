import { auth } from "@/features/auth/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function RentalsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const bookings = await prisma.booking.findMany({
    where: { userId: session.user.id },
    include: { item: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main style={{ padding: 24 }}>
      <h1>My Rental History</h1>
      <ul>
        {bookings.map((booking) => (
          <li key={booking.id}>
            {booking.item.name} | {booking.startDate.toDateString()} - {booking.endDate.toDateString()} | {booking.status}
          </li>
        ))}
      </ul>
    </main>
  );
}