
import { NoticesTable } from "@/components/admin/notices-table";

export default function AdminNoticesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Manage Notices</h1>
        <p className="text-muted-foreground">Create, edit, and manage campus-wide announcements.</p>
      </div>
      <NoticesTable />
    </div>
  );
}
