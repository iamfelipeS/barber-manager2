"use client";

import { usePathname } from "next/navigation";
import { Button } from "../../_components/ui/button";
import { Input } from "../../_components/ui/input";
import { SearchIcon } from "lucide-react";

interface SearchProps {
  defaultValue?: string;
}

const Search = ({ defaultValue = "" }: SearchProps) => {
  const pathname = usePathname();

  return (
    <form action={pathname === "/barbershops" ? "/barbershops" : "/"} className="flex items-center gap-2">
      <Input
        name="query"
        defaultValue={defaultValue}
        placeholder="Busque por uma barbearia..."
      />
      <Button variant="default" type="submit" aria-label="Buscar barbearias">
        <SearchIcon size={20} />
      </Button>
    </form>
  );
};

export default Search;
