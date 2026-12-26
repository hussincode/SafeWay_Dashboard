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
import type { BusDashboardDto } from "@/types/api";

const busSchema = z.object({
  busNumber: z
    .string()
    .trim()
    .min(1, "Bus name / number is required.")
    .max(20, "Bus name / number must be 20 characters or less."),
  isActive: z.boolean(),
});

type BusFormValues = z.infer<typeof busSchema>;

export function BusesPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";
  const queryClient = useQueryClient();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BusDashboardDto | null>(null);
  const [deleting, setDeleting] = useState<BusDashboardDto | null>(null);

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["admin", "buses"],
    queryFn: () => adminApi.getBuses(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BusFormValues>({
    resolver: zodResolver(busSchema),
    defaultValues: { busNumber: "", isActive: true },
  });

  const openCreate = () => {
    setEditing(null);
    reset({ busNumber: "", isActive: true });
    setModalOpen(true);
  };

  const openEdit = (bus: BusDashboardDto) => {
    setEditing(bus);
    reset({
      busNumber: bus.id,
      isActive: bus.status.toUpperCase() === "ACTIVE",
    });
    setModalOpen(true);
  };

  const saveMutation = useMutation({
    mutationFn: (values: BusFormValues) =>
      editing
        ? adminApi.updateBus(editing.id, values)
        : adminApi.addBus(values),
    onSuccess: () => {
      toast.success(editing ? "Bus updated" : "Bus added");
      queryClient.invalidateQueries({ queryKey: ["admin", "buses"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-summary"] });
      setModalOpen(false);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to save bus.")),
  });

  const deleteMutation = useMutation({
    mutationFn: (busNumber: string) => adminApi.deleteBus(busNumber),
    onSuccess: () => {
      toast.success("Bus deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "buses"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-summary"] });
      setDeleting(null);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to delete bus.")),
  });

  const columns: ColumnDef<BusDashboardDto>[] = [
    {
      accessorKey: "id",
      header: "Bus Name / Number",
      cell: ({ row }) => (
        <span className="font-mono text-xs font-medium text-zinc-100">
          {row.original.id}
        </span>
      ),
    },
    { accessorKey: "driver", header: "Assigned Driver" },
    { accessorKey: "route", header: "Route" },
    {
      accessorKey: "occupancy",
      header: "Occupancy",
      cell: ({ row }) => (
        <span className="tabular-nums text-zinc-300">
          {row.original.occupancy}
        </span>
      ),
    },
    {
      accessorKey: "nextStop",
      header: "Next Stop",
      cell: ({ row }) => (
        <span className="text-zinc-400">{row.original.nextStop}</span>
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
            cell: ({ row }: { row: { original: BusDashboardDto } }) => (
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => openEdit(row.original)}
                  title="Edit bus"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-400 hover:bg-red-500/12 hover:text-red-300"
                  onClick={() => setDeleting(row.original)}
                  title="Delete bus"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ),
          } satisfies ColumnDef<BusDashboardDto>,
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fleet"
        title="Buses"
        description={
          isAdmin
            ? "Add, edit, or delete buses in your fleet."
            : "Live bus fleet status, drivers, occupancy, and routes (read-only for Super Admin)."
        }
        actions={
          isAdmin ? (
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Add Bus
            </Button>
          ) : undefined
        }
      />

      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Failed to load buses.")}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchPlaceholder="Search buses by name, driver, or route..."
        emptyTitle="No buses found"
        emptyDescription={
          isAdmin
            ? "Click Add Bus to register your first bus."
            : "No buses are registered yet."
        }
      />

      {/* Add / Edit Dialog (Admin only) */}
      {isAdmin && (
        <>
          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Bus" : "Add Bus"}</DialogTitle>
                <DialogDescription>
                  {editing
                    ? "Update the bus name/number and operational status."
                    : "Enter the name or number of the new bus."}
                </DialogDescription>
              </DialogHeader>
              <form
                onSubmit={handleSubmit((v) => saveMutation.mutate(v))}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Bus Name / Number
                  </label>
                  <Input
                    placeholder="e.g. BUS-102"
                    {...register("busNumber")}
                  />
                  {errors.busNumber && (
                    <p className="text-xs text-red-400">
                      {errors.busNumber.message}
                    </p>
                  )}
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-white/20 bg-zinc-900 accent-red-600"
                    {...register("isActive")}
                  />
                  Active bus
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
                    {editing ? "Save Changes" : "Add Bus"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* Delete Confirmation */}
          <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Delete Bus?</DialogTitle>
                <DialogDescription>
                  This will unassign any students linked to{" "}
                  <strong>{deleting?.id}</strong> and remove the bus from SQL
                  Server.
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
