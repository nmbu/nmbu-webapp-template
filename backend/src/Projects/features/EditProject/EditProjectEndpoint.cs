using FastEndpoints;
using Microsoft.Extensions.Logging;
using Shared.entities;

namespace Projects.features.EditProject;

public class EditProjectEndpoint(
    ILogger<EditProjectEndpoint> logger,
    EditProjectHandler handler
    ) : Endpoint<Request, Response>
{
    public override void Configure()
    {
        Patch("api/project/edit/{id}");
        AllowAnonymous();
    }

    public override async Task HandleAsync(Request req, CancellationToken ct)
    {
        logger.LogInformation("Update Project: {Name}", req.Name);
        var result = await handler.HandleAsync(req, ct);
        await Send.OkAsync(result, ct);
    }
}