import { notFound } from 'next/navigation';
import PRDViewer from '@/components/PRDViewer';
import { prds } from '@/lib/data';

interface PageProps {
  params: {
    id: string;
  };
}

/**
 * Individual PRD detail page showing full PRD content
 * 
 * DATA_SHAPES_USED:
 * - PRD { id: string; title: string; description: string; targetUsers: string[]; platforms: string[]; coreFeatures: string[]; techStack: string[]; timeline: string; monetization: string; competitors: string[] } from '@/types/prd'
 * 
 * Defined in: '@/lib/data: prds'
 */
export default function PRDDetailPage({ params }: PageProps) {
  // Safely handle params with null safety
  const prdId = params?.id || '';
  
  // Find the PRD by ID with null safety
  const foundPRD = prds.find(prd => prd.id === prdId);
  
  // Handle case where PRD is not found
  if (!foundPRD) {
    notFound();
  }
  
  return (
    <div className="container mx-auto py-8">
      <PRDViewer prd={foundPRD} />
    </div>
  );
}