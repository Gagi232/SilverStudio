namespace SilverStudio.Models
{
    public record Service(
        string Id,
        string Name,
        string Description,
        int DurationMinutes,
        decimal Price
    );
}
