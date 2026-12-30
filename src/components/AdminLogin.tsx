"use client";

import { useState } from "react";

export function AdminLogin() {
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: form.get("token") }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !data.ok) {
      setError(data.error || "Could not sign in.");
      return;
    }
    window.location.reload();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <label className="block text-sm font-semibold">
        Admin access token
        <input name="token" type="password" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
      <button className="rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white">Open leads</button>
    </form>
  );
}
