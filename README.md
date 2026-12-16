# Campus Point

A university lost-and-found backend. Students can browse reports about lost or found items and close their own reports when an item is returned.

- [Day 21 — Project idea and domain model](docs/day-21.md)
- [Day 22 — Architecture and UML diagrams](docs/day-22.md)
- [Day 23 — Spring Boot and dependency injection](docs/day-23.md)

## Run the Day 23 project

Use JDK 17 or 21 and Maven 3.6.3 or later.

```bash
mvn package
mvn spring-boot:run
```

Startup loads the three report beans and starts the embedded web server. The first HTTP route is scheduled for Day 24.
