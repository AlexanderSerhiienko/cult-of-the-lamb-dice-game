import type { ReactNode } from "react";

type SettingRowProps = {
  title: string;
  description: string;
  /** A switch or a button on the right. */
  control: ReactNode;
};

/** One line of the settings list: name and hint on the left, its control on the right. */
export function SettingRow({ title, description, control }: SettingRowProps) {
  return (
    <li className="flex min-h-[72px] items-center gap-4 border-b border-line py-3 last:border-b-0 md:px-0">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[19px] leading-tight">{title}</span>
        <span className="text-[15px] leading-snug text-bone-2 italic">{description}</span>
      </div>
      {control}
    </li>
  );
}
