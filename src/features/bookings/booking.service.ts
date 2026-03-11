import { prisma } from "@/lib/prisma";

export async function isItemAvailable(itemId: string, startDate: Date, endDate: Date) {
  const overlap = await prisma.booking.findFirst({
    where: {
      itemId,
      status: { in: ["PENDING", "APPROVED"] },
      AND: [
        { startDate: { lte: endDate } },
        { endDate: { gte: startDate } }
      ]
    }
  });

  return !overlap;
}