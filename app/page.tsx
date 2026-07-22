import { getUser } from "@/lib/helpers";
import { redirect } from "next/navigation";

export default async function Home() {
  const currentUser = await getUser();

  return redirect(currentUser ? "/notification" : "/signup");
}
