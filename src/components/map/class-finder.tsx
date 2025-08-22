"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { findMyClassAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Search, Building, CheckCircle } from "lucide-react";
import type { FindMyClassOutput } from "@/ai/flows/find-my-class";
import { Progress } from "@/components/ui/progress";

const formSchema = z.object({
  subjectOrClass: z.string().min(3, "Please enter a valid subject or class name."),
});

export function ClassFinder() {
  const [result, setResult] = useState<FindMyClassOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subjectOrClass: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setResult(null);
    setError(null);
    const response = await findMyClassAction({ subjectOrClass: values.subjectOrClass });
    if ("error" in response) {
      setError(response.error);
    } else {
      setResult(response);
    }
    setIsSubmitting(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Find My Class</CardTitle>
        <CardDescription>Enter a subject or class name to find its location on the map.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="subjectOrClass"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject or Class Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Physics 101, Computer Labs" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Find Location
                </>
              )}
            </Button>
          </form>
        </Form>
        {result && (
          <div className="mt-6 p-4 bg-accent/50 rounded-lg border border-border">
            <h3 className="font-headline text-lg mb-2">Location Found!</h3>
            <div className="flex items-center gap-3 mb-2">
                <Building className="w-5 h-5 text-primary"/>
                <p className="text-lg font-semibold">{result.buildingLocation}</p>
            </div>
            <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500"/>
                <div>
                    <p className="text-sm text-muted-foreground">Confidence: {Math.round(result.confidenceLevel * 100)}%</p>
                    <Progress value={result.confidenceLevel * 100} className="w-full h-2 mt-1" />
                </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">The location has been highlighted on the map.</p>
          </div>
        )}
        {error && (
            <div className="mt-6 p-4 bg-destructive/20 text-destructive-foreground rounded-lg border border-destructive">
                <h3 className="font-headline text-lg mb-2">Error</h3>
                <p>{error}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
