using FluentValidation;
using backend.DTOs;

namespace backend.Validators
{
    public class CreateBlogDtoValidator : AbstractValidator<CreateBlogDto>
    {
        public CreateBlogDtoValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Title is required")
                .Length(3, 255).WithMessage("Title must be between 3 and 255 characters");

            RuleFor(x => x.Slug)
                .NotEmpty().WithMessage("Slug is required")
                .Matches(@"^[a-z0-9-]+$").WithMessage("Slug can only contain lowercase letters, numbers, and hyphens")
                .MaximumLength(500).WithMessage("Slug must not exceed 500 characters");

            RuleFor(x => x.ShortDescription)
                .MaximumLength(500).WithMessage("Short description must not exceed 500 characters");

            RuleFor(x => x.FeaturedImageUrl)
                .Must(BeAValidUrl).WithMessage("Invalid featured image URL format")
                .When(x => !string.IsNullOrEmpty(x.FeaturedImageUrl));

            RuleFor(x => x.Author)
                .MaximumLength(255).WithMessage("Author name must not exceed 255 characters")
                .When(x => !string.IsNullOrEmpty(x.Author));

            RuleFor(x => x.Category)
                .MaximumLength(255).WithMessage("Category must not exceed 255 characters")
                .When(x => !string.IsNullOrEmpty(x.Category));
        }

        private bool BeAValidUrl(string? url)
        {
            return Uri.TryCreate(url, UriKind.Absolute, out var uriResult)
                && (uriResult.Scheme == Uri.UriSchemeHttp || uriResult.Scheme == Uri.UriSchemeHttps);
        }
    }

    public class UpdateBlogDtoValidator : AbstractValidator<UpdateBlogDto>
    {
        public UpdateBlogDtoValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Title is required")
                .Length(3, 255).WithMessage("Title must be between 3 and 255 characters");

            RuleFor(x => x.Slug)
                .NotEmpty().WithMessage("Slug is required")
                .Matches(@"^[a-z0-9-]+$").WithMessage("Slug can only contain lowercase letters, numbers, and hyphens")
                .MaximumLength(500).WithMessage("Slug must not exceed 500 characters");

            RuleFor(x => x.ShortDescription)
                .MaximumLength(500).WithMessage("Short description must not exceed 500 characters");

            RuleFor(x => x.FeaturedImageUrl)
                .Must(BeAValidUrl).WithMessage("Invalid featured image URL format")
                .When(x => !string.IsNullOrEmpty(x.FeaturedImageUrl));

            RuleFor(x => x.Author)
                .MaximumLength(255).WithMessage("Author name must not exceed 255 characters")
                .When(x => !string.IsNullOrEmpty(x.Author));

            RuleFor(x => x.Category)
                .MaximumLength(255).WithMessage("Category must not exceed 255 characters")
                .When(x => !string.IsNullOrEmpty(x.Category));
        }

        private bool BeAValidUrl(string? url)
        {
            return Uri.TryCreate(url, UriKind.Absolute, out var uriResult)
                && (uriResult.Scheme == Uri.UriSchemeHttp || uriResult.Scheme == Uri.UriSchemeHttps);
        }
    }

    public class CreateBlogCommentDtoValidator : AbstractValidator<CreateBlogCommentDto>
    {
        public CreateBlogCommentDtoValidator()
        {
            RuleFor(x => x.BlogId)
                .GreaterThan(0).WithMessage("Valid blog ID is required");

            RuleFor(x => x.AuthorName)
                .NotEmpty().WithMessage("Author name is required")
                .Length(2, 255).WithMessage("Author name must be between 2 and 255 characters");

            RuleFor(x => x.AuthorEmail)
                .EmailAddress().WithMessage("Invalid email format")
                .When(x => !string.IsNullOrEmpty(x.AuthorEmail));

            RuleFor(x => x.Comment)
                .NotEmpty().WithMessage("Comment is required")
                .MinimumLength(10).WithMessage("Comment must be at least 10 characters long");
        }
    }
}
