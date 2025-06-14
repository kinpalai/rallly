import { apiError } from "../../middleware/api-error";

const API_DOCS_URL = "https://support.kinpal.com/api-reference/introduction";

function gone() {
  return Response.json(
    apiError(
      "GONE",
      `The private API has been removed. Use https://api.kinpal.com/v1 instead. Documentation: ${API_DOCS_URL}`,
    ),
    { status: 410, headers: { Link: `<${API_DOCS_URL}>; rel="help"` } },
  );
}

export const GET = gone;
export const POST = gone;
export const PUT = gone;
export const PATCH = gone;
export const DELETE = gone;
