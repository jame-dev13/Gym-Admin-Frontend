import { ListCollapse } from "lucide-react";

type NavbarControlTogglerProps = {
  onToggle: () => void;
};

export const NavbarControlToggler = ({
  onToggle,
}: NavbarControlTogglerProps) => {
  return (
    <button
      type="button"
      className="flex size-10 shrink-0 items-center justify-center rounded-lg text-text-secondary transition-colors duration-200 hover:bg-surface-over hover:text-accent active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      onClick={onToggle}
      aria-label="Open panel controls"
      aria-haspopup="dialog"
      title="Open panel controls"
    >
      <ListCollapse size={18} aria-hidden="true" />
    </button>
  );
};
