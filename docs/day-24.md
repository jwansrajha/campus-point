# Day 24 — REST APIs and build tools

| Approach | How a client asks for data |
| --- | --- |
| REST | Send an HTTP request to a resource URL such as GET /api/reports. |
| SOAP | Send a structured XML message in a SOAP envelope. |
| GraphQL | Send a query that selects the fields to return. |

Maven uses the XML POM to declare dependencies and build settings. Gradle uses a Kotlin or Groovy build script. Campus Point uses Maven. The Spring Boot web starter provides Spring MVC and JSON conversion.

## First endpoint

`GET /api/reports` returns HTTP 200 and a JSON array of two sample reports. The repository supplies fixed examples for Day 24.

1. `@RestController` marks the class as an HTTP controller whose return values are written to the response body.
2. `@RequestMapping("/api/reports")` sets the controller's URL prefix.
3. `@GetMapping` maps GET requests at that URL to `getReports()`.
4. The controller calls the service, the service calls the repository, and Spring serializes the resulting list to JSON.

`@PathVariable` reads a value from a URL segment, `@RequestParam` reads a query parameter, and `@RequestBody` reads the request body.
