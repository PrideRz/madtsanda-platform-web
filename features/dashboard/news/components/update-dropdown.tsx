"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Pencil } from "lucide-react";
import Link from "next/link";
import { DeleteNews } from "./delete-news";

export function UpdateDropdown({ id }: { id: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-9 p-0 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
          aria-label="Menu opsi berita"
        >
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40" align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Tindakan</DropdownMenuLabel>
          <DropdownMenuItem asChild>
            <Link
              href={`/dashboard/news/edit/${id}`}
              className="flex w-full cursor-pointer items-center gap-2"
            >
              <Pencil className="size-4" />
              Edit berita
            </Link>
          </DropdownMenuItem>
          <DeleteNews id={id} />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
