import { SignInButton } from "@/components/auth/sign-in-button";

type SignInNoticeProps = {
  message: string;
  callbackUrl?: string;
};

/*
 * "This needs an account" with the sign-in action. Phone: the message, then a full-width button.
 * Desktop: one banner line with a red left edge and a small button at its end.
 */
export function SignInNotice({ message, callbackUrl }: SignInNoticeProps) {
  return (
    <div
      role="status"
      className="flex w-full flex-col gap-3.5 md:w-auto md:flex-row md:items-center md:gap-4 md:border-2 md:border-l-8 md:border-bone md:border-l-red md:bg-plate md:py-1 md:pr-1 md:pl-4"
    >
      <p className="text-[17px] text-bone-2 italic">{message}</p>
      <SignInButton
        variant="primary"
        size="banner"
        fullWidth
        className="md:w-auto"
        callbackUrl={callbackUrl}
      />
    </div>
  );
}
