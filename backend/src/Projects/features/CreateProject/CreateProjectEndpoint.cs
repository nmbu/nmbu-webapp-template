using FastEndpoints;
using Microsoft.Extensions.Logging;

namespace Projects.features.CreateProject;

public class CreateProjectEndpoint(
    ILogger<CreateProjectEndpoint> logger,
    CreateProjectHandler handler
    ) : Endpoint<Request, Response>
{
    public override void Configure()
    {
        Post("api/project/create");
        AllowAnonymous();
    }

    public override async Task HandleAsync(Request req, CancellationToken ct)
    {
        logger.LogInformation("CreateProject: {Name}", req.Name);
        var result = await handler.HandleAsync(req, ct);
        await Send.OkAsync(new Response(result), ct);
    }
}