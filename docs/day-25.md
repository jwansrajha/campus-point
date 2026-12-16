# Day 25 — ORM and the data layer

Campus Point now stores reports in the `reports` table. Each `Report` entity maps to one row. Only `Report` is an entity. `ReportType` and `ReportStatus` are enums stored as strings in two columns.

| Tool | Role in Campus Point |
| --- | --- |
| JDBC | The driver connects Java to PostgreSQL and sends SQL. With plain JDBC, application code prepares SQL and maps result rows. |
| JPA | The specification that defines entity mapping and persistence APIs. |
| Hibernate | The JPA implementation that maps reports and executes database operations through JDBC. |
| Spring Data JPA | Provides the runtime implementation of `ReportRepository extends JpaRepository<Report, Long>`. |

`schema.sql` creates the table on startup. Hibernate validates the mapping. The demo rows retain the IDs used by the frontend photos, and generated IDs start at 3. Restarting does not insert duplicate demo rows or overwrite existing rows.

`GET /api/reports` travels through the controller, service interface and implementation, repository, Hibernate, and PostgreSQL. The service uses the existing mapper and returns the same response DTO.

## Check the database

With the app running against PostgreSQL, use the pgAdmin Query Tool on `campus_point`:

```sql
SELECT id, title, building, type, status
FROM reports
ORDER BY id;
```

The two rows also appear at `http://127.0.0.1:8086/`. The existing API contract test checks the original response, and a second test saves a report and checks that the endpoint reads it from the database.
