const mockContext = {
  getRemainingTimeInMillis: () => 2000
};

const handler = async (event, context) => {
  const remainingTime = context.getRemainingTimeInMillis();

  console.log("Remaining time:", remainingTime, "ms");

  if (remainingTime < 3000) {
    return {
      statusCode: 500,
      body: "Insufficient execution time"
    };
  }

  return {
    statusCode: 200,
    body: "Processing completed"
  };
};

const response = await handler({}, mockContext);

console.log(response);