import { AlertCircle, RefreshCcw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ErrorDisplay({ reset }: { reset: () => void }) {
  return (
    <Alert variant="destructive" className="flex flex-col items-center text-center py-6 gap-4">
      <AlertCircle className="h-5 w-5" />
      <div>
        <AlertTitle className="text-lg">Generation Failed</AlertTitle>
        <AlertDescription>
          Gemini couldn't process that request. It might be a connection issue or an invalid destination.
        </AlertDescription>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={reset}
        className="mt-2 border-destructive/50 hover:bg-destructive/10"
      >
        <RefreshCcw className="mr-2 h-4 w-4" />
        Try Again
      </Button>
    </Alert>
  );
}
