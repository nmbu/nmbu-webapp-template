using FastEndpoints;
using FluentValidation;

namespace Projects.features.CreateProject;

public class CreateProjectValidator : Validator<Request>
{
    public CreateProjectValidator()
    {
        RuleFor(x => x.Name)
        .MaximumLength(50)
        .NotEmpty();
    }
}