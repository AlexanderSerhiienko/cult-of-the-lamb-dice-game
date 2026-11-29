"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

const isTestAuthEnabled = process.env.NEXT_PUBLIC_ENABLE_TEST_AUTH === "1";

function TestAuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();
  const [email, setEmail] = useState("tester@example.com");
  const [name, setName] = useState("Test User");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const nextPath = searchParams.get("next") || "/";

  if (!isTestAuthEnabled) {
    return (
      <ScreenLayout
        title="Test auth is disabled"
        lead={
          <>
            Enable it with <code>NEXT_PUBLIC_ENABLE_TEST_AUTH=1</code> and{" "}
            <code>ENABLE_TEST_AUTH=1</code>.
          </>
        }
        showAccount={false}
      />
    );
  }

  if (status === "authenticated") {
    return (
      <ScreenLayout
        title="Already signed in"
        actions={
          <Button onClick={() => router.push(nextPath)} variant="primary">
            Continue
          </Button>
        }
      />
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const result = await signIn("test-auth", {
      email,
      name,
      callbackUrl: nextPath,
      redirect: false,
    });

    if (result?.error) {
      setError(result.error);
      setSubmitting(false);
      return;
    }

    router.push(result?.url ?? nextPath);
  }

  return (
    <ScreenLayout
      title="Test auth"
      lead="Use this page only for local browser tests."
      showAccount={false}
      contentClassName="md:w-full md:max-w-[420px]"
    >
      <form className="flex w-full flex-col gap-4" onSubmit={handleSubmit}>
        <TextField
          label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          name="email"
        />
        <TextField
          label="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          type="text"
          name="name"
        />
        <Button type="submit" disabled={submitting || !email} variant="primary">
          {submitting ? "Signing in..." : "Sign in with test auth"}
        </Button>
      </form>

      {error ? <Banner>{error}</Banner> : null}
    </ScreenLayout>
  );
}

export default function TestAuthPage() {
  return (
    <Suspense fallback={<ScreenLayout title="Test auth" lead="Loading..." showAccount={false} />}>
      <TestAuthPageContent />
    </Suspense>
  );
}
