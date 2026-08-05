using SilverStudio.Models;

namespace SilverStudio.Services
{
    public interface IGoogleCalendarService
    {
        Task<List<TimeSlot>> GetAvailableSlotsAsync(DateTime date, int durationMinutes);
        Task<bool> IsSlotAvailableAsync(DateTime start, DateTime end);
        Task CreateBookingAsync(BookingRequest request, DateTime end);
    }
}
