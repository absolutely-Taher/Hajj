export async function GET(request) {
  const url = new URL(request.url);
  const origin = url.origin;

  // console.log("From pathname route: ", origin);
  return Response.json({ url: origin });
}
