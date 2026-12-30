export type Course = {
    id: string,
    title: string
}

export const courses: Course[] = [
    {id: crypto.randomUUID(), title: "Next.js"},
    {id: crypto.randomUUID(), title: "Laravel"},
    {id: crypto.randomUUID(), title: "PostgreSQL"},
]