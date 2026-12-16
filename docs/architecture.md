# Campus Point architecture

## Backend: layers

Under `backend/src/main/java/ps/campuspoint/`:

| Package | Responsibility |
| --- | --- |
| `controllers` | Handles HTTP requests and returns response DTOs |
| `services` / `services/impl` | Service contracts and application logic |
| `repositories` | Spring Data JPA interfaces for database access |
| `entities` | JPA entities mapped to PostgreSQL tables |
| `enums` | Report type and status values |
| `dtos/response` | Public HTTP response shape |
| `mappers` | Maps the JPA entity to the response DTO |

`GET /api/reports → ReportController → ReportService → DefaultReportService → ReportRepository → Hibernate → PostgreSQL`

The service maps persisted reports to `ReportResponse` before returning to the controller. Spring Data implements `ReportRepository` at runtime. The frontend continues to use the same REST response.

## Frontend: feature and component hierarchy

```text
frontend/
├── index.html
├── features/reports/
│   ├── reports-page.js
│   ├── components/report-board/           # parent: load and render the list
│   │   ├── report-board.js
│   │   └── children/
│   │       ├── report-card/               # child: render one report
│   │       └── report-controls/           # child: search and type filter
│   ├── services/reports-api.js
│   ├── utils/report-filters.js
│   ├── data/report-images.js
│   ├── assets/images/
│   └── styles/
├── shared/styles/
└── tests/
```

The parent loads data through the Reports API service, passes report data to cards, and re-renders when the controls child calls back. The HTML owns the card template. The JavaScript modules implement these components without adding a framework. Maven packages the frontend into Spring Boot's static resources, so the UI and API share the same origin.
