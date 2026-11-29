import { cmsPageMetadata } from "@/lib/page-seo";
import { PortalLayout } from "@/features/partner/PortalLayout";
import { SignInForm } from "@/features/partner/AuthForms";
import { LOGIN_HREF } from "@/lib/company";
import { redirect } from "next/navigation";
import { currentPartner } from "@/features/partner/session";

export const generateMetadata = cmsPageMetadata({
  title: "Partner Login",
  description:
    "Partner login for PM Travel Agency trade partners: access your Morocco net rates, files and documents. New to PM Travel Agency? Request partner access online.",
  path: LOGIN_HREF,
  noindex: true,
});

export default async function PartnerLoginPage() {
  // Already signed in: straight to the partner area.
  if (await currentPartner()) redirect("/partner");
  return (
    <PortalLayout title="Sign in" intro="Access your net rates, files and documents.">
      <SignInForm />
    </PortalLayout>
  );
}
