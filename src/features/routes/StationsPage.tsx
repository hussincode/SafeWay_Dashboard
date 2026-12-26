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
import { StatusBadge } from "@/components/common/StatusBadge";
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
import type { StationRecordDto } from "@/types/api";

const stationSchema = z.object({
  name: z.string().trim().min(2, "Station name is required."),
  isActive: z.boolean(),
});

type StationFormValues = z.infer<typeof stationSchema>;

export function StationsPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";
  const queryClient = useQueryClient();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<StationRecordDto | null>(null);
  const [deleting, setDeleting] = useState<StationRecordDto | null>(null);

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["admin", "stations"],
    queryFn: () => adminApi.getStations(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StationFormValues>({
    resolver: zodResolver(stationSchema),
    defaultValues: { name: "", isActive: true },
  });

  const openCreate = () => {
    setEditing(null);
    reset({ name: "", isActive: true });
    setModalOpen(true);
  };

  const openEdit = (station: StationRecordDto) => {
    setEditing(station);
    reset({ name: station.name, isActive: true });
    setModalOpen(true);
  };

  const saveMutation = useMutation({
    mutationFn: (values: StationFormValues) =>
      editing
        ? adminApi.updateStation(editing.id, values)
        : adminApi.addStation(values),
    onSuccess: () => {
      toast.success(editing ? "Station updated" : "Station added");
      queryClient.invalidateQueries({ queryKey: ["admin", "stations"] });
      setModalOpen(false);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to save station.")),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteStation(id),
    onSuccess: () => {
      toast.success("Station deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "stations"] });
      setDeleting(null);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to delete station.")),
  });

  const columns: ColumnDef<StationRecordDto>[] = [
    {
      accessorKey: "name",
      header: "Station Name",
      cell: ({ row }) => (
        <span className="font-medium text-zinc-100">{row.original.name}</span>
      ),
    },
    {
      accessorKey: "scheduledTime",
      header: "Pickup Time",
      cell: ({ row }) => (
        <span className="font-mono text-xs text-zinc-300">
          {row.original.scheduledTime || "—"}
        </span>
      ),
    },
    {
      accessorKey: "students",
      header: "Students",
      cell: ({ row }) => (
        <span className="tabular-nums text-zinc-300">
          {row.original.students}
        </span>
      ),
    },
    {
      accessorKey: "routes",
      header: "Linked Routes",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1.5">
          {row.original.routes.length === 0 ? (
            <span className="text-zinc-500">Unlinked</span>
          ) : (
            row.original.routes.map((route) => (
              <StatusBadge
                key={route}
                label={route}
                variant="neutral"
                dot={false}
              />
            ))
          )}
        </div>
      ),
    },
    ...(isAdmin
      ? [
          {
            id: "actions",
            header: "Actions",
            enableSorting: false,
            cell: ({ row }: { row: { original: StationRecordDto } }) => (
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
          } satisfies ColumnDef<StationRecordDto>,
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Network"
        title="Stations"
        description={
          isAdmin
            ? "Add, edit, or delete pickup stations."
            : "Pickup stops and route schedules (read-only for Super Admin)."
        }
        actions={
          isAdmin ? (
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Add Station
            </Button>
          ) : undefined
        }
      />

      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Failed to load stations.")}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchPlaceholder="Search stations..."
      />

      {isAdmin && (
        <>
          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editing ? "Edit Station" : "Add Station"}
                </DialogTitle>
                <DialogDescription>
                  Enter the station name and operational status.
                </DialogDescription>
              </DialogHeader>
              <form
                onSubmit={handleSubmit((v) => saveMutation.mutate(v))}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Station Name <span className="text-red-400">*</span>
                  </label>
                  <Input
                    placeholder="e.g. City Center Station"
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
                  Active station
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
                    {editing ? "Save Changes" : "Add Station"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Delete Station?</DialogTitle>
                <DialogDescription>
                  This will unlink students and route stops from{" "}
                  <strong>{deleting?.name}</strong> and delete it from SQL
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
