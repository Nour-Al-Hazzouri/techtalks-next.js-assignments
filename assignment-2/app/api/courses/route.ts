import { Course, courses } from "@/app/lib/courses";

//1. get the courses list
export async function GET() {
    return Response.json(courses);
}

//2, 3. receive the request and ensure appropriate fields are available to fulfill it
export async function POST(request: Request){
    // JSON is parsed
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json(
            { error: "invalid json format" },
            { status: 400 }
        );
    }
    // validate JSON format
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
        return Response.json(
            { error: "invalid json format" },
            { status: 400 }
        );
    }
    const { title } = body as { title?: unknown };
    
    // validate passed data 
    if (!title || 
        typeof title !== "string" || 
        title.trim().length === 0 ||
        !Number.isNaN(Number(title))
    ) {
        return Response.json(
            { error: "invalid title" },
            { status: 400 }
        );
    }
    // push validated data and return status code 201
    const trimmedTitle = title.trim();
    const newCourse: Course = { id: crypto.randomUUID(), title: trimmedTitle };
    courses.push(newCourse);
    return Response.json(
        newCourse,
        { status: 201 }
    );
}
