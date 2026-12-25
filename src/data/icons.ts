// The icons of this site. <Icon name="..." /> draws one, and
// src/scripts/components.js registers them all with empty-tortilla.
import logo from "../assets/logo.svg?raw";
import { iconFrom, type Icon } from "./svg";

export const icons: Record<string, Icon> = {
  logo: iconFrom(logo),
};
