"use client";

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

interface OutfitCardProps {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export function OutfitCard({
  id,
  description,
  imageUrl,
  imageHint,
}: OutfitCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="aspect-[3/4] overflow-hidden">
          <Image
            src={imageUrl}
            alt={description}
            width={400}
            height={600}
            className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
            data-ai-hint={imageHint}
          />
        </div>
      </CardContent>
      <CardFooter className="p-4 items-start flex-col">
        <CardDescription className="flex-grow mb-4">
          {description}
        </CardDescription>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setIsSaved(!isSaved)}
        >
          <Heart
            className={cn(
              'mr-2 h-4 w-4',
              isSaved && 'fill-destructive text-destructive'
            )}
          />
          {isSaved ? 'Saved' : 'Save'}
        </Button>
      </CardFooter>
    </Card>
  );
}
