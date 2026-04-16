import { ListSection } from "@/components/ListSection";
import { LoadingGrid } from "@/components/LoadingGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from '@tanstack/react-query';
import { getPackingList } from './lib/gemini';
import { useFormStatus } from "react-dom";

export default function App() {

const { pending } = useFormStatus();

const {
    mutate,
    data,
    isPending,
    isError,
    error,
    reset
  } = useMutation({
    mutationFn: (dest: string) => getPackingList(dest),
  });

const handleSearch = (formData: FormData) => {
    const dest = formData.get("destination") as string;
    if (!dest) return;

    // Optional: Clear old results when a new search starts
    if (data) reset();

    mutate(dest);
  };

  return (
    <div className="space-y-12">
      <div className="max-w-4xl mx-auto p-6 md:p-12 space-y-12 min-h-screen">
        <header className="text-center space-y-4">
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-primary animate-in slide-in-from-top-4 duration-700">
            PackAI
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Smart packing for the modern traveler.
          </p>
        </header>

        <form action={handleSearch} className="max-w-lg mx-auto w-full space-y-4">
        <Input name="destination" placeholder="Where to?" className="h-12 text-center text-xl" />

        {/* Button uses isPending */}
        <Button disabled={pending} className="w-full h-12 text-xl">
          {pending ? "Analyzing destination..." : "Generate List"}
        </Button>
      </form>

      {/* 1. Show Skeleton while pending */}
      {pending && <LoadingGrid />}

      {/* 2. Show Error if it fails */}
      {isError && (
        <div className="p-6 bg-red-50 border-2 border-red-200 rounded-3xl text-center">
          <p className="text-red-600 font-bold">Oops! {error.message}</p>
          <Button variant="ghost" onClick={() => reset()} className="mt-2">Try Again</Button>
        </div>
      )}

      {/* 3. Show Results only when we have data and aren't loading new ones */}
      {data && !isPending && (
        <div className="animate-in fade-in zoom-in-95 duration-500">
          <ListSection title="Essentials" items={data.essentials} />
          <ListSection title="Optionals" items={data.optionals} variant="outline" />
        </div>
      )}
      </div>
    </div>
  );
}
