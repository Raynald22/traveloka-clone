import { IconName } from "@/shared/components/Icon";

export type CheckRow = {
  id: string;
  label: string;
  price?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
};