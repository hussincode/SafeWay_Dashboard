import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Bus,
  ChevronDown,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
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
import type { DriverRecordDto } from "@/types/api";

const driverSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  phone: z.string().trim().min(6, "Phone number is required."),
  busNumber: z.string().trim().min(1, "Please select a bus."),
  routeName: z.string().trim().min(1, "Please select a station."),
});

type DriverFormValues = z.infer<typeof driverSchema>;

export function DriversPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<DriverRecordDto | null>(null);
  const [deleting, setDeleting] = useState<DriverRecordDto | null>(null);

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["admin", "drivers"],
    queryFn: () => adminApi.getDrivers(),
  });

  const { data: buses = [] } = useQuery({
    queryKey: ["admin", "buses"],
    queryFn: () => adminApi.getBuses(),
  });

  const { data: stations = [] } = useQuery({
    queryKey: ["admin", "stations"],
    queryFn: () => adminApi.getStations(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DriverFormValues>({
    resolver: zodResolver(driverSchema),
  });

  const busOptions = Array.from(
    new Set([
      ...buses.map((b) => b.id),
      ...(editing?.busId ? [editing.busId] : []),
    ]),
  );

  const stationOptions = Array.from(
    new Set([
      ...stations.map((s) => s.name),
      ...(editing?.route ? [editing.route] : []),
    ]),
  );

  const openCreate = () => {
    setEditing(null);
    reset({
      fullName: "",
      phone: "",
      busNumber: "",
      routeName: "",
    });
    setModalOpen(true);
  };

  const openEdit = (driver: DriverRecordDto) => {
    setEditing(driver);
    reset({
      fullName: driver.fullName,
      phone: driver.phone,
      busNumber: driver.busId,
      routeName: driver.route,
    });
    setModalOpen(true);
  };

  const saveMutation = useMutation({
    mutationFn: (values: DriverFormValues) =>
      editing
        ? adminApi.updateDriver(editing.id, values)
        : adminApi.addDriver(values),
    onSuccess: () => {
      toast.success(editing ? "Driver updated" : "Driver created");
      queryClient.invalidateQueries({ queryKey: ["admin", "drivers"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "buses"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-summary"] });
      setModalOpen(false);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to save driver.")),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteDriver(id),
    onSuccess: () => {
      toast.success("Driver deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "drivers"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "buses"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-summary"] });
      setDeleting(null);
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to delete driver.")),
  });

  const columns: ColumnDef<DriverRecordDto>[] = [
    {
      accessorKey: "driverId",
      header: "Driver ID",
      cell: ({ row }) => (
        <span className="font-mono text-xs text-zinc-300">
          {row.original.driverId}
        </span>
      ),
    },
    {
      accessorKey: "fullName",
      header: "Full Name",
      cell: ({ row }) => (
        <span className="font-medium text-zinc-100">{row.original.fullName}</span>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => (
        <span className="text-zinc-300 tabular-nums">
          {row.original.phone || "—"}
        </span>
      ),
    },
    {
      accessorKey: "busId",
      header: "Bus",
      cell: ({ row }) => (
        <span className="text-zinc-300">{row.original.busId}</span>
      ),
    },
    {
      accessorKey: "route",
      header: "Station / Route",
      cell: ({ row }) => (
        <span className="text-zinc-400">{row.original.route}</span>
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

  const selectClassName =
    "h-9 w-full appearance-none rounded-lg border border-white/10 bg-[#0f0f13] pl-9 pr-9 text-sm text-zinc-100 transition-colors focus-visible:outline-none focus-visible:border-red-500/60 focus-visible:ring-2 focus-visible:ring-red-500/20 cursor-pointer";

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Drivers"
        description="Full CRUD connected to GET, POST, PUT, DELETE /api/admin/drivers."
        actions={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Add Driver
          </Button>
        }
      />

      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Failed to load drivers.")}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchPlaceholder="Search drivers by name, ID, bus, or station..."
        emptyTitle="No drivers found"
        emptyDescription="Add your first driver to assign them to a bus and station."
      />

      {/* Add / Edit Dialog */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Driver" : "Add Driver"}</DialogTitle>
            <DialogDescription>
              All fields are required. Select the bus and station from the lists
              below.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit((v) => saveMutation.mutate(v))}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">
                Full Name <span className="text-red-400">*</span>
              </label>
              <Input
                placeholder="e.g. Khalid Hassan"
                required
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-xs text-red-400">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <Input
                placeholder="+20 100 000 0000"
                required
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-xs text-red-400">{errors.phone.message}</p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {/* Bus Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Bus <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Bus className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <select
                    required
                    className={selectClassName}
                    {...register("busNumber")}
                  >
                    <option value="" className="bg-[#121217] text-zinc-400">
                      Select a bus...
                    </option>
                    {busOptions.map((bus) => (
                      <option
                        key={bus}
                        value={bus}
                        className="bg-[#121217] text-zinc-100"
                      >
                        {bus}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                </div>
                {errors.busNumber && (
                  <p className="text-xs text-red-400">
                    {errors.busNumber.message}
                  </p>
                )}
              </div>

              {/* Station Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Station <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <select
                    required
                    className={selectClassName}
                    {...register("routeName")}
                  >
                    <option value="" className="bg-[#121217] text-zinc-400">
                      Select a station...
                    </option>
                    {stationOptions.map((station) => (
                      <option
                        key={station}
                        value={station}
                        className="bg-[#121217] text-zinc-100"
                      >
                        {station}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                </div>
                {errors.routeName && (
                  <p className="text-xs text-red-400">
                    {errors.routeName.message}
                  </p>
                )}
              </div>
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
                {editing ? "Save Changes" : "Create Driver"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Driver?</DialogTitle>
            <DialogDescription>
              This will unassign <strong>{deleting?.fullName}</strong> from any
              linked bus and remove their account from SQL Server.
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
