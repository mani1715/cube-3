import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Reusable EmptyState component
 * Usage: <EmptyState 
 *          title="No blogs found" 
 *          description="Get started by creating your first blog post"
 *          ctaText="Create Blog"
 *          ctaAction={() => console.log('Create clicked')}
 *        />
 */
export function EmptyState({
  title = "No data found",
  description = "There are no items to display at the moment.",
  ctaText,
  ctaAction,
  icon,
  className = ""
}) {
  return (
    <Card className={`border-dashed ${className}`}>
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        {/* Icon */}
        {icon && (
          <div className="mb-4 text-muted-foreground">
            {icon}
          </div>
        )}
        
        {/* Default Icon if none provided */}
        {!icon && (
          <div className="mb-4 text-muted-foreground">
            <svg
              className="h-12 w-12 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg font-semibold mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-6 max-w-sm">
          {description}
        </p>

        {/* CTA Button */}
        {ctaText && ctaAction && (
          <Button 
            onClick={ctaAction}
            data-testid="empty-state-cta-button"
          >
            {ctaText}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
