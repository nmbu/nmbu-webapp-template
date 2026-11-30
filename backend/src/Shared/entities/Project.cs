using Shared.exceptions;

namespace Shared.entities;

public class Project
{
    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public Guid ProjectMetadataId { get; private set; }
    public ProjectMetadata ProjectMetadata { get; private set; } = null!;


    public static Project Create(string name)
    {
        Guid id = Guid.NewGuid();
        ProjectMetadata metadata = ProjectMetadata.Create(name)
            ?? throw new DomainException("Project metadata is required");
        return new()
        {
            Id = id,
            Name = name,
            ProjectMetadata = metadata,
            ProjectMetadataId = metadata.Id,
        };
    }

    public void Update(string? name)
    {
        Name = name ?? Name;
    }
}