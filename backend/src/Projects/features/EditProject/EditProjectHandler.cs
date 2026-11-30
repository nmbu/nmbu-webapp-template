using Shared.data;
using Microsoft.EntityFrameworkCore;

namespace Projects.features.EditProject;
public class EditProjectHandler(ApplicationDbContext db)
{
    private readonly ApplicationDbContext _db = db;
    public async Task<Response> HandleAsync(
        Request req,
        CancellationToken ct)
    {
        var project = await _db.Projects
            .FirstOrDefaultAsync(p => p.Id == req.Id, ct)
            ?? throw new Exception("Could not find project by Id");

        project.Update(req.Name);
        await _db.SaveChangesAsync(ct);

        return new Response
        {
            Id = project.Id,
            Name = project.Name
        };
    }
}