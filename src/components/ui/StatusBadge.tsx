import { cn } from '@/lib/utils';
import { Blog } from '@/types/blog';

interface StatusBadgeProps {
  status: Blog['status'];
  className?: string;
}

const statusStyles: Record<Blog['status'], string> = {
  published: 'bg-success/10 text-success border-success/20',
  draft: 'bg-warning/10 text-warning border-warning/20',
  archived: 'bg-muted text-muted-foreground border-muted',
};

const statusLabels: Record<Blog['status'], string> = {
  published: 'Published',
  draft: 'Draft',
  archived: 'Archived',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border",
        statusStyles[status],
        className
      )}
    >
      {statusLabels[status]}
    </span>
  );
}
