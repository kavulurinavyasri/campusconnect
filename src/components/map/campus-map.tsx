"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "../ui/input";
import { Search } from "lucide-react";

export function CampusMap() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Campus Map</CardTitle>
                <div className="flex justify-between items-center">
                    <CardDescription>An interactive map of the campus.</CardDescription>
                     <div className="relative w-full max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search buildings..." className="pl-10" />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="aspect-video w-full relative rounded-lg overflow-hidden border-2 border-primary/20 shadow-lg">
                    <Image 
                        src="https://placehold.co/1200x675.png" 
                        alt="Campus Map"
                        fill
                        style={{ objectFit: 'cover' }}
                        data-ai-hint="cartoon map"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </div>
            </CardContent>
        </Card>
    )
}
