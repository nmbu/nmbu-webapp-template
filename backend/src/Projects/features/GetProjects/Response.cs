namespace Projects.features.GetProjects;

public record ProjectDto(
    Guid Id,
    string Name
);

public record Response(List<ProjectDto> Projects);