
import { LostAndFoundTable } from "@/components/admin/lost-and-found-table";

export default function AdminLostAndFoundPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Manage Lost & Found</h1>
        <p className="text-muted-foreground">View and update the status of reported items.</p>
      </div>
      <LostAndFoundTable />
    </div>
  );
}
