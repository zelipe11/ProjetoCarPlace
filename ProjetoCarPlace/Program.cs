using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();
var dataPath = Path.Combine(AppContext.BaseDirectory, "Data", "site.json");
using var document = JsonDocument.Parse(File.ReadAllText(dataPath));
var site = document.RootElement.Clone();
var app = builder.Build();
app.UseExceptionHandler();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapGet("/api/health", () => Results.Ok(new { status = "ok", application = "CarPlace Auto Care" }));
app.MapGet("/api/site", () => Results.Json(site));
app.MapGet("/api/servicos", () => Results.Json(site.GetProperty("services")));
app.MapGet("/api/servicos/{slug}", (string slug) =>
{
    foreach (var service in site.GetProperty("services").EnumerateArray())
        if (service.GetProperty("slug").GetString() == slug)
            return Results.Json(service);
    return Results.NotFound(new { message = "Serviço não encontrado." });
});
app.Map("/api/{**path}", () => Results.NotFound());
app.MapFallbackToFile("index.html");
app.Run();
