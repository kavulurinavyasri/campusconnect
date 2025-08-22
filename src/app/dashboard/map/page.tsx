import { CampusMap } from "@/components/map/campus-map";

export default function MapPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Campus Navigator</h1>
        <p className="text-muted-foreground">Find your way around campus.</p>
      </div>
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-3">
          <CampusMap />
        </div>
      </div>
    </div>
  );
}