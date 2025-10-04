import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CreateOrderForm } from "./form";

export default async function NewOrderPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Create Order</h1>
      <CreateOrderForm />
    </div>
  );
}
