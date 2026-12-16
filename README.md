# Campus Point

A university lost-and-found backend. Students can browse reports about lost or found items and close their own reports when an item is returned.

- [Day 21 — Project idea and domain model](docs/day-21.md)
- [Day 22 — Architecture and UML diagrams](docs/day-22.md)
- [Day 23 — Spring Boot and dependency injection](docs/day-23.md)
- [Day 24 — First REST endpoint](docs/day-24.md)
- [Day 25 — PostgreSQL and Spring Data JPA](docs/day-25.md)

## Run the project

Use JDK 17 or 21, Maven 3.6.3 or later, and a running PostgreSQL server. Create a database named `campus_point` in pgAdmin or run `CREATE DATABASE campus_point;` as your PostgreSQL user. Run the following from the repository root with your own PostgreSQL username and password:

```bash
export DB_USERNAME=your_postgres_username
read -rs 'DB_PASSWORD?PostgreSQL password: ' && export DB_PASSWORD
mvn clean package
java -jar backend/target/campus-point-0.0.1-SNAPSHOT.jar --server.port=8086 --server.address=127.0.0.1
```

Open [the local website](http://127.0.0.1:8086/) or [the reports API](http://127.0.0.1:8086/api/reports).
Spring Boot serves the frontend from the same port. It reads reports from PostgreSQL and initializes the table and two demo rows on first startup. The default database URL is `jdbc:postgresql://localhost:5432/campus_point`. Set `DB_URL` if your database uses a different host, port, or name. The password prompt shown above uses macOS zsh. If your local account uses no password, omit the prompt.

The backend tests use an isolated in-memory H2 database with PostgreSQL compatibility mode.

## Project structure

- [backend/](backend/): Spring Boot, layered Java code, and an HTTP response contract test.
- [frontend/](frontend/): the Reports feature, shared styles, and frontend tests. It uses HTML, CSS, and JavaScript modules.
- [docs/](docs/): training notes, [architecture and folder map](docs/architecture.md), and [image credits](docs/image-credits.md).

```bash
mvn test
npm --prefix frontend test
```
