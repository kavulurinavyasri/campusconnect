"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, PlusCircle, UploadCloud } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const formSchema = z.object({
  type: z.enum(["lost", "found"], {
    required_error: "You need to select a report type.",
  }),
  itemName: z.string().min(3, "Item name must be at least 3 characters.").max(50),
  description: z.string().min(10, "Description must be at least 10 characters.").max(500),
  image: z.any().optional(),
  finderName: z.string().min(2, "Name is too short.").max(50),
  finderRollNo: z.string().min(6).max(12),
  finderPhone: z.string().regex(/^\d{3}-\d{3}-\d{4}$/, "Phone number must be in XXX-XXX-XXXX format."),
});

export function ItemSubmissionForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      itemName: "",
      description: "",
      finderName: "",
      finderRollNo: "",
      finderPhone: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    console.log(values);
    setTimeout(() => {
      setIsSubmitting(false);
      form.reset();
      setFileName("");
      toast({
        title: "Report Submitted!",
        description: "Your item report has been successfully posted.",
      });
    }, 1500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">File a Report</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Report Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="lost" />
                        </FormControl>
                        <FormLabel className="font-normal">I lost something</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="found" />
                        </FormControl>
                        <FormLabel className="font-normal">I found something</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="itemName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Name</FormLabel>
                  <FormControl><Input placeholder="e.g., iPhone 14 Pro" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl><Textarea placeholder="Provide details like color, brand, and location." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Upload Image</FormLabel>
                  <FormControl>
                    <div className="relative">
                        <Input id="image-upload" type="file" className="hidden" onChange={(e) => {
                            field.onChange(e.target.files);
                            setFileName(e.target.files?.[0]?.name || "");
                        }} />
                        <label htmlFor="image-upload" className="flex items-center justify-center w-full h-32 border-2 border-dashed rounded-md cursor-pointer hover:bg-accent/50 transition-colors">
                            <div className="text-center">
                                <UploadCloud className="w-8 h-8 mx-auto text-muted-foreground" />
                                <p className="mt-2 text-sm text-muted-foreground">
                                    {fileName || "Click to upload a photo"}
                                </p>
                            </div>
                        </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <h3 className="text-lg font-semibold border-t pt-6 font-headline">Your Details</h3>
            <FormField
              control={form.control}
              name="finderName"
              render={({ field }) => (
                <FormItem><FormLabel>Your Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="finderRollNo"
              render={({ field }) => (
                <FormItem><FormLabel>Your Roll No.</FormLabel><FormControl><Input placeholder="23K61A05F0" {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="finderPhone"
              render={({ field }) => (
                <FormItem><FormLabel>Your Phone No.</FormLabel><FormControl><Input placeholder="123-456-7890" {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : <PlusCircle className="mr-2" />}
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
