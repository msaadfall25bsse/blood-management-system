import { bloodStockModule } from "./blood-stock/module";
import { dashboardModule } from "./dashboard/module";
import { donationsModule } from "./donations/module";
import { donorsModule } from "./donors/module";
import { emergencyModule } from "./emergency/module";
import { hospitalsModule } from "./hospitals/module";
import { requestsModule } from "./requests/module";
import { reportsModule } from "./reports/module";
import { settingsModule } from "./settings/module";
import { usersModule } from "./users/module";

export const adminModules = [
  dashboardModule,
  bloodStockModule,
  requestsModule,
  emergencyModule,
  donationsModule,
  donorsModule,
  hospitalsModule,
  usersModule,
  reportsModule,
  settingsModule,
] as const;

export type AdminModule = (typeof adminModules)[number];
