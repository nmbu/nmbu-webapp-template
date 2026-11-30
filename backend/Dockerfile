#--------------------------------------------------
# Build DotNet Project
#--------------------------------------------------

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /app

# Copy everything
COPY ./ .

# Restore as distinct layers
RUN --mount=type=secret,id=nugetconfig \
    dotnet restore --configfile /run/secrets/nugetconfig

# Build the project
RUN dotnet publish -c Release -o out

#--------------------------------------------------
# Build Image
#--------------------------------------------------

FROM mcr.microsoft.com/dotnet/aspnet:10.0

# Set environment variables
ENV ASPNETCORE_URLS="http://+:8080"
ENV ASPNETCORE_ENVIRONMENT=Production
ENV TZ=UTC

# Set the correct timezone
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

# Add the project files
WORKDIR /app
COPY --from=build /app/out .

# Run the project on startup
ENTRYPOINT ["dotnet", "Host.dll"]

EXPOSE 8080

USER app