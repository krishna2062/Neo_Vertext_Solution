using FluentValidation;
using backend.DTOs;

namespace backend.Validators
{
    public class CreateMessageDtoValidator : AbstractValidator<CreateMessageDto>
    {
        public CreateMessageDtoValidator()
        {
            RuleFor(x => x.SenderName)
                .NotEmpty()
                .MaximumLength(255);

            RuleFor(x => x.SenderEmail)

                .MaximumLength(255)
                .EmailAddress()
                .When(x => !string.IsNullOrWhiteSpace(x.SenderEmail));

            RuleFor(x => x.SenderPhone)
                .MaximumLength(20)
                .Matches(@"^[0-9+()\-\s]{3,20}$")
                .When(x => !string.IsNullOrWhiteSpace(x.SenderPhone));

            RuleFor(x => x.Content)
                .NotEmpty()
                .MinimumLength(5)
                .MaximumLength(4000);

            RuleFor(x => x.Subject)
                .MaximumLength(500)
                .When(x => !string.IsNullOrWhiteSpace(x.Subject));
        }
    }
}

