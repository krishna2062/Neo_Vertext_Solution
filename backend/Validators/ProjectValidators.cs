using FluentValidation;
using backend.DTOs;

namespace backend.Validators
{
    public class CreateProjectDtoValidator : AbstractValidator<CreateProjectDto>
    {
        public CreateProjectDtoValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Title is required")
                .Length(3, 255).WithMessage("Title must be between 3 and 255 characters");

            RuleFor(x => x.ShortDescription)
                .MaximumLength(500).WithMessage("Short description must not exceed 500 characters");

            RuleFor(x => x.ProjectUrl)
                .Must(BeAValidUrl).WithMessage("Invalid project URL format")
                .When(x => !string.IsNullOrEmpty(x.ProjectUrl));

            RuleFor(x => x.GithubUrl)
                .Must(BeAValidUrl).WithMessage("Invalid GitHub URL format")
                .When(x => !string.IsNullOrEmpty(x.GithubUrl));

            RuleFor(x => x.StartDate)
                .LessThanOrEqualTo(x => x.CompletionDate).WithMessage("Start date must be before completion date")
                .When(x => x.StartDate.HasValue && x.CompletionDate.HasValue);
        }

        private bool BeAValidUrl(string? url)
        {
            return Uri.TryCreate(url, UriKind.Absolute, out var uriResult)
                && (uriResult.Scheme == Uri.UriSchemeHttp || uriResult.Scheme == Uri.UriSchemeHttps);
        }
    }

    public class UpdateProjectDtoValidator : AbstractValidator<UpdateProjectDto>
    {
        public UpdateProjectDtoValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Title is required")
                .Length(3, 255).WithMessage("Title must be between 3 and 255 characters");

            RuleFor(x => x.ShortDescription)
                .MaximumLength(500).WithMessage("Short description must not exceed 500 characters");

            RuleFor(x => x.ProjectUrl)
                .Must(BeAValidUrl).WithMessage("Invalid project URL format")
                .When(x => !string.IsNullOrEmpty(x.ProjectUrl));

            RuleFor(x => x.GithubUrl)
                .Must(BeAValidUrl).WithMessage("Invalid GitHub URL format")
                .When(x => !string.IsNullOrEmpty(x.GithubUrl));

            RuleFor(x => x.StartDate)
                .LessThanOrEqualTo(x => x.CompletionDate).WithMessage("Start date must be before completion date")
                .When(x => x.StartDate.HasValue && x.CompletionDate.HasValue);
        }

        private bool BeAValidUrl(string? url)
        {
            return Uri.TryCreate(url, UriKind.Absolute, out var uriResult)
                && (uriResult.Scheme == Uri.UriSchemeHttp || uriResult.Scheme == Uri.UriSchemeHttps);
        }
    }
}
