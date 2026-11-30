using Shared.data;
using Microsoft.EntityFrameworkCore;

namespace Projects.features.GetProjects;

public class GetProjectsHandler(ApplicationDbContext db)
{
    private readonly ApplicationDbContext _db = db;

    public async Task<Response> HandleAsync(CancellationToken ct)

    {
        var projects = await _db.Projects
            .Select(p => new ProjectDto(
                p.Id,
                p.Name
            ))
            .ToListAsync(ct);

        return new Response(projects);
    }
}