namespace SilverStudio.Models
{
    public record BookingRequest(
    string ServiceId,
    DateTime StartTime,
    string ClientName,
    string ClientPhone
);
}
