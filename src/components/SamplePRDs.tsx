import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { prds } from '@/lib/data';
import { cn } from '@/lib/utils';

/**
 * DATA_SHAPES_USED:
 * - PRD { id: string; title: string; description: string; targetUsers: string[]; platforms: string[]; coreFeatures: string[]; techStack: string[]; timeline: string; monetization: string; competitors: string[] } from '@/types/prd'
 * - Data defined in: '@/lib/data: prds'
 */

export default function SamplePRDs() {
  // Null safety: default to empty array if prds is undefined
  const prdList = prds ?? [];

  // Handle empty state
  if (prdList.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          No Sample PRDs Available
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Sample PRDs will appear here once they are loaded.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Sample PRDs
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Explore these sample Product Requirements Documents to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prdList.map((prd) => {
          // Null safety for PRD fields
          const title = prd.title || 'Untitled PRD';
          const description = prd.description || 'No description available';
          const targetUsers = prd.targetUsers ?? [];
          const platforms = prd.platforms ?? [];
          const coreFeatures = prd.coreFeatures ?? [];
          const timeline = prd.timeline || 'Timeline not specified';

          // Truncate description for card display
          const truncatedDescription = description.length > 120 
            ? description.substring(0, 120) + '...' 
            : description;

          return (
            <Link 
              key={prd.id} 
              href={`/prd/${prd.id}`}
              className="block transition-transform hover:scale-105"
            >
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold line-clamp-2">
                    {title}
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
                    {truncatedDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Target Users */}
                  {targetUsers.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                        Target Users
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {targetUsers.slice(0, 3).map((user, index) => (
                          <span
                            key={index}
                            className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                          >
                            {user}
                          </span>
                        ))}
                        {targetUsers.length > 3 && (
                          <span className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full">
                            +{targetUsers.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Platforms */}
                  {platforms.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                        Platforms
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {platforms.slice(0, 3).map((platform, index) => (
                          <span
                            key={index}
                            className="inline-block px-2 py-1 text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full"
                          >
                            {platform}
                          </span>
                        ))}
                        {platforms.length > 3 && (
                          <span className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full">
                            +{platforms.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Core Features Count */}
                  {coreFeatures.length > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Core Features
                      </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {coreFeatures.length} features
                      </span>
                    </div>
                  )}

                  {/* Timeline */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Timeline
                    </span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {timeline}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}