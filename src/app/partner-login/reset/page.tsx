import { cmsPageMetadata } from "@/lib/page-seo";
import { PortalLayout } from "@/features/partner/PortalLayout";
import { ResetForm } from "@/features/partner/AuthForms";

export const generateMetadata = cmsPageMetadata({
  title: "Reset your partner password",
  description:
    "Reset the password of your PM Travel Agency partner account. Enter the email you use to sign in and we will email you a secure link to choose a new one.",
  path: "/partner-login/reset",
  noindex: true,
});

export default function ResetPasswordPage() {
  return (
    <PortalLayout title="Reset your password" intro="Enter the email you sign in with. We email you a secure link to choose a new password.">
      <ResetForm />
    </PortalLayout>
  );
}
