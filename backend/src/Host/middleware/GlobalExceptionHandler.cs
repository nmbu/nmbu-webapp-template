using FluentValidation;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;


namespace Host.middleware;

public sealed class GlobalExceptionHandler(
    ILogger<GlobalExceptionHandler> logger,
    IProblemDetailsService problemDetailsService) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        ProblemDetails problemDetails = exception switch
        {
            ValidationException e => HandleValidationException(e),
            _ => new()
            {
                Status = StatusCodes.Status500InternalServerError, Detail = "An unhandled exception occurred."
            }
        };

        if (problemDetails.Status == StatusCodes.Status500InternalServerError)
            logger.LogError(exception, "Unhandled exception occurred. TraceId: {TraceId}", httpContext.TraceIdentifier);

        if (problemDetails.Status != null)
            httpContext.Response.StatusCode = problemDetails.Status.Value;

        return await problemDetailsService.TryWriteAsync(
            new() { HttpContext = httpContext, ProblemDetails = problemDetails });
    }

    private ProblemDetails HandleValidationException(ValidationException e) =>
        new()
        {
            Status = StatusCodes.Status400BadRequest,
            Detail = "Request data was invalid.",
            Extensions = new Dictionary<string, object?>
            {
                ["errors"] = e.Errors.GroupBy(x => x.PropertyName)
                    .ToDictionary(g => g.Key, g => g.Select(x => x.ErrorMessage).ToArray())
            }
        };

}