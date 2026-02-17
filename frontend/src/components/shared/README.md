# Shared Reusable Components

This directory contains reusable infrastructure components for loading states and empty states across the application.

## Components

### 1. SkeletonLoader

A flexible skeleton loading component with multiple variants for different UI patterns.

**Variants:**
- `card` - For blog posts, event cards, content cards
- `list` - For session lists, event lists, user lists
- `table` - For admin tables, data grids
- `form` - For create/edit forms

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'card' \| 'list' \| 'table' \| 'form'` | `'card'` | The skeleton variant to render |
| `count` | `number` | `1` | Number of skeleton items to render |
| `className` | `string` | `''` | Additional CSS classes |

**Usage Examples:**

```jsx
import { SkeletonLoader } from '@/components/shared';

// Card skeleton for blogs
<SkeletonLoader variant="card" count={3} />

// List skeleton for sessions
<SkeletonLoader variant="list" count={5} />

// Table skeleton for admin
<SkeletonLoader variant="table" count={1} />

// Form skeleton
<SkeletonLoader variant="form" count={1} />

// With custom layout
<SkeletonLoader 
  variant="card" 
  count={6} 
  className="grid grid-cols-1 md:grid-cols-3 gap-4"
/>
```

**Integration Example:**

```jsx
function BlogsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs().then(data => {
      setBlogs(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return <SkeletonLoader variant="card" count={6} />;
  }

  return (
    <div>
      {blogs.map(blog => <BlogCard key={blog.id} {...blog} />)}
    </div>
  );
}
```

---

### 2. EmptyState

A clean, minimal empty state component with optional CTA.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `'No data found'` | The main heading text |
| `description` | `string` | `'There are no items...'` | Supporting description text |
| `ctaText` | `string` | - | Text for the CTA button (optional) |
| `ctaAction` | `function` | - | Click handler for CTA (optional) |
| `icon` | `ReactNode` | - | Custom icon element (optional) |
| `className` | `string` | `''` | Additional CSS classes |

**Usage Examples:**

```jsx
import { EmptyState } from '@/components/shared';

// Basic empty state
<EmptyState
  title="No blogs found"
  description="Get started by creating your first blog post."
/>

// With CTA button
<EmptyState
  title="No events scheduled"
  description="Create your first event to get started."
  ctaText="Create Event"
  ctaAction={() => navigate('/events/new')}
/>

// With custom icon
<EmptyState
  title="No sessions available"
  description="Check back later for upcoming sessions."
  icon={<CalendarIcon className="h-12 w-12" />}
  ctaText="Schedule Session"
  ctaAction={handleSchedule}
/>
```

**Integration Example:**

```jsx
function EventsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents().then(data => {
      setEvents(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return <SkeletonLoader variant="card" count={4} />;
  }

  if (events.length === 0) {
    return (
      <EmptyState
        title="No events found"
        description="Create your first event to share with the community."
        ctaText="Create Event"
        ctaAction={() => navigate('/events/new')}
      />
    );
  }

  return (
    <div>
      {events.map(event => <EventCard key={event.id} {...event} />)}
    </div>
  );
}
```

---

## Design Principles

### Skeleton Loaders
- **Minimal**: No heavy animations, just subtle pulse effect
- **Accurate**: Match the general layout of actual content
- **Consistent**: Use same skeleton for similar content types
- **Fast**: Lightweight components that don't impact performance

### Empty States
- **Clear**: Direct, helpful messaging
- **Actionable**: Include CTA when users can take action
- **Friendly**: Supportive tone without being overly playful
- **Accessible**: Proper semantic HTML and ARIA labels

---

## When to Use

### Use SkeletonLoader when:
- Initial page load with async data
- Pagination loading
- Infinite scroll loading
- Filter/search results loading
- Data refresh operations

### Use EmptyState when:
- No search results found
- Empty collections (no blogs, events, etc.)
- Cleared filters showing no results
- User has no data yet (first-time experience)
- Error states (with appropriate messaging)

---

## Future Pages Integration

These components are designed to be easily integrated into:

- **Blogs Page**: Use `card` variant skeleton + blog-specific empty state
- **Events Page**: Use `card` or `list` variant + event-specific empty state
- **Sessions Page**: Use `list` variant + session-specific empty state
- **Admin Tables**: Use `table` variant + admin-specific empty state
- **Forms**: Use `form` variant while data loads

---

## Testing

All components include `data-testid` attributes for testing:

```jsx
// EmptyState CTA button
data-testid="empty-state-cta-button"

// Demo buttons (Home page)
data-testid="demo-loading-button"
data-testid="demo-empty-button"
```

---

## Dependencies

These components use:
- `@/components/ui/skeleton` - Base skeleton primitive
- `@/components/ui/card` - Card wrapper component
- `@/components/ui/button` - CTA button styling

No additional dependencies required.
