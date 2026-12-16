# Day 23 — Spring Boot and dependency injection

Spring provides the application container and dependency injection. Spring Boot adds starters, auto-configuration and an embedded web server so the application can start from main().

The main class lives in ps.campuspoint so component scanning finds the packages below it. Spring creates the ReportRepository bean, supplies it to the ReportService constructor, and supplies the resulting service to the ReportController constructor.

1. main() calls SpringApplication.run().
2. Spring Boot configures the application context and discovers components.
3. Spring creates the beans and supplies their constructor dependencies.
4. The embedded web server is ready to receive HTTP requests.

The controller has no routes yet. Day 24 adds the first endpoint, and Day 25 adds persistent storage.
