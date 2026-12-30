> [!info] Session Guide
> Next.js Route Handlers and REST APIs workshop
> Continuing from [[9- Session 9 - Rendering Strategies]].
> Instructor: Khaled

---

## Table of Contents

- [1. Frontend, Backend, and APIs](#1-frontend-backend-and-apis)
- [2. The MERN Stack, Next.js, and Industry Use](#2-the-mern-stack-nextjs-and-industry-use)
- [3. Ways to Write Backend Code in Next.js](#3-ways-to-write-backend-code-in-nextjs)
- [4. What an API Is (REST)](#4-what-an-api-is-rest)
- [5. Endpoints and HTTP Methods (CRUD)](#5-endpoints-and-http-methods-crud)
- [6. Creating Your First Route Handler (GET & POST)](#6-creating-your-first-route-handler-get--post)
  - [File Structure & Naming](#file-structure--naming)
  - [GET Endpoint & Response vs. NextResponse](#get-endpoint--response-vs-nextresponse)
  - [POST Handler, Status Codes & Validation](#post-handler-status-codes--validation)
  - [Testing Endpoints: Postman and Thunder Client](#testing-endpoints-postman-and-thunder-client)
  - [JSON Formatting Gotchas](#json-formatting-gotchas)
- [7. Moving Data to `lib/` & Building the Tasks Route](#7-moving-data-to-lib--building-the-tasks-route)
  - [Why Static Data Inside `route.ts` Doesn't Persist](#why-static-data-inside-routets-doesnt-persist)
  - [Generating IDs: `crypto.randomUUID()` vs. `Math.max`](#generating-ids-cryptorandomuuid-vs-mathmax)
- [8. Dynamic Route Handlers: GET by ID, PATCH & DELETE](#8-dynamic-route-handlers-get-by-id-patch--delete)
  - [Dynamic Route: GET by ID](#dynamic-route-get-by-id)
  - [PATCH: Partial Update & Server-Side Validation](#patch-partial-update--server-side-validation)
  - [DELETE: Removing a Task with `splice`](#delete-removing-a-task-with-splice)
- [9. Recap: Full-Stack CRUD](#9-recap-full-stack-crud)
- [10. Q&A](#10-qa)

---

## 1. Frontend, Backend, and APIs

In web development, there are two sides:

- **Client side (frontend):** What the user interacts with. Its main job is to send requests.
- **Server side (backend):** Runs behind the scenes. It executes business logic, handles authentication and authorization, sets permissions, communicates with the database, and returns a response.

The two sides communicate through an **API**, which acts as a **contract** between the frontend and the backend (temporary or long-term, as defined by the developer). The API sends the frontend's request to the backend, the backend processes it and returns a response, and the API delivers that response back to the user.

### Testing Frontend vs. Backend

- **Frontend:** Tested visually—if a style or hover effect looks wrong, you see it immediately and adjust it.
- **Backend:** Runs behind the scenes where neither you nor the user can see it directly. You need **endpoint testing tools** to send requests and verify whether they succeed or return errors.

> [!info] Mental Model
> The frontend always **asks**, and the backend **executes** the functionality and returns a response. Some tasks (like data fetching and rendering) can happen on the client side or the backend; one framework can hold both UI and backend behavior.

---

## 2. The MERN Stack, Next.js, and Industry Use

Around 2020, full-stack JavaScript applications commonly used the **MERN stack**:

- **M** — MongoDB
- **E** — Express
- **R** — React
- **N** — Node.js

Next.js introduced the ability to handle both frontend and backend in one framework. However, in practice, **most companies do not use Next.js as a full-stack backend**:

- Large companies already have established backends built with **ASP.NET, Java, Python**, etc.
- Systems involving complex transactions benefit heavily from **object-oriented programming (OOP)** and class-based architecture. JavaScript has OOP, but (like Python) it is not the strongest choice for it—each technology has its own use cases.
- Roughly **70%** of companies need a strong frontend, so they adopt Next.js for the features it offers over plain React. Major companies using Next.js (listed in the Next.js Showcase at nextjs.org) include **OpenAI, TikTok, Hulu, Notion, Runway, and Anthropic**.

---

## 3. Ways to Write Backend Code in Next.js

Next.js offers several ways to run backend code inside the `app` folder:

1. **Server Components** — the default in the `app` folder.
2. **Server Actions** — commonly used with forms (conceptually similar to PHP forms using the `action` attribute with `POST`/`GET`, except executed cleanly on the server). A Server Action lets a component, function, button, or form run entirely on the backend.
3. **Route Handlers** — used inside the `app` folder to build REST API endpoints.

> [!warning] Best Practice for Sensitive Data & Database Operations
> Next.js advises against using Server Actions to directly add, update, or remove database rows or handle sensitive backend operations. For sensitive data and database interactions, use **Route Handlers** to build your API.

---

## 4. What an API Is (REST)

An **API** is a contract between pieces of software (client and server) that both sides agree on and must honor.

Common API styles include **REST**, **GraphQL**, **RPC**, **gRPC**, and **SOAP**. This course focuses on **REST**, because it is the web standard and the standard starting point for working with APIs. _(TechTalks also offers a separate gRPC course on its platform.)_

- **REST** stands for **Representational State Transfer**.
- Data transferred is usually formatted as **JSON**.
- It is called "state transfer" because it transfers the information that keeps the application running between browser/frontend and server/backend.

---

## 5. Endpoints and HTTP Methods (CRUD)

An **endpoint** is an **HTTP method + a URL**.

In Next.js, you build the resource path using the folder structure inside `app/`:

- `/api` maps to `app/api/`
- `/api/users` maps to `app/api/users/route.ts`

| Method   | CRUD Operation | Description                             |
| -------- | -------------- | --------------------------------------- |
| `GET`    | Read           | Retrieves existing data                 |
| `POST`   | Create         | Adds new data                           |
| `PUT`    | Replace        | Replaces the entire resource/object     |
| `PATCH`  | Update         | Updates a specific part of the resource |
| `DELETE` | Delete         | Removes the resource                    |

---

## 6. Creating Your First Route Handler (GET & POST)

### File Structure & Naming

- A **page route** uses `page.tsx`.
- A **Route Handler** uses **`route.ts`** (or `route.js` in JavaScript). This filename is mandatory and must never be changed.
- Never put a React component inside `route.ts`.

Example structure:

```text
app/
└── api/
    └── users/
        └── route.ts
```

### GET Endpoint & Response vs. NextResponse

A basic `GET` handler returns temporary data as JSON using `Response.json()`:

```ts
const users = [
  { id: 1, name: "Khaled" },
  { id: 2, name: "Samer" },
];

export async function GET() {
  return Response.json(users);
}
```

- `GET` takes no parameters when simply reading all existing data.
- It is an `async` function running on the server, though it doesn't `await` anything here because it just returns existing data.
- **`Response`** is a web standard available in any backend framework.
- **`NextResponse`** is Next.js's optimized version, which lets you customize things like response **headers** (for example, changing `Content-Type` from `application/json` to plain text). Since you are using Next.js, it is worth learning and using `NextResponse` as well.

### POST Handler, Status Codes & Validation

The `POST` flow is: **read the body → validate the fields → create the resource → return it with status `201`**.

```ts
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name) {
    return Response.json({ error: "Name is required" }, { status: 400 });
  }

  const newUser = {
    id: crypto.randomUUID(),
    name: body.name,
  };

  return Response.json(newUser, { status: 201 });
}
```

- Unlike `GET`, `POST` accepts `request: Request` (or `NextRequest`) so it can read incoming data via `await request.json()`.
- Because `request.json()` is awaited, lines below it do not execute until the body is read.
- Only assign the attributes you intend to accept (e.g., `name: body.name`, not arbitrary fields).

**Status codes matter** for debugging and team communication:

- **`200`–`299`**: Success (`200 OK`, `201 Created`, `204 No Content`).
- **`400`**: Bad Request (e.g., missing required field or invalid input).
- **`404`**: Not Found (never misuse `404` for validation errors).

### Testing Endpoints: Postman and Thunder Client

Run the app first with:

```bash
npm run dev
```

You can inspect a `GET` endpoint in the browser at `/api/users`, but to test all HTTP methods and status codes use a REST client:

- **Postman:** Popular API testing tool for all CRUD operations, though it requires signing in and has paid plans.
- **Thunder Client:** A lightweight REST API client VS Code extension (free tier available). Install it from Extensions, create a new request, choose the HTTP method, enter `http://localhost:3000/api/users`, set the Body type to **JSON** for `POST`/`PATCH`, and press **Send**.

In Thunder Client, inspect:

- **Status code** (green indicates success, e.g., `200`, `201`).
- **Response body**.
- **Headers** (e.g., `Content-Type: application/json`).

### JSON Formatting Gotchas

When sending JSON in the request body:

- Attribute names **must** be in double quotes (e.g., `"name": "Fatima Azzam"`).
- **No trailing commas** after the last field—otherwise you get a `400 Bad Request`.

---

## 7. Moving Data to `lib/` & Building the Tasks Route

### Why Static Data Inside `route.ts` Doesn't Persist

In the initial `/api/users` example, posting a new user returned `201 Created`, yet reloading `/api/users` with `GET` did not show the new user. Because the static array was defined inside the route file itself, it was not mutable shared storage.

Best practice: **never keep temporary/mock data inside the route file**. Move it to a separate `lib/` or `data/` folder at the project root (e.g., `lib/tasks.ts`), export the type and array, and import it into your route handlers:

```ts
export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export const tasks: Task[] = [
  { id: 1, title: "Learn Route Handlers", completed: false },
  { id: 2, title: "Test API endpoints", completed: false },
];
```

In `app/api/tasks/route.ts`, pushing a new task to the imported `tasks` array makes it visible on subsequent `GET` requests locally while the dev server runs. _(Note: this is still in-memory only—it does not write to the file or persist like a real database.)_

### Generating IDs: `crypto.randomUUID()` vs. `Math.max`

- **`crypto.randomUUID()`:** Built-in JavaScript function that generates a random **string** ID (letters and numbers).
- **Sequential numeric ID using `Math.max`:**

  ```ts
  const nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

  const newTask = {
    id: nextId,
    title: body.title.trim(),
    completed: false,
  };

  tasks.push(newTask);
  return Response.json(newTask, { status: 201 });
  ```

  - `tasks.map((task) => task.id)` extracts an array of existing IDs.
  - The **spread operator** (`...`) unpacks the array elements as separate arguments to `Math.max(...)`.
  - The leading `0` handles the edge case where `tasks` is empty, so the first task gets ID `1`.
  - `body.title.trim()` strips accidental leading/trailing spaces.

> [!warning] Production Note on ID Generation
> Users should **never** enter their own ID. In production with a real database, let the database generate IDs (e.g., SQL auto-increment). The `Math.max(...) + 1` pattern cannot prevent duplicate IDs if multiple requests arrive simultaneously.

---

## 8. Dynamic Route Handlers: GET by ID, PATCH & DELETE

Updating, deleting, or reading a single task requires an ID passed in the URL (e.g., `/api/tasks/2`), not in the request body. Create a dynamic folder `[id]` under `app/api/tasks/`:

```text
app/
└── api/
    └── tasks/
        ├── route.ts
        └── [id]/
            └── route.ts
```

Define the `RouteContext` type because `params` is a `Promise` in Next.js:

```ts
type RouteContext = {
  params: Promise<{ id: string }>;
};
```

### Dynamic Route: GET by ID

1. `await` `context.params` to extract `id`.
2. Parse `id` from a **string** (from the URL) into a **number** so you can strictly compare it against numeric IDs in your data (`===` checks both value and data type).
3. Find the matching task with `tasks.find(...)`.
4. Return `"Task not found"` if it doesn't exist; otherwise return the task.

> [!tip] Method Not Allowed
> Requesting `/api/tasks/2` without a `GET` handler inside `[id]/route.ts` results in **Method Not Allowed**, because the collection-level `GET` in `tasks/route.ts` only handles `/api/tasks`.

### PATCH: Partial Update & Server-Side Validation

- Use **`PATCH`** to update specific fields of a resource (e.g., only `title` or `completed`).
- Use **`PUT`** to replace the entire object.

Server-side validation checks both presence and **data types** before updating:

1. If the task does not exist, return `"Task not found"`.
2. If `body.title !== undefined` and either `typeof body.title !== "string"` or it contains only whitespace, return a validation error: `"title must be a non-empty string"`.
3. If `body.completed !== undefined` and `typeof body.completed !== "boolean"`, return a validation error (`completed` must be `true` or `false`, not strings like `"yes"` or `"correct"`).
4. Apply the valid updates and return the updated task.

### DELETE: Removing a Task with `splice`

1. Extract and parse the ID from `params`.
2. Find the task's index in `tasks`. If the index is `-1`, return `"Task not found"`.
3. Remove it using `tasks.splice(index, 1)`. Rather than erasing a slot in memory, `splice` shifts subsequent elements and reduces the array length by one.
4. Return status **`204 No Content`**.

---

## 9. Recap: Full-Stack CRUD

You have now built all core CRUD operations:

- `GET /api/tasks` — Read all tasks
- `POST /api/tasks` — Create a task
- `GET /api/tasks/[id]` — Read a single task
- `PATCH /api/tasks/[id]` — Update a task partially
- `DELETE /api/tasks/[id]` — Delete a task

Instead of fetching from a fake API like JSONPlaceholder, you can now fetch from your own Next.js API endpoints and map/render the data nicely on the frontend.

---

## 10. Q&A

**Q:** Are `GET` and `POST` here the same as the ones used in HTML form `method` and `action` attributes?
**A:** Yes. `GET` reads data and `POST` sends/adds data.

**Q:** Does the database have to store data as JSON just because we send JSON in the API request?
**A:** No. JSON is just the transport format for communicating with the API. Your backend can store data in any database (e.g., SQL tables or MongoDB) after parsing and validating the request. Always validate data types strictly (using `===` checks both value and type, unlike `==`).

**Q:** When should we separate the backend from the frontend?
**A:** For **startups or quick MVPs** that don't need dedicated servers or heavy constant load, Next.js serverless (frontend + backend together) is cost-effective and almost free. For **mid-level or large-scale applications** (e.g., a real university student management system with continuous traffic and login load), you need a **dedicated traditional server** running 24/7 for better security, request limiting, scalability, and control.

**Q:** How do you deploy a serverless Next.js app vs. a traditional backend?
**A:**

- **Next.js (serverless):** Deploy via **Vercel** (the company behind Next.js) by importing your repository from GitHub, GitLab, or Bitbucket. Vercel handles automatic scaling and offers free-tier analytics (visitors, page views, bounce rate, countries, referrals) and **Blob** storage (for static assets like images and fonts on upgraded plans).
- **Traditional backend (e.g., PHP):** Deployed on a server/hosting platform (e.g., **Render**), where you manage scaling by upgrading plans or adding servers/microservices to avoid single points of failure.

**Q:** What is Docker?
**A:** Docker packages an application and all its required technologies and exact versions (e.g., Node.js, Next.js, Python, PHP) into a **container**. Instead of every new developer installing dependencies one by one, they pull the container and have everything ready at once. Docker is typically used when running on a real server.

**Q:** What is Kubernetes?
**A:** Kubernetes is an open-source container orchestration platform ("the maestro in front of an orchestra") that automatically manages Docker containers across servers. If traffic spikes (e.g., 10,000 users) and a container crashes among 100 containers across 10 servers, Kubernetes automatically replaces the failed container and redistributes traffic without downtime.

**Q:** Where can I explore other API types like gRPC?
**A:** Reading up on **gRPC** is optional and not required for this bootcamp, though it is worth exploring to broaden your understanding of API types beyond REST.
