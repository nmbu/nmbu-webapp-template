using DotNetEnv;
using Microsoft.EntityFrameworkCore;
using Shared.data;

Env.TraversePath().Load();

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

string connectionString = builder.Configuration.GetConnectionString("Postgres")
    ?? throw new InvalidOperationException("ConnectionStrings:Postgres is not set. Add ConnectionStrings__Postgres to .env.");

builder.Services.AddDbContext<ApplicationDbContext>(options => options.UseNpgsql(connectionString));

WebApplication app = builder.Build();

ILogger<Program> logger = app.Services.GetRequiredService<ILogger<Program>>();
logger.LogInformation("Starting Application: Host");

await using (AsyncServiceScope scope = app.Services.CreateAsyncScope())
{
    ApplicationDbContext db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    if (!await db.Database.CanConnectAsync())
    {
        throw new InvalidOperationException("Could not connect to the Postgres database. Check ConnectionStrings__Postgres in .env.");
    }

    logger.LogInformation("Connected to Postgres");
}

await app.RunAsync();