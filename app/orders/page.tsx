import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { OrderFilters } from "./filters";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: { page?: string; search?: string; status?: string; priority?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return (
      <div className="card">
        <h1 className="text-xl font-semibold">Not signed in</h1>
        <p className="mt-2">Please <Link className="underline" href="/login">sign in</Link>.</p>
      </div>
    );
  }

  const page = Number(searchParams.page) || 1;
  const search = searchParams.search || "";
  const status = searchParams.status || "";
  const priority = searchParams.priority || "";

  const where: any = {
    ...(session.user.role === "USER" ? { createdById: session.user.id } : {}),
    ...(search ? { OR: [{ title: { contains: search } }, { description: { contains: search } }] } : {}),
    ...(status ? { status } : {}),
    ...(priority ? { priority } : {}),
  };

  const [orders, total] = await Promise.all([
    prisma.workOrder.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { createdBy: true, assignedTo: true },
      take: 10,
      skip: (page - 1) * 10,
    }),
    prisma.workOrder.count({ where }),
  ]);

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Orders</h1>
          <Link href="/orders/new" className="btn btn-primary">New Order</Link>
        </div>

        <OrderFilters />

        {orders.length === 0 && <p className="text-sm text-zinc-500">No orders found.</p>}
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {orders.map(o => (
            <Link key={o.id} href={`/orders/${o.id}`} className="py-3 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-900/50 -mx-6 px-6">
              <div>
                <div className="font-mediium text-xl">{o.title}</div>
                <div className="text-sm dark:text-gray-300">{o.description}</div>

                <div className="text-xs text-zinc-500 mt-2">
                  Created by {o.createdBy?.email} · Assigned to {o.assignedTo?.email ?? "—"}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge">{o.status.toLowerCase()}</span>
                <span className="badge">{o.priority.toLowerCase()}</span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex gap-2 mt-4 justify-center">
            {page > 1 && (
              <Link href={`?page=${page - 1}&search=${search}&status=${status}&priority=${priority}`} className="btn">
                Previous
              </Link>
            )}
            <span className="btn">Page {page} of {totalPages}</span>
            {page < totalPages && (
              <Link href={`?page=${page + 1}&search=${search}&status=${status}&priority=${priority}`} className="btn">
                Next
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
