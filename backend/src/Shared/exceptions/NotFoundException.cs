namespace Shared.exceptions;

public sealed class NotFoundException(object? id = null) : Exception
{
    public object? Id { get; } = id;
}