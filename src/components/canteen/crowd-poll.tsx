"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type CrowdLevel = "low" | "medium" | "high";

const levelInfo = {
  low: { text: "Not Busy", color: "bg-green-500", label: "Low" },
  medium: { text: "Moderately Busy", color: "bg-yellow-500", label: "Medium" },
  high: { text: "Very Busy", color: "bg-red-500", label: "High" },
};

export function CrowdPoll() {
  const [currentLevel, setCurrentLevel] = useState<CrowdLevel>("medium");
  const [voted, setVoted] = useState(false);
  const { toast } = useToast();

  const handleVote = (level: CrowdLevel) => {
    setCurrentLevel(level);
    setVoted(true);
    toast({
      title: "Vote Cast!",
      description: `You've reported the crowd level as ${levelInfo[level].label}.`,
    });
    // In a real app, this would send data to a server.
    setTimeout(() => setVoted(false), 5000); // Allow voting again after 5 seconds
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-primary" />
          <CardTitle className="font-headline">Live Crowd Level</CardTitle>
        </div>
        <CardDescription>Help others by reporting how busy the canteen is.</CardDescription>
      </CardHeader>
      <CardContent className="text-center space-y-6">
        <div>
          <div
            className={cn(
              "w-24 h-24 rounded-full mx-auto flex items-center justify-center text-4xl font-bold text-background transition-all",
              levelInfo[currentLevel].color
            )}
          >
            {levelInfo[currentLevel].text.split(" ")[0]}
          </div>
          <p className="mt-4 text-lg font-semibold">{levelInfo[currentLevel].text}</p>
          <p className="text-sm text-muted-foreground">Last updated: a few seconds ago</p>
        </div>
        <div className="space-y-3">
            <p className="font-semibold">How's the crowd now?</p>
            <div className="flex justify-center gap-3">
            {(Object.keys(levelInfo) as CrowdLevel[]).map((level) => (
                <Button
                key={level}
                variant="outline"
                onClick={() => handleVote(level)}
                disabled={voted}
                className="flex-1"
                >
                {levelInfo[level].label}
                </Button>
            ))}
            </div>
            {voted && <p className="text-sm text-primary">Thanks for your feedback!</p>}
        </div>
      </CardContent>
    </Card>
  );
}
