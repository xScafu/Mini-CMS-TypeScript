import "../scss/main.scss";

import "./lucide-icons/lucide.ts";

import { NavMenu } from "./classes/components/NavMenu.ts";

import { PageDashboard } from "./classes/pages/PageDashboard.ts";
import { PageInventario } from "./classes/pages/PageInventario.ts";
import { PageNegozio } from "./classes/pages/PageNegozio.ts";
import { PageBilancio } from "./classes/pages/PageBilancio.ts";
import { PageImpostazioni } from "./classes/pages/PageImpostazioni.ts";
import { PageAccount } from "./classes/pages/PageAccount.ts";

let navMenu = new NavMenu();

let pageDashboard = new PageDashboard();
let pageInventario = new PageInventario();
let pageNegozio = new PageNegozio();
let pageBilancio = new PageBilancio();
let pageImpostazioni = new PageImpostazioni();
let pageAccount = new PageAccount();

navMenu.init();

const currentLocation = window.location.pathname;
console.log(currentLocation);

if (currentLocation === "/") {
  pageDashboard.init();
} else if (currentLocation === "/src/pages/inventario.html") {
  pageInventario.init();
} else if (currentLocation === "/src/pages/negozio.html") {
  pageNegozio.init();
} else if (currentLocation === "/src/pages/bilancio.html") {
  pageBilancio.init();
} else if (currentLocation === "/src/pages/impostazioni.html") {
  pageImpostazioni.init();
} else if (currentLocation === "/src/pages/account.html") {
  pageAccount.init();
}
