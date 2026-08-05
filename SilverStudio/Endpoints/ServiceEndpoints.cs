using SilverStudio.Models;
using SilverStudio.Services;
using System.Text.Json;

namespace SilverStudio.Endpoints
{
    public static class ServiceEndpoints
    {
        private static List<Service>? _cache;

        private static readonly JsonSerializerOptions _jsonOptions = new()
        {
            PropertyNameCaseInsensitive = true
        };

        public static void MapServiceEndpoints(this WebApplication app)
        {
            app.MapGet("/api/services", (ServiceCatalog catalog) => Results.Ok(catalog.GetAll()));

            app.MapGet("/api/services/{id}", (string id, ServiceCatalog catalog) =>
            {
                var service = catalog.GetById(id);
                return service is not null ? Results.Ok(service) : Results.NotFound();
            });
        }
    }
}
