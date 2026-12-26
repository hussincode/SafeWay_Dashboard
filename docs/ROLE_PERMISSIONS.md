# Role & Permissions Matrix

| Capability | Super Admin | Admin | Driver |
| --- | :---: | :---: | :---: |
| Sign in via `/api/auth/login` | Yes | Yes | Yes |
| View Global Ecosystem Overview | Yes | No | No |
| Manage Companies | Yes (backend req.) | No | No |
| Create / Activate / Deactivate Admins | Yes (backend req.) | No | No |
| Assign / Reassign Admins to Companies | Yes (backend req.) | No | No |
| View System Audit Logs | Yes (backend req.) | No | No |
| Manage Global System Settings | Yes (backend req.) | No | No |
| View Operational Dashboard | Yes (no student stats/activity) | Yes | No |
| View **All** Students (`GET /api/admin/students`) | **NO (403)** | Yes | **NO (403)** |
| View **Assigned** Students (`driver-info` / `driver-route`) | **NO** | N/A | Yes |
| Create Students (`POST /api/admin/students`) | **NO (403)** | Yes | **NO (403)** |
| Manage Drivers (Full CRUD) | Yes | Yes | No |
| View Fleet Buses | Yes | Yes | Assigned only |
| View Routes & Stations | Yes | Yes | Assigned only |

> Both frontend route/UI guards **and** backend `[Authorize(Roles = "Admin")]` attributes enforce these rules. Super Admin cannot view student pages, statistics, lists, or boarding activities. Drivers can only view their assigned students and are strictly blocked from creating students.
