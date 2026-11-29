import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type MenuActionButtonProps = {
  children: ReactNode;
  href?: string;
  disabled?: boolean;
};

export function MenuActionButton({ children, href, disabled = false }: MenuActionButtonProps) {
  return (
    <Button href={href} disabled={disabled} variant="primary" fullWidth>
      {children}
    </Button>
  );
}
