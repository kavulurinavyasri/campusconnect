
import { CanteenMenuTable } from "@/components/admin/canteen-menu-table";

export default function AdminCanteenPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Manage Canteen Menu</h1>
        <p className="text-muted-foreground">Update daily menu items and toggle their availability.</p>
      </div>
      <CanteenMenuTable />
    </div>
  );
}
