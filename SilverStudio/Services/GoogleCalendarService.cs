using Google.Apis.Auth.OAuth2;
using Google.Apis.Auth.OAuth2.Flows;
using Google.Apis.Auth.OAuth2.Responses;
using Google.Apis.Calendar.v3;
using Google.Apis.Calendar.v3.Data;
using Google.Apis.Services;
using Google.Apis.Util.Store;
using SilverStudio.Models;

namespace SilverStudio.Services
{

    public class GoogleCalendarService : IGoogleCalendarService
    {
        private readonly CalendarService _calendarService;
        private const string CalendarId = "primary"; // tvoj glavni kalendar

        public GoogleCalendarService(IConfiguration configuration)
        {
            var clientId = configuration["Google:ClientId"]!;
            var clientSecret = configuration["Google:ClientSecret"]!;
            var refreshToken = configuration["Google:RefreshToken"]!;

            var flow = new GoogleAuthorizationCodeFlow(new GoogleAuthorizationCodeFlow.Initializer
            {
                ClientSecrets = new ClientSecrets
                {
                    ClientId = clientId,
                    ClientSecret = clientSecret
                },
                Scopes = new[] { CalendarService.Scope.Calendar }
            });

            var token = new TokenResponse { RefreshToken = refreshToken };
            var credential = new UserCredential(flow, "user", token);

            _calendarService = new CalendarService(new BaseClientService.Initializer
            {
                HttpClientInitializer = credential,
                ApplicationName = "Silver Studio Booking"
            });
        }

        public async Task<List<TimeSlot>> GetAvailableSlotsAsync(DateTime date, int durationMinutes)
        {
            var slots = new List<TimeSlot>();

            if (date.DayOfWeek == DayOfWeek.Sunday)
                return slots;

            var dayStart = date.DayOfWeek == DayOfWeek.Saturday ? TimeSpan.FromHours(8) : TimeSpan.FromHours(8);
            var dayEnd = date.DayOfWeek == DayOfWeek.Saturday ? TimeSpan.FromHours(14) : TimeSpan.FromHours(20);

            var rangeStart = date.Date + dayStart;
            var rangeEnd = date.Date + dayEnd;

            var busy = await GetBusyIntervalsAsync(rangeStart, rangeEnd);

            var current = rangeStart;
            while (current.AddMinutes(durationMinutes) <= rangeEnd)
            {
                var slotEnd = current.AddMinutes(durationMinutes);
                var overlaps = busy.Any(b => current < b.End && slotEnd > b.Start);
                slots.Add(new TimeSlot(current, slotEnd, !overlaps));
                current = current.AddHours(1);
            }

            return slots;
        }

        public async Task<bool> IsSlotAvailableAsync(DateTime start, DateTime end)
        {
            var busy = await GetBusyIntervalsAsync(start, end);
            return !busy.Any(b => start < b.End && end > b.Start);
        }

        public async Task CreateBookingAsync(BookingRequest request, DateTime end)
        {
            var startUtc = TimeZoneInfo.ConvertTimeToUtc(DateTime.SpecifyKind(request.StartTime, DateTimeKind.Unspecified), BelgradeTz);
            var endUtc = TimeZoneInfo.ConvertTimeToUtc(DateTime.SpecifyKind(end, DateTimeKind.Unspecified), BelgradeTz);

            var newEvent = new Event
            {
                Summary = $"{request.ServiceId} — {request.ClientName}",
                Description = $"Telefon: {request.ClientPhone}",
                Start = new EventDateTime { DateTimeDateTimeOffset = new DateTimeOffset(startUtc, TimeSpan.Zero), TimeZone = "Europe/Belgrade" },
                End = new EventDateTime { DateTimeDateTimeOffset = new DateTimeOffset(endUtc, TimeSpan.Zero), TimeZone = "Europe/Belgrade" }
            };

            await _calendarService.Events.Insert(newEvent, CalendarId).ExecuteAsync();
        }

        private static readonly TimeZoneInfo BelgradeTz = TimeZoneInfo.FindSystemTimeZoneById("Europe/Belgrade");

        private async Task<List<(DateTime Start, DateTime End)>> GetBusyIntervalsAsync(DateTime start, DateTime end)
        {
            var startUtc = TimeZoneInfo.ConvertTimeToUtc(DateTime.SpecifyKind(start, DateTimeKind.Unspecified), BelgradeTz);
            var endUtc = TimeZoneInfo.ConvertTimeToUtc(DateTime.SpecifyKind(end, DateTimeKind.Unspecified), BelgradeTz);

            var request = new FreeBusyRequest
            {
                TimeMinDateTimeOffset = new DateTimeOffset(startUtc, TimeSpan.Zero),
                TimeMaxDateTimeOffset = new DateTimeOffset(endUtc, TimeSpan.Zero),
                Items = new List<FreeBusyRequestItem> { new() { Id = CalendarId } }
            };

            var response = await _calendarService.Freebusy.Query(request).ExecuteAsync();
            var busyTimes = response.Calendars[CalendarId].Busy;

            return busyTimes
                .Select(b => (
                    TimeZoneInfo.ConvertTimeFromUtc(b.StartDateTimeOffset!.Value.UtcDateTime, BelgradeTz),
                    TimeZoneInfo.ConvertTimeFromUtc(b.EndDateTimeOffset!.Value.UtcDateTime, BelgradeTz)
                ))
                .ToList();
        }
    }
}
