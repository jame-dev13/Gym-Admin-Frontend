import { Dropdown } from "@/components/dropdown/Dropdown";
import type { DropdownOption, SidebarSection } from "@/types/Types";
import { useCallback, type FC } from "react";
import { useNavigate } from "react-router-dom";

interface SidebarDropdownOption {
  label: string;
  options: DropdownOption[];
}

const toSideBarDropdownOptions = (
  sections: SidebarSection[],
): SidebarDropdownOption[] => {
  return sections.map((section) => ({
    label: section.label ?? "unknown",
    options: section.links.map((link) => ({
      label: link.label,
      value: link.to ?? link.href ?? "",
      Icon: link.Icon,
    })),
  }));
};

export const SidebarDropdownBody: FC<{ sections: SidebarSection[] }> = ({
  sections,
}) => {
  const nav = useNavigate();
  const options = toSideBarDropdownOptions(sections);

  const handleSelect = useCallback(
    (value: string) => {
      void nav(value);
    },
    [nav],
  );

  return (
    <>
      {options.map((section, i) => (
        <div key={section.label} className="mb-4">
          <Dropdown
            key={section.options[i].value}
            options={section.options}
            onSelect={handleSelect}
            Icon={section.options[i].Icon}
            size={"sm"}
            aria-label={`Section chooser ${section.label}`}
            label={section.label}
            placement={"bottom-start"}
          />
        </div>
      ))}
    </>
  );
};
