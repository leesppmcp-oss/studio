"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { ImageUp, Loader2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { imageSearchForSimilarItems } from '@/ai/flows/image-search-for-similar-items';
import { Card, CardContent } from './ui/card';

const formSchema = z.object({
  image: z
    .any()
    .refine((files) => files?.length === 1, 'Image is required.')
    .refine(
      (files) => files?.[0]?.size <= 5000000,
      `Max file size is 5MB.`
    )
    .refine(
      (files) =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(files?.[0]?.type),
      'Only .jpg, .png, and .webp formats are supported.'
    ),
});

export function ImageSearchForm() {
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setSearchResults([]);
    const file = values.image[0];

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64data = reader.result as string;
      try {
        const result = await imageSearchForSimilarItems({
          photoDataUri: base64data,
        });
        setSearchResults(result.imageSearchResults);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Search Failed',
          description: 'Could not find similar items. Please try again.',
        });
      } finally {
        setIsLoading(false);
      }
    };
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('image', [file]);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Upload Image</FormLabel>
                <FormControl>
                  <div className="relative flex justify-center w-full h-64 px-6 pt-5 pb-6 border-2 border-dashed rounded-md border-border">
                    <div className="space-y-1 text-center">
                      {preview ? (
                        <Image
                          src={preview}
                          alt="Image preview"
                          width={200}
                          height={200}
                          className="object-contain mx-auto h-48"
                        />
                      ) : (
                        <>
                          <ImageUp className="w-12 h-12 mx-auto text-muted-foreground" />
                          <div className="flex text-sm text-muted-foreground">
                            <span className="relative font-medium rounded-md cursor-pointer text-primary hover:text-primary/80">
                              Upload a file
                            </span>
                            <Input
                              id="file-upload"
                              name="file-upload"
                              type="file"
                              className="sr-only"
                              accept="image/png, image/jpeg, image/webp"
                              onChange={handleFileChange}
                            />
                            <p className="pl-1">or drag and drop</p>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            PNG, JPG, WEBP up to 5MB
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Search className="mr-2 h-4 w-4" />
            )}
            Find Similar
          </Button>
        </form>
      </Form>

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Searching for items...</p>
        </div>
      )}

      {!isLoading && searchResults.length === 0 && form.formState.isSubmitted && (
        <Card className="mt-8">
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground">
              No similar items found. Try another image for better results.
            </p>
          </CardContent>
        </Card>
      )}

      {!isLoading && searchResults.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-semibold font-headline">
            Search Results
          </h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {searchResults.map((src, index) => (
              <Card key={index}>
                <CardContent className="p-2">
                  <Image
                    src={src}
                    alt={`Search result ${index + 1}`}
                    width={200}
                    height={300}
                    className="object-cover w-full rounded-md aspect-[2/3]"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
