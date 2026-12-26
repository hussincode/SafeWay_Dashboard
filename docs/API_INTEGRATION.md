# API Integration Report (Verified against SafeWayBack)

Base URL: `VITE_API_BASE_URL` (default `http://localhost:5143`).

## Verified Existing Endpoints

| Endpoint | Method | Purpose | Status in React App |
| --- | --- | --- | --- |
| `/api/auth/login` | `POST` | JWT authentication (`LoginRequest` -> `LoginResponse`) | Integrated |
| `/api/admin/dashboard-summary` | `GET` | Stats + Buses + Activities summary | Integrated |
| `/api/admin/stats` | `GET` | KPI stat cards | Available via `adminApi` |
| `/api/admin/buses` | `GET` | Fleet list with occupancy & next stop | Integrated |
| `/api/admin/activities` | `GET` | Recent boarding/subscription activities | Integrated |
| `/api/admin/drivers` | `GET` | List drivers (`DriverRecordDto[]`) | Integrated |
| `/api/admin/drivers` | `POST` | Add driver (`AddDriverRequestDto`) | Integrated |
| `/api/admin/drivers/{id}` | `PUT` | Update driver & bus/route link | Integrated |
| `/api/admin/drivers/{id}` | `DELETE` | Unassign driver from bus & delete | Integrated |
| `/api/admin/students` | `GET` | List students with latest subscription | Integrated |
| `/api/admin/students` | `POST` | Add student | Integrated |
| `/api/routechangerequests/routes` | `GET` | List active routes with bus/driver/stops | Integrated |
| `/api/routechangerequests/stations` | `GET` | List active stations with schedules | Integrated |
| `/api/station/approve/{id}` | `PUT` | Approve/reject station request | Available via `adminApi` |
| `/api/subscription/update/{id}` | `PUT` | Update subscription status | Available via `adminApi` |
| `/api/notifications/user/{userId}` | `GET` | User notifications | Available via `adminApi` |

## Security Note
In the current `SafeWayBack`, `AdminController`, `RouteChangeRequestsController`, `StationController`, and `SubscriptionController` do **not** yet have `[Authorize(Roles = "...")]` attributes. Backend role enforcement MUST be added before production deployment.
