import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Newspaper, Settings } from "lucide-react";

export default function AdminDashboardPage() {
  return (
     <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Admin Hub</h1>
        <p className="text-muted-foreground">Manage your CampusConnect application.</p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Newspaper className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline">Manage Notices</CardTitle>
          </div>
          <CardDescription>Create, edit, and manage campus-wide announcements and events.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            This is where you can control the content that appears on the student notice board. Pin important announcements, schedule events, and keep the campus informed.
          </p>
          <Button asChild>
            <Link href="#">
              Go to Notice Management <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline">Future Admin Modules</CardTitle>
          </div>
          <CardDescription>More management features coming soon.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            In the future, you'll be able to manage the Lost & Found, Canteen Menus, and other application settings from this admin panel.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
