import { cmsPageMetadata } from "@/lib/page-seo";
import { PortalLayout } from "@/features/partner/PortalLayout";
import { NewPasswordForm } from "@/features/partner/AuthForms";

export const generateMetadata = cmsPageMetadata({
  title: "Choose a new partner password",
  description: "Choose a new password for your PM Travel Agency partner account.",
  path: "/partner-login/new-password",
  noindex: true,
});

export default async function NewPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const raw = (await searchParams).token;
  const token = typeof raw === "string" ? raw : "";
  return (
    <PortalLayout title="Choose a new password" intro="The link from your email works for one hour and only once.">
      <NewPasswordForm token={token} />
    </PortalLayout>
  );
}
