import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PRD } from '@/types/prd';

interface PRDViewerProps {
  prd: PRD;
}

/**
 * DATA_SHAPES_USED:
 * PRD {
 *   id: string;
 *   title: string;
 *   description: string;
 *   targetUsers: string[];
 *   platforms: string[];
 *   coreFeatures: string[];
 *   techStack: string[];
 *   timeline: string;
 *   monetization: string;
 *   competitors: string[];
 * } from '@/types/prd'
 */

export default function PRDViewer({ prd }: PRDViewerProps) {
  // Null safety: guard all PRD fields with safe defaults
  const safePrd = {
    id: prd?.id || '',
    title: prd?.title || '',
    description: prd?.description || '',
    targetUsers: prd?.targetUsers || [],
    platforms: prd?.platforms || [],
    coreFeatures: prd?.coreFeatures || [],
    techStack: prd?.techStack || [],
    timeline: prd?.timeline || '',
    monetization: prd?.monetization || '',
    competitors: prd?.competitors || []
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold">{safePrd.title}</CardTitle>
          <CardDescription className="text-lg">{safePrd.description}</CardDescription>
        </CardHeader>
      </Card>

      {/* Target Users Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Target Users</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.targetUsers.length === 0 ? (
            <p className="text-muted-foreground">No target users defined</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {safePrd.targetUsers.map((user, index) => (
                <Badge key={index} variant="secondary">
                  {user}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Platforms Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Platforms</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.platforms.length === 0 ? (
            <p className="text-muted-foreground">No platforms specified</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {safePrd.platforms.map((platform, index) => (
                <Badge key={index} variant="outline">
                  {platform}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Core Features Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Core Features</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.coreFeatures.length === 0 ? (
            <p className="text-muted-foreground">No core features defined</p>
          ) : (
            <ul className="space-y-2">
              {safePrd.coreFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Tech Stack Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Technology Stack</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.techStack.length === 0 ? (
            <p className="text-muted-foreground">No technology stack specified</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {safePrd.techStack.map((tech, index) => (
                <Badge key={index} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Timeline Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.timeline ? (
            <p className="text-foreground">{safePrd.timeline}</p>
          ) : (
            <p className="text-muted-foreground">No timeline specified</p>
          )}
        </CardContent>
      </Card>

      {/* Monetization Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Monetization Model</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.monetization ? (
            <p className="text-foreground">{safePrd.monetization}</p>
          ) : (
            <p className="text-muted-foreground">No monetization model specified</p>
          )}
        </CardContent>
      </Card>

      {/* Competitors Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Competitors & References</CardTitle>
        </CardHeader>
        <CardContent>
          {safePrd.competitors.length === 0 ? (
            <p className="text-muted-foreground">No competitors or references listed</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {safePrd.competitors.map((competitor, index) => (
                <Badge key={index} variant="destructive">
                  {competitor}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}