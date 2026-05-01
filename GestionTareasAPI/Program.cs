using Microsoft.EntityFrameworkCore;
using GestionTareasAPI.Data;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// registramos como servicio y conecta a SQL
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// registramos los controller y convertimos los enum de numero a texto
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// Configuramos Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "Gestión de Tareas API",
        Version = "v1",
        Description = "API REST para gestión de tareas. CRUD completo con estados y prioridades."
    });
});

// Habilitar CORS para el frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

//construye la app con todo configurado
var app = builder.Build();


//activamos swagger y lo ponemos como main page
app.UseSwagger();
app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/swagger/v1/swagger.json", "Gestión de Tareas API v1");
    options.RoutePrefix = string.Empty;
});
// activamos cors
app.UseCors("AllowFrontend");

// mapea ruta a controllers y arranca la app
app.MapControllers();
app.Run();