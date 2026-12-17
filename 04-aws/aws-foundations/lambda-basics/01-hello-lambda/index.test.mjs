import { test } from "node:test";
import assert from "node:assert/strict";
import { handler } from "./index.mjs";

test("returns 201 for valid employee details", async () => {
  const response = await handler({
    routeKey: "POST /employees",
    body: JSON.stringify({
      name: "Sumit",
      age: 30
    })
  });

  assert.equal(response.statusCode, 201);
});

test("returns 400 when age is missing", async () => {
  const response = await handler({
    routeKey: "POST /employees",
    body: JSON.stringify({ name: "Sumit" })
  });

  assert.equal(response.statusCode, 400);
});

test("returns 400 for invalid JSON", async () => {
  const response = await handler({
    routeKey: "POST /employees",
    body: "{invalid-json"
  });

  assert.equal(response.statusCode, 400);
});

test("returns 400 when age is not a number", async () => {
  const response = await handler({
    routeKey: "POST /employees",
    body: JSON.stringify({ name: "Sumit", age: "thirty" })
  });

  assert.equal(response.statusCode, 400);
});

test("returns 400 when age is less than or equal to zero", async () => {
  const response = await handler({
    routeKey: "POST /employees",
    body: JSON.stringify({ name: "Sumit", age: -5 })
  });

  assert.equal(response.statusCode, 400);
});

test("when age is zero", async () => {
  const response = await handler({
    routeKey: "POST /employees",
    body: JSON.stringify({ name: "Sumit", age: 0 })
  });

  assert.equal(response.statusCode, 400);
});

test("returns 200 for an employee ID", async () => {
  const response = await handler({
    routeKey: "GET /employees/{id}",
    pathParameters: { id: "12345" }
  });

  assert.equal(response.statusCode, 200);
});

test("returns 400 when the employee ID is missing", async () => {
  const response = await handler({
    routeKey: "GET /employees/{id}"
  });

  assert.equal(response.statusCode, 400);
});

test("returns 404 for an unknown route", async () => {
  const response = await handler({
    routeKey: "GET /unknown"
  });

  assert.equal(response.statusCode, 404);
});