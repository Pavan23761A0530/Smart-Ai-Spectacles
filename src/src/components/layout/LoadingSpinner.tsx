import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]" role="status" aria-label="Loading">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );
}
