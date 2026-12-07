import { Trash, Trash2Icon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { deleteResearchAction } from "../actions/delete";
import { toast } from "sonner";

export function DeleteResearch({ id }: { id: string }) {
  async function handleDelete() {
    const result = await deleteResearchAction(id);
    if (result) {
      toast.success("Penelitian berhasil dihapus");
    }
  }
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="flex w-full flex-row items-center gap-2 mt-1" size={'sm'}>
          Hapus penelitian
          <Trash className="size-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Hapus penelitian ini?</AlertDialogTitle>
          <AlertDialogDescription>
            Penelitian yang dihapus tidak dapat dipulihkan. Pastikan data yang dipilih sudah benar.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Batal</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={async () => handleDelete()}
          >
            Hapus
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
