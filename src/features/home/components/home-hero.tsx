import { BareTree } from "@/components/art/bare-tree";
import { Sunburst } from "@/components/art/sunburst";
import { Die } from "@/features/game/components/die";

/** Title, tagline and the die in the sun (above the title on phones). Desktop adds the tree. */
export function HomeHero() {
  return (
    <div className="flex flex-col items-center gap-1 text-center md:w-[540px]">
      <h1 className="font-disp text-[46px] leading-none md:text-[104px]">Knucklebones</h1>
      <p className="text-[17px] leading-snug text-bone-2 md:mt-1.5 md:text-[19px]">
        Match dice to multiply. Mirror them to destroy.
      </p>
      <div className="relative order-first grid size-[108px] place-items-center md:order-none md:mt-4 md:size-[250px]">
        <Sunburst drifting />
        <span className="relative">
          <Die value={6} size="tray" />
        </span>
      </div>
      <BareTree className="hidden h-[170px] w-[130px] md:block" />
    </div>
  );
}
