import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { LostAndFoundItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Phone, User, Calendar } from "lucide-react";

type ItemCardProps = {
  item: LostAndFoundItem;
};

export function ItemCard({ item }: ItemCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg hover:shadow-primary/10">
      <CardHeader>
        <div className="aspect-[4/3] relative rounded-md overflow-hidden mb-4">
          <Image src={item.imageUrl} alt={item.itemName} fill style={{objectFit: 'cover'}} data-ai-hint="lost found item" />
        </div>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="font-headline text-xl">{item.itemName}</CardTitle>
                <CardDescription className="capitalize">{item.type} Item</CardDescription>
            </div>
            <Badge variant={item.status === 'Returned' ? 'secondary' : (item.type === 'found' ? 'default' : 'destructive')}>
              {item.status}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground text-sm">{item.description}</p>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-3 bg-accent/50 p-4">
        <div className="text-sm flex items-center gap-2 text-foreground">
            <User className="w-4 h-4 text-primary" />
            <span>Reported by: <strong>{item.finderName}</strong> ({item.finderRollNo})</span>
        </div>
        <div className="text-sm flex items-center gap-2 text-foreground">
            <Phone className="w-4 h-4 text-primary" />
            <span>Contact: {item.finderPhone}</span>
        </div>
        <div className="text-sm flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
