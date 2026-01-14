import { PageHeader } from '@/components/page-header';
import { RecommendationForm } from '@/components/recommendation-form';

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Style Guide" />
      <div className="flex-1 p-4 md:p-8">
        <RecommendationForm />
      </div>
    </div>
  );
}
