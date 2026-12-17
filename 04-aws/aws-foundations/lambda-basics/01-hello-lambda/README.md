# Hello Lambda: Employee API

This lab demonstrates routing API Gateway HTTP API payload format 2.0 events to
an AWS Lambda handler. The handler is exercised locally with Node.js; no AWS
resources are provisioned by this lab.

## Architecture

```text
HTTP API v2 request event
          |
          v
   Lambda `handler`
      /       \
     v         v
GET employee  POST employee
     \         /
      v       v
   JSON response
```

In a deployed version, API Gateway HTTP API would forward the request event to
Lambda. The handler dispatches on `routeKey`; it reads a GET identifier from
`pathParameters.id` and parses and validates the POST body. This exercise
returns responses directly and does not store data in DynamoDB or another
database. A successful GET therefore confirms route handling only; it does not
look up a persisted employee.

## Endpoints

| Method and route | Request | Success response | Errors |
|---|---|---|---|
| `POST /employees` | JSON body with a truthy `name` and positive finite numeric `age` | `201 Created` with the submitted employee in `data` | `400 Bad Request` for invalid JSON or invalid employee data |
| `GET /employees/{id}` | Employee ID in the path | `200 OK` with a retrieval message containing the ID | `400 Bad Request` when the ID is missing |
| Any other route | — | — | `404 Not Found` with `Route not found` |

Example POST body:

```json
{
  "name": "John Doe",
  "age": 30
}
```

## Run locally

From this directory, run the tests and the request/response examples:

```sh
node --test index.test.mjs
node test.mjs
```

`test.mjs` prints a successful POST, successful GET, invalid-route response,
and invalid-POST response. The screenshots below show these local
Lambda-handler results, not responses from a deployed AWS endpoint.

## Response screenshots

| Case | Screenshot |
|---|---|
| Successful create | ![Local POST success response](./post-success.png) |
| Successful retrieval | ![Local GET success response](./get-success.png) |
| Invalid employee request | ![Local POST error response](./post-invalid.png) |
| Unknown route | ![Local 404 response](./route-not-found.png) |