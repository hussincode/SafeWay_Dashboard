import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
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
import type { StudentRecordDto } from "@/types/api";

const studentSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  uniqueID: z.string().trim().optional(),
  grade: z.string().trim().min(1, "Grade is required."),
  busNumber: z.string().trim().min(1, "Bus number is required."),
  routeName: z.string().trim().min(1, "Route name is required."),
});

type StudentFormValues = z.infer<typeof studentSchema>;

export function StudentsPage() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["admin", "students"],
    queryFn: () => adminApi.getStudents(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      fullName: "",
      uniqueID: "",
      grade: "Grade 10",
      busNumber: "BUS-101",
      routeName: "Route A - Downtown",
    },
  });

  const createMutation = useMutation({
    mutationFn: (values: StudentFormValues) =>
      adminApi.addStudent({
        fullName: values.fullName,
        uniqueID: values.uniqueID ?? "",
        grade: values.grade,
        busNumber: values.busNumber,
        routeName: values.routeName,
      }),
    onSuccess: () => {
      toast.success("Student added successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "students"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-summary"] });
      setDialogOpen(false);
      reset();
    },
    onError: (err) => toast.error(formatApiError(err, "Failed to add student.")),
  });

  const columns: ColumnDef<StudentRecordDto>[] = [
    {
      accessorKey: "uniqueID",
      header: "Student ID",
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
        <span className="font-medium text-zinc-100">{row.original.fullName}</span>
      ),
    },
    {
      accessorKey: "grade",
      header: "Grade",
      cell: ({ row }) => (
        <span className="text-zinc-300">{row.original.grade || "—"}</span>
      ),
    },
    {

      accessorKey: "busNumber",
      header: "Bus",
      cell: ({ row }) => (
        <span className="text-zinc-300 tabular-nums">
          {row.original.busNumber}
        </span>
      ),
    },
    {
      accessorKey: "routeName",
      header: "Route",
      cell: ({ row }) => (
        <span className="text-zinc-400">{row.original.routeName}</span>
      ),
    },
    {
      accessorKey: "subscriptionStatus",
      header: "Subscription",
      cell: ({ row }) => (
        <StatusBadge
          label={row.original.subscriptionStatus}
          variant={variantFromStatus(row.original.subscriptionStatus)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Students"
        description="Manage student profiles and monitor latest subscription statuses."
        actions={
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        }
      />



      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Failed to load students.")}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchPlaceholder="Search by name, ID, bus, or route..."
        emptyTitle="No students registered"
        emptyDescription="Add a student using the button above or verify backend connectivity."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Student</DialogTitle>
            <DialogDescription>
              Creates a student record via <code>POST /api/admin/students</code>.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit((v) => createMutation.mutate(v))}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">
                Full Name
              </label>
              <Input placeholder="e.g. Omar Hassan" {...register("fullName")} />
              {errors.fullName && (
                <p className="text-xs text-red-400">{errors.fullName.message}</p>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Student ID (optional)
                </label>
                <Input placeholder="Auto-generated if empty" {...register("uniqueID")} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Grade
                </label>
                <Input placeholder="Grade 10" {...register("grade")} />
                {errors.grade && (
                  <p className="text-xs text-red-400">{errors.grade.message}</p>
                )}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Bus Number
                </label>
                <Input placeholder="BUS-101" {...register("busNumber")} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Route Name
                </label>
                <Input placeholder="Route A - Downtown" {...register("routeName")} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                Create Student
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
