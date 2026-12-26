import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useAuth } from "@/app/providers/AuthProvider";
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
import type { RouteRecordDto } from "@/types/api";

const routeSchema = z.object({
  name: z.string().trim().min(2, "Route name is required."),
  isActive: z.boolean(),
});

type RouteFormValues = z.infer<typeof routeSchema>;

export function RoutesPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";
  const queryClient = useQueryClient();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<RouteRecordDto | null>(null);
  const [deleting, setDeleting] = useState<RouteRecordDto | null>(null);

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["admin", "routes"],
    queryFn: () => adminApi.getRoutes(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RouteFormValues>({
    resolver: zodResolver(routeSchema),
    defaultValues: { name: "", isActive: true },
  });

  const openCreate = () => {
    setEditing(null);
    reset({ name: "", isActive: true });
    setModalOpen(true);
  };

  const openEdit = (route: RouteRecordDto) => {
    setEditing(route);
    reset({ name: route.name, isActive: route.status.toUpperCase() === "ACTIVE" });
    setModalOpen(true);
  };

  const saveMutation = useMutation({
    mutationFn: (values: RouteFormValues) =>
      editing
        ? adminApi.updateRoute(editing.id, values)
        : adminApi.addRoute(values),
    onSuccess: () => {
      toast.success(editing ? "Route updated" : "Route added");
      queryClient.invalidateQueries({ queryKey: ["admin", "routes"] });
      setModalOpen(false);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to save route.")),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteRoute(id),
    onSuccess: () => {
      toast.success("Route deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "routes"] });
      setDeleting(null);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to delete route.")),
  });

  const columns: ColumnDef<RouteRecordDto>[] = [
    {
      accessorKey: "name",
      header: "Route Name",
      cell: ({ row }) => (
        <span className="font-medium text-zinc-100">{row.original.name}</span>
      ),
    },
    { accessorKey: "busId", header: "Bus" },
    { accessorKey: "driver", header: "Driver" },
    {
      accessorKey: "stops",
      header: "Stops",
      cell: ({ row }) => (
        <span className="tabular-nums text-zinc-300">{row.original.stops}</span>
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
    ...(isAdmin
      ? [
          {
            id: "actions",
            header: "Actions",
            enableSorting: false,
            cell: ({ row }: { row: { original: RouteRecordDto } }) => (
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
          } satisfies ColumnDef<RouteRecordDto>,
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Network"
        title="Routes"
        description={
          isAdmin
            ? "Add, edit, or delete school bus routes."
            : "Active school bus routes (read-only for Super Admin)."
        }
        actions={
          isAdmin ? (
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Add Route
            </Button>
          ) : undefined
        }
      />

      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Failed to load routes.")}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchPlaceholder="Search routes by name, bus, or driver..."
      />

      {isAdmin && (
        <>
          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Route" : "Add Route"}</DialogTitle>
                <DialogDescription>
                  Enter the route name and operational status.
                </DialogDescription>
              </DialogHeader>
              <form
                onSubmit={handleSubmit((v) => saveMutation.mutate(v))}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Route Name <span className="text-red-400">*</span>
                  </label>
                  <Input
                    placeholder="e.g. Route F - Heliopolis"
                    required
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-white/20 bg-zinc-900 accent-red-600"
                    {...register("isActive")}
                  />
                  Active route
                </label>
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
                    {editing ? "Save Changes" : "Add Route"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Delete Route?</DialogTitle>
                <DialogDescription>
                  This will unlink buses from <strong>{deleting?.name}</strong>{" "}
                  and delete it from SQL Server.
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
        </>
      )}
    </div>
  );
}
