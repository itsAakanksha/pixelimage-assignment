"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function CreateOrderForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title"),
        description: formData.get("description"),
        priority: formData.get("priority"),
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to create order");
      setLoading(false);
      return;
    }

    router.push("/orders");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {error && <div className="text-red-600 text-sm">{error}</div>}
      
      <div>
        <label className="label block mb-1">Title</label>
        <input type="text" name="title" required className="input" />
      </div>

      <div>
        <label className="label block mb-1">Description</label>
        <textarea name="description" required rows={4} className="input" />
      </div>

      <div>
        <label className="label block mb-1">Priority</label>
        <select name="priority" defaultValue="MED" className="input">
          <option value="LOW">Low</option>
          <option value="MED">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? "Creating..." : "Create Order"}
        </button>
        <button type="button" onClick={() => router.back()} className="btn">
          Cancel
        </button>
      </div>
    </form>
  );
}
