"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { lostAndFoundItems } from "@/lib/placeholder-data";
import { ItemCard } from "./item-card";

export function ItemsFeed() {
  const [filter, setFilter] = useState("all");

  const filteredItems = lostAndFoundItems.filter((item) => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  return (
    <Tabs defaultValue="all" onValueChange={setFilter}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-headline font-semibold">Items Feed</h2>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="found">Found</TabsTrigger>
          <TabsTrigger value="lost">Lost</TabsTrigger>
        </TabsList>
      </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.length > 0 ? (
                filteredItems.map((item) => <ItemCard key={item.id} item={item} />)
            ) : (
                <p className="md:col-span-2 text-center text-muted-foreground py-10">No items found for this category.</p>
            )}
        </div>
    </Tabs>
  );
}
