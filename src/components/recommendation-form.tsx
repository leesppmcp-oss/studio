"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  outfitRecommendationsBasedOnWeatherAndPreference,
  OutfitRecommendationsOutput,
} from '@/ai/flows/outfit-recommendations-based-on-weather-and-preference';
import { Wand2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const formSchema = z.object({
  userPreferences: z.string().min(10, {
    message: 'Please describe your style preferences in more detail.',
  }),
  weatherDescription: z.string().min(3, {
    message: 'Please describe the weather.',
  }),
  outfitExamples: z.string().optional(),
});

export function RecommendationForm() {
  const [recommendation, setRecommendation] =
    useState<OutfitRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userPreferences:
        'I love a minimalist, modern style with neutral colors like black, white, and beige. I prefer comfortable yet chic outfits.',
      weatherDescription: 'Sunny and warm, around 75°F (24°C).',
      outfitExamples: `[
  {"description": "A white linen shirt with high-waisted beige trousers and leather sandals."},
  {"description": "A black midi slip dress with a denim jacket and white sneakers."}
]`,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await outfitRecommendationsBasedOnWeatherAndPreference({
        ...values,
        outfitExamples:
          values.outfitExamples || '[]',
      });
      setRecommendation(result);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Recommendation Failed',
        description: 'Could not generate an outfit. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
            <CardTitle className='font-headline'>Generate an Outfit</CardTitle>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                control={form.control}
                name="weatherDescription"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Current Weather</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Sunny, 75°F" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="userPreferences"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Your Style Preferences</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Describe your style, favorite colors, etc."
                        className="min-h-[100px]"
                        {...field}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="outfitExamples"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Example Outfits You Like (Optional)</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder='e.g., [{"description": "A white linen shirt..."}]'
                        className="min-h-[100px] font-mono text-xs"
                        {...field}
                        />
                    </FormControl>
                    <FormDescription>
                        Provide a JSON array of outfit descriptions you like.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto"
                >
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate
                </Button>
            </form>
            </Form>
        </CardContent>
      </Card>
      <div className="flex items-center justify-center">
        {isLoading && (
          <div className="text-center">
            <Loader2 className="w-12 h-12 mx-auto animate-spin text-primary" />
            <p className="mt-4 text-lg text-muted-foreground">
              Finding the perfect look...
            </p>
          </div>
        )}
        {!isLoading && recommendation && (
          <Card className="w-full animate-fade-in">
            <CardHeader>
              <CardTitle className="font-headline">Your Recommended Outfit</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
                {recommendation.recommendation}
              </p>
            </CardContent>
          </Card>
        )}
         {!isLoading && !recommendation && (
          <div className="text-center">
            <Wand2 className="w-16 h-16 mx-auto text-muted-foreground/30" />
            <p className="mt-4 text-lg text-muted-foreground">
              Your outfit recommendation will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
