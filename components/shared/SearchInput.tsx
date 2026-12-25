"use client";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
function SearchInput() {
  return (
    <div className="flex items-center  px-3 py-2 text-text-secondary  font-medium border border-border-subtle rounded-xl w-65">
      <Search className="size-4" />
      <Input
        id="search-input"
        className="border-none outline-0 focus:border-none focus-visible:ring-0  text-action-primary font-medium"
        placeholder="Search prodcuts"
      />
    </div>
  );
}

export default SearchInput;
