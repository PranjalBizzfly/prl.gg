import type { PageEntry } from "../types";
import company from "./company";
import shortening from "./shortening";
import analytics from "./analytics";
import qrSecurity from "./qr-security";
import organizationBulk from "./organization-bulk";
import useCases from "./use-cases";
import industries from "./industries";
import guidesMore from "./guides-more";
import resourcesDev from "./resources-dev";
import companyMore from "./company-more";
import customersLibraryBusiness from "./customers-library-business";
import trustSupportLegal from "./trust-support-legal";
import deals from "./deals";
import ecosystemCustomerBusiness from "./ecosystem-customer-business";
import ecosystemTechCorporate from "./ecosystem-tech-corporate";
import speakUp from "./speak-up";

export const pages: PageEntry[] = [
  ...company,
  ...shortening,
  ...analytics,
  ...qrSecurity,
  ...organizationBulk,
  ...useCases,
  ...industries,
  ...guidesMore,
  ...resourcesDev,
  ...companyMore,
  ...customersLibraryBusiness,
  ...trustSupportLegal,
  ...deals,
  ...ecosystemCustomerBusiness,
  ...ecosystemTechCorporate,
  ...speakUp,
];
