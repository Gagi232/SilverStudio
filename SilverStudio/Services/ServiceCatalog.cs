using SilverStudio.Models;
using System.Text.Json;

namespace SilverStudio.Services
{
    public class ServiceCatalog
    {
        private static readonly JsonSerializerOptions _jsonOptions = new()
        {
            PropertyNameCaseInsensitive = true
        };

        private List<Service>? _cache;

        public List<Service> GetAll()
        {
            if (_cache is null)
            {
                var path = Path.Combine(AppContext.BaseDirectory, "Data", "services.json");
                var json = File.ReadAllText(path);
                _cache = JsonSerializer.Deserialize<List<Service>>(json, _jsonOptions) ?? new();
            }
            return _cache;
        }

        public Service? GetById(string id) => GetAll().FirstOrDefault(s => s.Id == id);
    }
}
