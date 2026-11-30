namespace Projects.features.EditProject;

public class Request
{
    public required Guid Id { get; init; }
    public string? Name { get; init; }
}