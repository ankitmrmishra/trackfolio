// app/signin/page.tsx (Server Component)
import { auth } from "@/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignIn from "@/components/ui/signin";

export default async function SignInPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div>
      <SignIn />
    </div>
  );
}
