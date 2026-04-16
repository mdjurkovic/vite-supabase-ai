import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TravelFormProps {
  onSearch: (destination: string) => void;
}

export function TravelForm({ onSearch }: TravelFormProps) {
  return (
    <form
      action={(formData) => onSearch(formData.get("destination") as string)}
      className="flex w-full max-w-sm items-center space-x-2 mx-auto"
    >
      <Input name="destination" placeholder="Try 'Straja' or 'Sarajevo'..." required />
      <Button type="submit">Plan Trip</Button>
    </form>
  );
}
