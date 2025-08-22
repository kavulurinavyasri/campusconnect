import { ItemSubmissionForm } from "@/components/lost-and-found/item-submission-form";
import { ItemsFeed } from "@/components/lost-and-found/items-feed";

export default function LostAndFoundPage() {
  return (
    <div className="container mx-auto">
       <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Lost & Found</h1>
        <p className="text-muted-foreground">Report a lost item or post something you've found.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <ItemSubmissionForm />
        </div>
        <div className="lg:col-span-2">
          <ItemsFeed />
        </div>
      </div>
    </div>
  );
}
