import { CrowdPoll } from "@/components/canteen/crowd-poll";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UtensilsCrossed, Salad, Soup, Pizza } from "lucide-react";

export default function CanteenPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Canteen Hub</h1>
        <p className="text-muted-foreground">Check crowd levels and see what's on the menu.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <CrowdPoll />
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <UtensilsCrossed className="w-6 h-6 text-primary"/>
                        <CardTitle className="font-headline">Menu of the Day</CardTitle>
                    </div>
                    <CardDescription>Today's specials, freshly prepared.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/50">
                        <Salad className="w-8 h-8 text-primary mt-1"/>
                        <div>
                            <h3 className="font-bold">Lunch Special</h3>
                            <p className="text-muted-foreground">Vegetable Biryani with Raita and Salad. Aromatic and flavorful.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/50">
                        <Soup className="w-8 h-8 text-primary mt-1"/>
                        <div>
                            <h3 className="font-bold">Evening Snack</h3>
                            <p className="text-muted-foreground">Hot and Sour Soup with a side of crispy spring rolls.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/50">
                        <Pizza className="w-8 h-8 text-primary mt-1"/>
                        <div>
                            <h3 className="font-bold">Dinner Special</h3>
                            <p className="text-muted-foreground">Margherita Pizza with extra cheese, baked to perfection.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
