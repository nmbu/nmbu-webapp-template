using FastEndpoints;
using FluentValidation;

namespace Projects.features.EditProject;

public class EditProjectValidator : Validator<Request>
{
    public EditProjectValidator()
    {
        RuleFor(x => x.Name)
        .MaximumLength(50)
        .When(x => x.Name is not null);

    }
}