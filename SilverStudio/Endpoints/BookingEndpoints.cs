using SilverStudio.Models;
using SilverStudio.Services;
using System.Text.Json;

namespace SilverStudio.Endpoints
{
    public static class BookingEndpoints
    {
        private static readonly JsonSerializerOptions _jsonOptions = new()
        {
            PropertyNameCaseInsensitive = true
        };
        public static void MapBookingEndpoints(this WebApplication app)
        {
            app.MapPost("/api/bookings", async (BookingRequest request, IGoogleCalendarService calendar, ServiceCatalog catalog) =>
            {
                var service = catalog.GetById(request.ServiceId);
                if (service is null)
                    return Results.BadRequest(new { message = "Nepostojeća usluga." });

                var end = request.StartTime.AddMinutes(service.DurationMinutes);

                var isAvailable = await calendar.IsSlotAvailableAsync(request.StartTime, end);
                if (!isAvailable)
                    return Results.Conflict(new { message = "Termin je upravo zauzet, izaberite drugi." });

                await calendar.CreateBookingAsync(request, end);
                return Results.Ok(new { message = "Termin je uspešno zakazan." });
            });
        }
    }
}
