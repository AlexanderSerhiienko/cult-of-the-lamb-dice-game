"use client";

import Link from "next/link";
import { useId } from "react";
import { signIn } from "next-auth/react";
import { Chip } from "@/components/ui/chip";
import { ChevronRightIcon } from "@/components/ui/icons";

type MenuEntryProps = {
  title: string;
  description: string;
  href: string;
  /** Signed-out players are sent through Google sign-in first, then to `href`. */
  needsSignIn?: boolean;
};

const ENTRY_CLASS =
  "menu-entry h-[60px] w-full cursor-pointer border-[1.5px] border-line-calm bg-plate-calm px-3.5 text-left transition-[border-color,translate] duration-200 hover:border-red md:h-[158px] md:w-[300px] md:border-2 md:border-bone md:bg-plate md:px-[22px] md:py-5 md:hatch-shadow md:hover:-translate-y-1 md:hover:border-red md:hover:hatch-shadow-red";

export function MenuEntry({ title, description, href, needsSignIn = false }: MenuEntryProps) {
  const descriptionId = useId();

  const content = (
    <>
      <span className="truncate font-disp text-[23px] leading-[1.05] [grid-area:title] md:text-[30px]">
        {title}
      </span>
      <span
        id={descriptionId}
        className="truncate text-[14.5px] leading-tight text-bone-2 [grid-area:desc] md:text-base md:whitespace-normal"
      >
        {description}
      </span>
      {needsSignIn ? (
        <span className="[grid-area:hint]">
          <span className="text-[15px] text-bone-2 md:hidden">Sign in</span>
          <span className="hidden md:inline-flex">
            <Chip variant="outline">Sign in required</Chip>
          </span>
        </span>
      ) : null}
      <ChevronRightIcon className="size-[18px] [grid-area:chevron] md:justify-self-end" />
    </>
  );

  if (needsSignIn) {
    return (
      <button
        type="button"
        aria-label={`${title} (sign in required)`}
        aria-describedby={descriptionId}
        onClick={() => signIn("google", { callbackUrl: href })}
        className={ENTRY_CLASS}
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={href} aria-label={title} aria-describedby={descriptionId} className={ENTRY_CLASS}>
      {content}
    </Link>
  );
}
