import { NoticeBoard } from "@/components/events/notice-board";

export default function EventsPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-headline font-bold">Notice Board</h1>
        <p className="text-muted-foreground">The latest news, events, and announcements from around campus.</p>
      </div>
      <NoticeBoard />
    </div>
  );
}
