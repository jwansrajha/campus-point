# Day 21 — Project idea and domain model

A student loses headphones in the Science Building and posts a LOST report. Another student can post a FOUND report about the headphones. The backend will store reports and let students find them from different devices.

| Report field | Meaning |
| --- | --- |
| id | Unique report identifier |
| title | Short item name |
| description | Details about the item |
| building | Where the item was lost or found |
| category | Item category, such as Electronics |
| type | LOST or FOUND |
| status | OPEN or RESOLVED |

A new report starts OPEN. Closing it changes its status to RESOLVED. A user account will eventually own each report. The initial Java model focuses on reports.

## Java review

- Streams: filter reports by status, then use map to extract their titles.
- Threads: independent tasks can run concurrently. A shared mutable list needs coordination if multiple threads can write to it.
- Optional: a lookup can return Optional<Report> because an ID may have no matching report.
- References: assigning a Report variable to another variable copies the reference. Both variables refer to the same object.
- OOP: Report keeps its fields private. resolve() expresses the change from OPEN to RESOLVED.

## SQL review

Assume a future schema with reports.owner_id referencing users.id.

```sql
SELECT u.id, COUNT(*) AS open_report_count
FROM users u
JOIN reports r ON r.owner_id = u.id
WHERE r.status = 'OPEN'
GROUP BY u.id
HAVING COUNT(*) >= 2;
```

JOIN connects each report with its owner. WHERE selects open reports before grouping. GROUP BY makes one group per owner. HAVING keeps groups with at least two open reports.
