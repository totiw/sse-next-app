// app/actions.ts (Server Action)
"use server";

import { cookies } from "next/headers";

export const getUser = async () => {
  const cookieStore = await cookies();
  const data = cookieStore.get("user-info")?.value;
  return data ? JSON.parse(data) : null;
};

export const setUser = async (name: string) => {
  const cookieStore = await cookies();
  const data = {
    id: crypto.randomUUID(),
    name,
  };

  cookieStore.set("user-info", JSON.stringify(data), {
    httpOnly: true, // Lebih aman karena tidak bisa dicuri script jahat (XSS)
    secure: process.env.NODE_ENV === "development",
    maxAge: 60 * 60, // 1 jam
    path: "/",
  });
};
