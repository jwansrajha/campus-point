# Campus Point

A university lost-and-found backend. Students can browse reports about lost or found items and close their own reports when an item is returned.

- [Day 21 — Project idea and domain model](docs/day-21.md)
- [Day 22 — Architecture and UML diagrams](docs/day-22.md)
- [Day 23 — Spring Boot and dependency injection](docs/day-23.md)
- [Day 24 — First REST endpoint](docs/day-24.md)

## Run the project

Use JDK 17 or 21 and Maven 3.6.3 or later.

```bash
mvn package
mvn spring-boot:run
```

Startup loads the three report beans and starts the embedded web server. Send a GET request to see the sample reports.

```bash
curl -i http://localhost:8080/api/reports
```

## Campus Point website

Open `http://localhost:8080/` after starting Spring Boot. The page loads the reports from the REST endpoint and provides search and Lost/Found filters. If you start the app on another port, open that port at the root path.
