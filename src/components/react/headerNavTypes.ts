export type HeaderData = {
  name?: string | null;
} | null | undefined;

export type HeaderMenuSubItem = {
  href: string;
  label?: string | null;
  isActive: boolean;
};

export type HeaderMenuItem = {
  href?: string;
  label?: string | null;
  isActive: boolean;
  submenu?: HeaderMenuSubItem[];
};
