import jwt from "jsonwebtoken";

export async function getTokenData(request) {
  try {
    const token = request.cookies.get("token")?.value || "";

    if (!token) {
      return null;
    }

    const data = await jwt.verify(token, process.env.TOKEN_SECRET);

    const userId = data?.id;
    return userId;
  } catch (error) {
    console.log(error.message);
    throw Error(error);
  }
}
