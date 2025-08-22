"use client";

import { notices } from "@/lib/placeholder-data";
import { Button } from "../ui/button";
import { Pin } from "lucide-react";
import { cn } from "@/lib/utils";

export function NoticeBoard() {
  const pinnedNotices = notices.filter(n => n.isPinned);
  const otherNotices = notices.filter(n => !n.isPinned);

  return (
    <div className="bg-[#343a40] border-8 border-[#634735] rounded-lg p-6 shadow-2xl font-headline text-gray-100 min-h-[70vh]">
        <style jsx>{`
            .chalk-text {
                text-shadow: 1px 1px 1px rgba(0,0,0,0.3);
            }
        `}</style>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pinnedNotices.map((notice) => (
          <div key={notice.id} className="bg-black/20 p-4 rounded-md border-l-4 border-primary relative">
            <Pin className="absolute top-3 right-3 text-primary h-5 w-5 -rotate-45" />
            <h3 className="text-xl font-bold text-primary chalk-text">{notice.title}</h3>
            <p className="text-sm text-gray-400 chalk-text mb-3">{new Date(notice.date).toLocaleDateString()}</p>
            <p className="text-gray-200 chalk-text mb-4">{notice.content}</p>
            <Button size="sm" variant="secondary">RSVP</Button>
          </div>
        ))}
      </div>

      {pinnedNotices.length > 0 && <hr className="border-t-2 border-dashed border-gray-500 my-8" />}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {otherNotices.map((notice) => (
          <div key={notice.id} className="bg-black/20 p-4 rounded-md">
            <h3 className="text-xl font-bold text-gray-100 chalk-text">{notice.title}</h3>
            <p className="text-sm text-gray-400 chalk-text mb-3">{new Date(notice.date).toLocaleDateString()}</p>
            <p className="text-gray-200 chalk-text mb-4">{notice.content}</p>
            {notice.title.includes("Placement") && <Button size="sm" variant="secondary">Register</Button>}
          </div>
        ))}
      </div>
    </div>
  );
}
