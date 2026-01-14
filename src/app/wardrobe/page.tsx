import { OutfitCard } from '@/components/outfit-card';
import { PageHeader } from '@/components/page-header';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function WardrobePage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="My Wardrobe" />
      <div className="flex-1 p-4 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PlaceHolderImages.map((outfit) => (
            <OutfitCard
              key={outfit.id}
              id={outfit.id}
              description={outfit.description}
              imageUrl={outfit.imageUrl}
              imageHint={outfit.imageHint}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
