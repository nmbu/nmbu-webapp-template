using FastEndpoints;
using Microsoft.Extensions.Logging;

namespace Projects.features.GetProjects;

public class GetProjectsEndpoint(
    ILogger<GetProjectsEndpoint> logger,
    GetProjectsHandler handler
    ) : Endpoint<Request, Response>
{
    public override void Configure()
    {
        Get("api/project/{entraId}");
        AllowAnonymous();
    }

    public override async Task HandleAsync(Request req, CancellationToken ct)
    {
        logger.LogInformation("Getting projects for {EntraId}", req.EntraId);
        Response result = await handler.HandleAsync(ct);
        await Send.OkAsync(result, ct);
    }
}