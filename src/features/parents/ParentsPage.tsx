import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge, variantFromStatus } from "@/components/common/StatusBadge";
import { DataTable } from "@/components/tables/DataTable";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { formatApiError } from "@/lib/utils";
import { adminApi } from "@/services/api/adminApi";
import type { ParentRecordDto } from "@/types/api";

const parentSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  uniqueID: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  password: z.string().trim().optional(),
});

type ParentFormValues = z.infer<typeof parentSchema>;

export function ParentsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ParentRecordDto | null>(null);
  const [deleting, setDeleting] = useState<ParentRecordDto | null>(null);

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["admin", "parents"],
    queryFn: () => adminApi.getParents(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ParentFormValues>({
    resolver: zodResolver(parentSchema),
  });

  const openCreate = () => {
    setEditing(null);
    reset({ fullName: "", uniqueID: "", phone: "", password: "" });
    setModalOpen(true);
  };

  const openEdit = (parent: ParentRecordDto) => {
    setEditing(parent);
    reset({
      fullName: parent.fullName,
      uniqueID: parent.uniqueID,
      phone: parent.phone,
      password: "",
    });
    setModalOpen(true);
  };

  const saveMutation = useMutation({
    mutationFn: (values: ParentFormValues) =>
      editing
        ? adminApi.updateParent(editing.id, {
            fullName: values.fullName,
            phone: values.phone,
          })
        : adminApi.addParent({
            fullName: values.fullName,
            uniqueID: values.uniqueID || undefined,
            phone: values.phone || undefined,
            password: values.password || undefined,
          }),
    onSuccess: () => {
      toast.success(editing ? "Parent updated" : "Parent added to users table");
      queryClient.invalidateQueries({ queryKey: ["admin", "parents"] });
      setModalOpen(false);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to save parent.")),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteParent(id),
    onSuccess: () => {
      toast.success("Parent deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "parents"] });
      setDeleting(null);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to delete parent.")),
  });

  const columns: ColumnDef<ParentRecordDto>[] = [
    {
      accessorKey: "uniqueID",
      header: "Parent ID",
      cell: ({ row }) => (
        <span className="font-mono text-xs text-zinc-300">
          {row.original.uniqueID}
        </span>
      ),
    },
    {
      accessorKey: "fullName",
      header: "Full Name",
      cell: ({ row }) => (
        <span className="font-medium text-zinc-100">
          {row.original.fullName}
        </span>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => (
        <span className="tabular-nums text-zinc-300">
          {row.original.phone || "—"}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <StatusBadge
          label={row.original.status}
          variant={variantFromStatus(row.original.status)}
        />
      ),
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => openEdit(row.original)}
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-red-400 hover:bg-red-500/12 hover:text-red-300"
            onClick={() => setDeleting(row.original)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Parents"
        description="Manage parent accounts directly in dbo.users (synced with the SafeWay mobile app)."
        actions={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Add Parent
          </Button>
        }
      />

      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Failed to load parents.")}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchPlaceholder="Search parents by name, ID, or phone..."
        emptyTitle="No parents found"
        emptyDescription="Add a parent account to sync with the SafeWay app."
      />

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Parent" : "Add Parent"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Update parent details in dbo.users."
                : "Stored directly in dbo.users with role = Parent so the parent can sign in on the mobile app."}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit((v) => saveMutation.mutate(v))}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">
                Full Name
              </label>
              <Input placeholder="e.g. Mohammed Ali" {...register("fullName")} />
              {errors.fullName && (
                <p className="text-xs text-red-400">{errors.fullName.message}</p>
              )}
            </div>

            {!editing && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Parent ID (optional)
                  </label>
                  <Input
                    placeholder="Auto-generated (PAR002)"
                    {...register("uniqueID")}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Initial Password (optional)
                  </label>
                  <Input
                    type="password"
                    placeholder="Default: Parent123"
                    {...register("password")}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">
                Phone Number
              </label>
              <Input placeholder="+20 100 000 0000" {...register("phone")} />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                {editing ? "Save Changes" : "Add Parent"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Parent?</DialogTitle>
            <DialogDescription>
              This will unlink any students connected to{" "}
              <strong>{deleting?.fullName}</strong> and remove their account
              from <code>dbo.users</code>.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={() => deleting && deleteMutation.mutate(deleting.id)}
            >
              {deleteMutation.isPending && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
