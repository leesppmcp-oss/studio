import { ImageSearchForm } from '@/components/image-search-form';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SearchPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Visual Search" />
      <div className="flex-1 p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Find Similar Items</CardTitle>
            <CardDescription>
              Upload a photo of a clothing item or an outfit to find similar
              pieces.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ImageSearchForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
