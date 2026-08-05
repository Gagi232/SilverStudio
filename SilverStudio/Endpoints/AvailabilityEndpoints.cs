using SilverStudio.Services;

namespace SilverStudio.Endpoints
{
    public static class AvailabilityEndpoints
    {
        public static void MapAvailabilityEndpoints(this WebApplication app)
        {
            app.MapGet("/api/availability", async (DateTime date, int durationMinutes, IGoogleCalendarService calendar) =>
            {
                var slots = await calendar.GetAvailableSlotsAsync(date, durationMinutes);
                return Results.Ok(slots);
            });

            app.MapGet("/api/availability/next-days", async (int durationMinutes, int days, IGoogleCalendarService calendar) =>
            {
                var result = new Dictionary<string, object>();
                var today = DateTime.Today;

                for (int i = 0; i < days; i++)
                {
                    var date = today.AddDays(i);
                    var slots = await calendar.GetAvailableSlotsAsync(date, durationMinutes);
                    result[date.ToString("yyyy-MM-dd")] = slots;
                }

                return Results.Ok(result);
            });
        }
    }
}
