import { courses } from "@/app/lib/courses";

//1. get the courses list
export async function GET() {
    return Response.json(courses);
}

//2, 3. receive the request and ensure appropriate fields are available to fulfill it
export async function POST(request: Request){
    const body = await request.json();
    if (!body.name) return Response.json(
        {error: "no name passed"},
        {status: 400}
    )
    const newUser = {id: crypto.randomUUID(), name: body.name}
    return Response.json(newUser, {status: 201})

}