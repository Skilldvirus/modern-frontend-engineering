
export const handler = async (event, context) => {
  switch (event.routeKey) {
    case "GET /employees/{id}":
      return getHandler(event, context);

    case "POST /employees":
      return postHandler(event, context);

    default:
      return {
        statusCode: 404,
        body: JSON.stringify({
          success: false,
          message: "Route not found"
        })
      };
  }
};



export const getHandler = async (event) => {
  const employeeId = event.pathParameters?.id;

  if (!employeeId) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        success: false,
        message: "Employee ID is required"
      })
    };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      success: true,
      message: `Employee with ID ${employeeId} retrieved successfully`
    })
  };
};


export const postHandler = async (event, context) => {
  console.log("POST Event:", event);

  let employee;

  try {
    employee = JSON.parse(event.body || "{}");
  } catch (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        success: false,
        message: "Invalid JSON request body"
      })
    };
  }

  if (
    !employee.name ||
    employee.age === undefined ||
    typeof employee.age !== "number" ||
    !Number.isFinite(employee.age) ||
    employee.age <= 0
  ) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        success: false,
        message: "Invalid employee data"
      })
    };
  }

  return {
    statusCode: 201,
    body: JSON.stringify({
      success: true,
      message: "Employee created successfully",
      data: employee
    })
  };
};
