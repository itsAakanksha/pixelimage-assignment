import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { OrderDetailClient } from "./client";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const order = await prisma.workOrder.findUnique({
    where: { id: params.id },
    include: { createdBy: true, assignedTo: true },
  });

  if (!order) notFound();

  // Authorization: users can only view their own orders
  if (session.user.role === "USER" && order.createdById !== session.user.id) {
    return (
      <div className="card">
        <h1 className="text-xl font-semibold">Access Denied</h1>
        <p className="mt-2">You don't have permission to view this order.</p>
      </div>
    );
  }

  const users = session.user.role === "MANAGER" 
    ? await prisma.user.findMany({ select: { id: true, email: true } })
    : [];

  return (
    <div className="card max-w-3xl mx-auto">
      <OrderDetailClient 
        order={order} 
        userRole={session.user.role}
        users={users}
      />
    </div>
  );
}
