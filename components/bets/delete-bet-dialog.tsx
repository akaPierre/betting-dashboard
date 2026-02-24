"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";

interface DeleteBetDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  eventName?: string;
}

export function DeleteBetDialog({
  open,
  onConfirm,
  onCancel,
  eventName,
}: DeleteBetDialogProps) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete bet?</AlertDialogTitle>
          <AlertDialogDescription>
            {eventName ? (
              <>
                You are about to delete <strong>{eventName}</strong>. This
                action cannot be undone and will recalculate your metrics.
              </>
            ) : (
              "This action cannot be undone."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}