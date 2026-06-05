# Contact Management System

CRUD application for contact management.

## Technologies

- Backend: ASP.NET Core Web API, Entity Framework Core, SQLite
- Frontend: Vanilla JS, Bootstrap 5

## Launching Backend

1. Open the terminal in the `ContactApi` folder
2. Run: `dotnet restore`
3. Create the database: `dotnet ef database update`
4. Start the server: `dotnet run`
5. The API will be accessible from the console at the address (usually http://localhost:5219)

## Launch Frontend

1. Open the `Frontend/index.html` file in your browser
2. Make sure the Backend is running (the API code specifies the address http://localhost:5219)

## Project structure

- `Controllers/` — API controllers (CRUD operations)
- `Models/` — data models and DTOs
- `Migrations/` — database migrations
- `Frontend/` — front-end application

![Create a contact](image.png)
![Edit contact](image-1.png)
