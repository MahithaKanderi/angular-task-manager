# Angular Task Manager

A single-page Angular task manager made for the Elementary practical project.

## Requirements
- Node.js 20 or newer
- npm
- VS Code (recommended)

## Run the project
1. Extract the ZIP file.
2. Open the `angular-task-manager` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm start`.
6. Open the local address shown in the terminal (normally http://localhost:4200).

## Features and assessment mapping
1. **Service & HTTP:** `TaskService` uses `HttpClient` GET and POST with error handling.
2. **RxJS:** `TaskManagerComponent` uses `map`, `filter`, and `switchMap`.
3. **Routing & Guards:** `/admin` is lazy-loaded and protected by `adminGuard`.
4. **Forms & Validation:** Reactive form uses required validation and a custom minimum-five-character title validator.
5. **Interceptor:** `authInterceptor` adds a demo Authorization header and logs each request URL.

## Demo API note
This project uses JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos`) as a mock REST API. Its POST endpoint returns a simulated response and does not permanently store tasks. Newly added tasks are displayed in the current app session.

## Test the route guard
Open `src/app/guards/admin.guard.ts` and change `adminAccessEnabled` from `true` to `false`. Save and visit `/admin`; the guard will redirect to the task page.

## Important
The Authorization token is a demo value for demonstrating an Angular interceptor. It is not a real login or security system.
