"use client";

import { signIn } from "next-auth/react";
import { Button, type ButtonSize } from "@/components/ui/button";
import { GoogleMark } from "@/components/ui/icons";

type SignInButtonProps = {
  /** Where to land after signing in; defaults to the current page. */
  callbackUrl?: string;
  size?: ButtonSize;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  className?: string;
};

/** "Sign in with Google" with the Google mark. */
export function SignInButton({
  callbackUrl,
  size,
  variant,
  fullWidth,
  className,
}: SignInButtonProps) {
  return (
    <Button
      size={size}
      variant={variant}
      fullWidth={fullWidth}
      className={className}
      icon={<GoogleMark />}
      onClick={() => signIn("google", callbackUrl ? { callbackUrl } : undefined)}
    >
      Sign in with Google
    </Button>
  );
}
