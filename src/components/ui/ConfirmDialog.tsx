import { ReactNode } from 'react';
import { AlertTriangle, Trash2, RotateCcw, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string | ReactNode;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
  icon?: 'trash' | 'restore' | 'warning';
}

const variantStyles = {
  danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  warning: 'bg-warning text-warning-foreground hover:bg-warning/90',
  info: 'bg-primary text-primary-foreground hover:bg-primary/90',
};

const iconMap = {
  trash: Trash2,
  restore: RotateCcw,
  warning: AlertTriangle,
};

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  icon = 'warning',
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  const Icon = iconMap[icon];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-foreground/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-card rounded-xl shadow-lg border border-border animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className={cn(
              "p-3 rounded-full",
              variant === 'danger' && "bg-destructive/10",
              variant === 'warning' && "bg-warning/10",
              variant === 'info' && "bg-primary/10"
            )}>
              <Icon
                size={24}
                className={cn(
                  variant === 'danger' && "text-destructive",
                  variant === 'warning' && "text-warning",
                  variant === 'info' && "text-primary"
                )}
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <div className="mt-2 text-sm text-muted-foreground">{message}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-muted/30 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-colors", variantStyles[variant])}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
