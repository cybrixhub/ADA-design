import MediaLibrary from "@/components/dashboard/MediaLibrary";
import PageTitle from "@/components/dashboard/PageTitle";
import { Notice } from "@/components/dashboard/ui";
import { hasRole, requirePage } from "@/lib/admin/auth";
import { storageReady } from "@/lib/cms/service";

export default async function MediaPage() {
  const user = await requirePage();
  return (
    <>
      <PageTitle title="Media">Images are resized and compressed when you upload them. JPG, PNG, WebP, AVIF or GIF, up to 15 MB.</PageTitle>
      {!storageReady() && <div className="mb-5"><Notice kind="warning">Uploads are off because image storage is not configured (BLOB_READ_WRITE_TOKEN).</Notice></div>}
      <MediaLibrary canDelete={hasRole(user, "admin")} />
    </>
  );
}
