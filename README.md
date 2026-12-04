# nestjs-labs

Hands-on NestJS / TypeScript practice projects.

- **notes-api**: in-memory CRUD REST API for notes. Covers controllers, services, modules, DTO validation with `class-validator`, `PartialType` for update DTOs, `NotFoundException` and custom status codes (`@HttpCode(204)`).
- **wallet-api**: in-memory wallet accounts with deposit/withdraw. Covers business-rule validation (positive integer amounts, insufficient funds), `BadRequestException`/`NotFoundException` and unit tests for controller and service.
- **dashboard-api**: aggregates data from three simulated downstream clients. Covers sequential awaits vs `Promise.all` vs `Promise.allSettled`, error handling (fail-fast vs partial results via a `?fail=` query param) and response timing.
