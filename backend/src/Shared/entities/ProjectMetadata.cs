namespace Shared.entities;

public class ProjectMetadata
{
    public Guid Id { get; private set; }
    public string Creator { get; private set; } = string.Empty;
    public Project Project { get; private set; } = null!;
    public static ProjectMetadata Create(string creator)
    {
        return new ProjectMetadata
        {
            Id = Guid.NewGuid(),
            Creator = creator
        };
    }
}