import type { ComponentType } from "react";
import type { IconProps } from "@readyset-ai/icons";

export type IconComponent = ComponentType<IconProps>;

export type IconEntry = {
  name: string;
  component: IconComponent;
  category: string;
};

export type Category = {
  id: string;
  label: string;
  count: number;
};

export type SortOrder = "asc" | "desc";

export type CopyType = "name" | "import" | "jsx";
