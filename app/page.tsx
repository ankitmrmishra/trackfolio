// app/page.tsx (Server Component)
import { auth } from "@/auth"; // your better-auth instance
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Hero from "@/components/landingPage/Hero";
import Navbar from "@/components/navbar";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}
