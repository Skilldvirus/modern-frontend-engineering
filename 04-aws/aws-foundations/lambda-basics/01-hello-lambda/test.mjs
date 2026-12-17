
import { handler, postHandler} from "./index.mjs";

const mockContext = {
  awsRequestId: "mock-request-id",
  getRemainingTimeInMillis: () => 30000,
};

const postEvent = {
  version: "2.0",
  routeKey: "POST /employees",
  rawPath: "/employees",
  headers: {
    "content-type": "application/json"
  },
  body: JSON.stringify({
    name: "John Doe",
    age: 30
  }),
  isBase64Encoded: false
};

const postResponse = await handler(postEvent, mockContext);
console.log("POST Response:", postResponse);

const getEvent = {
  version: "2.0",
  routeKey: "GET /employees/{id}",
  rawPath: "/employees/12345",
  pathParameters: {
    id: "12345"
  }
};

const getResponse = await handler(getEvent, mockContext);
console.log("GET Response:", getResponse);

const invalidRouteEvent = {
  version: "2.0",
  routeKey: "GET /invalid-route",
  rawPath: "/invalid-route"
};

const invalidRouteResponse = await handler(invalidRouteEvent, mockContext);
console.log("Invalid Route Response:", invalidRouteResponse);


const invalidPostEvent = {
  version: "2.0",
  routeKey: "POST /employees",
  rawPath: "/employees",
  headers: {
    "content-type": "application/json"
  },
  body: JSON.stringify({
    name: "Jane Doe"
  }),
  isBase64Encoded: false
};

const invalidPostResponse = await handler(invalidPostEvent, mockContext);
console.log("Invalid POST Response:", invalidPostResponse);
