# Day 22 — Software design and architecture

| Layer | Responsibility |
| --- | --- |
| Controller | Receive requests and return responses |
| Service | Apply report rules and coordinate work |
| Repository | Store and retrieve reports |
| Model | Represent reports, their types and their statuses |

Reports are the main module. Accounts are a planned module for Day 29.

## Class diagram

```mermaid
classDiagram
    ReportController --> ReportService
    ReportService --> ReportRepository
    ReportRepository ..> Report
    Report --> ReportType
    Report --> ReportStatus
    class Report {
        +resolve()
    }
    class ReportType {
        <<enumeration>>
        LOST
        FOUND
    }
    class ReportStatus {
        <<enumeration>>
        OPEN
        RESOLVED
    }
```

## Sequence diagram — planned report creation

```mermaid
sequenceDiagram
    actor Student
    participant Controller as ReportController
    participant Service as ReportService
    participant Repository as ReportRepository
    Student->>Controller: Submit a lost-item report
    Controller->>Service: Create report
    Service->>Service: Check rules and set status OPEN
    Service->>Repository: Save report
    Repository-->>Service: Saved report
    Service-->>Controller: Saved report
    Controller-->>Student: 201 Created
```

## Design pattern families

| Family | Focus | Example |
| --- | --- | --- |
| Creational | How objects are created | Factory Method provides an overridable method for creating a product. |
| Structural | How objects and classes are composed | Adapter translates an external interface into one the app expects. |
| Behavioral | How objects collaborate | Strategy lets callers use interchangeable implementations of a behavior. |
