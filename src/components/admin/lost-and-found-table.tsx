
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Undo2 } from "lucide-react";
import { lostAndFoundItems as initialItems } from "@/lib/placeholder-data";
import type { LostAndFoundItem } from "@/lib/types";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function LostAndFoundTable() {
  const [items, setItems] = useState<LostAndFoundItem[]>(initialItems);

  const markAsReturned = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'Returned' } : i));
  };

  const getStatusBadgeVariant = (status: LostAndFoundItem['status'], type: LostAndFoundItem['type']) => {
    if (status === 'Returned') return 'secondary';
    if (type === 'found') return 'default';
    return 'destructive';
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="hidden w-[100px] sm:table-cell">
              <span className="sr-only">Image</span>
            </TableHead>
            <TableHead>Item Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Reported By</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="hidden sm:table-cell">
                <Image
                  alt={item.itemName}
                  className="aspect-square rounded-md object-cover"
                  height="64"
                  src={item.imageUrl}
                  width="64"
                  data-ai-hint="lost found item"
                />
              </TableCell>
              <TableCell className="font-medium">{item.itemName}</TableCell>
              <TableCell className="capitalize">{item.type}</TableCell>
              <TableCell>
                <Badge variant={getStatusBadgeVariant(item.status, item.type)}>
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell>{item.finderName} ({item.finderRollNo})</TableCell>
              <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem 
                        onClick={() => markAsReturned(item.id)} 
                        disabled={item.status === 'Returned'}
                    >
                      <Undo2 className="mr-2 h-4 w-4" />
                      Mark as Returned
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
