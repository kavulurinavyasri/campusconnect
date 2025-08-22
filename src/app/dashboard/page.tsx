import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Box, Calendar, Compass, Utensils } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  {
    title: "Lost & Found",
    description: "Report or find a lost item.",
    href: "/dashboard/lost-and-found",
    icon: <Box className="h-6 w-6" />,
  },
  {
    title: "Canteen Status",
    description: "Check how busy the canteen is.",
    href: "/dashboard/canteen",
    icon: <Utensils className="h-6 w-6" />,
  },
  {
    title: "Notice Board",
    description: "View the latest campus events.",
    href: "/dashboard/events",
    icon: <Calendar className="h-6 w-6" />,
  },
  {
    title: "Campus Map",
    description: "Navigate the campus with ease.",
    href: "/dashboard/map",
    icon: <Compass className="h-6 w-6" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Welcome Back!</h1>
        <p className="text-muted-foreground">Here's what's happening on campus today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((link) => (
          <Card key={link.href} className="hover:border-primary/50 transition-colors duration-300 flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">{link.title}</CardTitle>
              <div className="text-primary">{link.icon}</div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{link.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
               <Button asChild variant="outline" className="w-full">
                  <Link href={link.href}>
                    Go to {link.title}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Latest Announcement</CardTitle>
            <CardDescription>From the notice board</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                <h3 className="font-bold text-lg text-primary">Annual Tech Fest "Innovate 2024"</h3>
                <p className="text-muted-foreground text-sm">Get ready for the most awaited event of the year! Innovate 2024 is happening from August 15th to 17th. Workshops, competitions, and guest lectures from industry experts. Register now!</p>
                <Button asChild>
                    <Link href="/dashboard/events">View All Events <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2 overflow-hidden">
             <CardHeader>
                <CardTitle>Campus Highlight</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="aspect-video relative rounded-md overflow-hidden">
                     <Image src="https://placehold.co/600x400.png" alt="Campus highlight" fill style={{ objectFit: 'cover' }} data-ai-hint="university campus" />
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
