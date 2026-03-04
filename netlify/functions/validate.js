exports.handler = async function (event) {
  const email = event.queryStringParameters?.email || '';

  if (!email) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Email parameter is required' }),
    };
  }

  const API_KEY = 'ema_live_PUo7DcPAwljdQi44QMkXi6bkwHevobzIWLriPsSM';
  const url = `https://api.emailvalidation.io/v1/info?apikey=${API_KEY}&email=${encodeURIComponent(email)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to reach validation API', detail: err.message }),
    };
  }
};
