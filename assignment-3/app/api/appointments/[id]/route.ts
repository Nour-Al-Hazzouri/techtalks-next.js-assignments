// Placeholder handler so Next.js recognizes this file as a route module during build.
// Full GET, PATCH, and DELETE handlers will be implemented next.
export async function GET() {
  return Response.json(
    { error: "not implemented yet" },
    { status: 501 }
  );
}
