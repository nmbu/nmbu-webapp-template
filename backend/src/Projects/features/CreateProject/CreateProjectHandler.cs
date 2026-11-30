using Shared.data;
using Shared.entities;

namespace Projects.features.CreateProject;

public class CreateProjectHandler(ApplicationDbContext db)
{
    private readonly ApplicationDbContext _db = db;

    public async Task<Guid> HandleAsync(
        Request req,
        CancellationToken ct)
    {
        var project = Project.Create(req.Name);
        _db.Projects.Add(project);

        await _db.SaveChangesAsync(ct);

        return project.Id;
    }
}