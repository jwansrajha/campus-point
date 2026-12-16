# Campus Point

A university lost-and-found backend. Students can browse reports about lost or found items and close their own reports when an item is returned.

- [Day 21 — Project idea and domain model](docs/day-21.md)
- [Day 22 — Architecture and UML diagrams](docs/day-22.md)
- [Day 23 — Spring Boot and dependency injection](docs/day-23.md)
- [Day 24 — First REST endpoint](docs/day-24.md)

## Run the project

Use JDK 17 or 21 and Maven 3.6.3 or later. From the repository root:

```bash
mvn clean package
java -jar backend/target/campus-point-0.0.1-SNAPSHOT.jar --server.port=8086 --server.address=127.0.0.1
```

Open [the local website](http://127.0.0.1:8086/) or [the reports API](http://127.0.0.1:8086/api/reports).
Spring Boot serves the frontend from the same port. The sample reports are in memory; there is no database yet.

## Project structure

- [backend/](backend/): Spring Boot, layered Java code, and an HTTP response contract test.
- [frontend/](frontend/): the Reports feature, shared styles, and frontend tests. It uses HTML, CSS, and JavaScript modules.
- [docs/](docs/): training notes, [architecture and folder map](docs/architecture.md), and [image credits](docs/image-credits.md).

```bash
mvn test
npm --prefix frontend test
```
