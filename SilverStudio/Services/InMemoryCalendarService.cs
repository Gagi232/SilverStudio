using Microsoft.Win32;
using SilverStudio.Models;

namespace SilverStudio.Services
{
    public class InMemoryCalendarService : IGoogleCalendarService
    {
        // privremeno skladište termina dok ne povežemo pravi kalendar
        private static readonly List<(DateTime Start, DateTime End)> _bookedSlots = new();

        public Task<List<TimeSlot>> GetAvailableSlotsAsync(DateTime date, int durationMinutes)
        {
            var slots = new List<TimeSlot>();

            if (date.DayOfWeek == DayOfWeek.Sunday)
                return Task.FromResult(slots); // nedelja neradna, prazna lista

            var dayStart = date.DayOfWeek == DayOfWeek.Saturday
                ? TimeSpan.FromHours(8)
                : TimeSpan.FromHours(8);

            var dayEnd = date.DayOfWeek == DayOfWeek.Saturday
                ? TimeSpan.FromHours(14)
                : TimeSpan.FromHours(20);

            var current = date.Date + dayStart;
            var dayEndTime = date.Date + dayEnd;

            while (current.Add(TimeSpan.FromMinutes(durationMinutes)) <= dayEndTime)
            {
                var slotEnd = current.AddMinutes(durationMinutes);
                var isBooked = _bookedSlots.Any(b => current < b.End && slotEnd > b.Start);
                slots.Add(new TimeSlot(current, slotEnd, !isBooked));
                current = current.AddHours(1);
            }

            return Task.FromResult(slots);
        }

        public Task<bool> IsSlotAvailableAsync(DateTime start, DateTime end)
        {
            var overlaps = _bookedSlots.Any(b => start < b.End && end > b.Start);
            return Task.FromResult(!overlaps);
        }

        public Task CreateBookingAsync(BookingRequest request, DateTime end)
        {
            _bookedSlots.Add((request.StartTime, end));
            return Task.CompletedTask;
        }
    }
}
