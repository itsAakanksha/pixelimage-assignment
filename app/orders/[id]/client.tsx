"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

type Order = {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  createdAt: Date;
  createdBy: { email: string };
  assignedTo: { email: string } | null;
};

type User = { id: string; email: string };

export function OrderDetailClient({
  order,
  userRole,
  users,
}: {
  order: Order;
  userRole: string;
  users: User[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isManager = userRole === "MANAGER";

  async function updateField(field: string, value: string) {
    setLoading(true);
    await fetch(`/api/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    setEditing(null);
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-start">
        <Link href="/orders" className="text-sm text-zinc-500 hover:underline">← Back to orders</Link>
        <div className="flex gap-2">
          <span className="badge">{order.status.toLowerCase()}</span>
          <span className="badge">{order.priority.toLowerCase()}</span>
        </div>
      </div>

      <div>
        <label className="label block mb-1">Title</label>
        {editing === "title" ? (
          <input
            type="text"
            defaultValue={order.title}
            autoFocus
            className="input"
            onBlur={(e) => updateField("title", e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") updateField("title", e.currentTarget.value);
              if (e.key === "Escape") setEditing(null);
            }}
            disabled={loading}
          />
        ) : (
          <div onClick={() => setEditing("title")} className="cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 p-2 rounded">
            <h1 className="text-2xl font-semibold">{order.title}</h1>
          </div>
        )}
      </div>

      <div>
        <label className="label block mb-1">Description</label>
        {editing === "description" ? (
          <textarea
            defaultValue={order.description}
            autoFocus
            rows={4}
            className="input"
            onBlur={(e) => updateField("description", e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setEditing(null);
            }}
            disabled={loading}
          />
        ) : (
          <div onClick={() => setEditing("description")} className="cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 p-2 rounded">
            <p className="whitespace-pre-wrap">{order.description}</p>
          </div>
        )}
      </div>

      <div>
        <label className="label block mb-1">Priority</label>
        {editing === "priority" ? (
          <select
            defaultValue={order.priority}
            className="input"
            onChange={(e) => updateField("priority", e.target.value)}
            disabled={loading}
          >
            <option value="LOW">Low</option>
            <option value="MED">Medium</option>
            <option value="HIGH">High</option>
          </select>
        ) : (
          <div onClick={() => setEditing("priority")} className="cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 p-2 rounded">
            {order.priority}
          </div>
        )}
      </div>

      {isManager && (
        <>
          <div>
            <label className="label block mb-1">Status</label>
            {editing === "status" ? (
              <select
                defaultValue={order.status}
                className="input"
                onChange={(e) => updateField("status", e.target.value)}
                disabled={loading}
              >
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="CLOSED">Closed</option>
              </select>
            ) : (
              <div onClick={() => setEditing("status")} className="cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 p-2 rounded">
                {order.status}
              </div>
            )}
          </div>

          <div>
            <label className="label block mb-1">Assigned To</label>
            {editing === "assignedToId" ? (
              <select
                defaultValue={order.assignedTo?.email || ""}
                className="input"
                onChange={(e) => {
                  const userId = users.find(u => u.email === e.target.value)?.id || null;
                  updateField("assignedToId", userId || "");
                }}
                disabled={loading}
              >
                <option value="">Unassigned</option>
                {users.map(u => (
                  <option key={u.id} value={u.email}>{u.email}</option>
                ))}
              </select>
            ) : (
              <div onClick={() => setEditing("assignedToId")} className="cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 p-2 rounded">
                {order.assignedTo?.email || "Unassigned"}
              </div>
            )}
          </div>
        </>
      )}

      <div className="text-xs text-zinc-500 pt-4 border-t">
        Created by {order.createdBy.email} on {new Date(order.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}
