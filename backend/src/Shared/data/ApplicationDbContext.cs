using Microsoft.EntityFrameworkCore;
using Shared.entities;

namespace Shared.data;

public sealed class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<Project> Projects { get; set; }

    public DbSet<ProjectMetadata> ProjectMetadata { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Project>().HasKey(e => e.Id);
        modelBuilder.Entity<Project>().Property(e => e.Name).HasMaxLength(50);
        modelBuilder.Entity<Project>().HasOne(e => e.ProjectMetadata).WithOne(e => e.Project).HasForeignKey<Project>(e => e.ProjectMetadataId);

        modelBuilder.Entity<ProjectMetadata>().HasKey(e => e.Id);

    }

    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        base.ConfigureConventions(configurationBuilder);
        configurationBuilder.Properties<Enum>().HaveConversion<string>();
    }
}