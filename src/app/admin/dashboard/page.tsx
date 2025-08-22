
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Newspaper, Settings, Box } from "lucide-react";

export default function AdminDashboardPage() {
  return (
     <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Admin Hub</h1>
        <p className="text-muted-foreground">Manage your CampusConnect application.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Newspaper className="w-6 h-6 text-primary" />
              <CardTitle className="font-headline">Manage Notices</CardTitle>
            </div>
            <CardDescription>Create, edit, and manage campus-wide announcements.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Control the content that appears on the student notice board. Pin important announcements and schedule events.
            </p>
            <Button asChild>
              <Link href="/admin/dashboard/notices">
                Go to Notice Management <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Box className="w-6 h-6 text-primary" />
              <CardTitle className="font-headline">Manage Lost & Found</CardTitle>
            </div>
            <CardDescription>Oversee items reported as lost or found by students.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              View the feed of lost and found items and update their status once they have been returned to their owners.
            </p>
            <Button asChild>
              <Link href="/admin/dashboard/lost-and-found">
                Go to L&F Management <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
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
            In the future, you'll be able to manage Canteen Menus and other application settings from this admin panel.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
