using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace ItemMasterDetails.Server.Models
{
    [Table(nameof(Item))]
    public class Item
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ItemID { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public string ItemNumber { get; set; }

        public string Color { get; set; }

        [Required]
        public decimal StandardCost { get; set; }

        [Required]
        public decimal ListPrice { get; set; }

        [Required]
        public int Size { get; set; }

        [Required]
        public decimal Weight { get; set; }

        [ForeignKey(nameof(ItemCategory.ItemCategoryID))]
        public int ItemCategoryID { get; set; }

        public ItemCategory? ItemCategory { get; set; }
    }

    [Table(nameof(ItemCategory))]
    public class ItemCategory
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ItemCategoryID { get; set; }

        [Required, NotNull]
        public string Name { get; set; }

        public ICollection<Item>? Items { get; set; }
    }

    public class ItemsAPIContext : DbContext
    {
        public ItemsAPIContext(DbContextOptions<ItemsAPIContext> options)
            : base(options)
        {
        }

        public DbSet<ItemCategory> ItemCategory { get; set; } = default!;
        public DbSet<Item> Item { get; set; } = default!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<ItemCategory>().HasData(new ItemCategory[]
            {
                new ItemCategory
                {
                    ItemCategoryID = 1,
                    Name = "Electronics"
                },
                new ItemCategory
                {
                    ItemCategoryID = 2,
                    Name = "Furniture"
                },
                new ItemCategory
                {
                    ItemCategoryID = 3,
                    Name = "Clothing"
                },
                new ItemCategory
                {
                    ItemCategoryID = 4,
                    Name = "Accessories"
                },
            });

            modelBuilder.Entity<Item>().HasData(new Item[]
            {
                new Item
                {
                    ItemID = 1,
                    Name = "Wireless Mouse",
                    ItemNumber = "WM-001",
                    Color = "Black",
                    StandardCost = 12.50M,
                    ListPrice = 24.99M,
                    Size = 5,
                    Weight = 0.15M,
                    ItemCategoryID = 1
                },
                new Item
                {
                    ItemID = 2,
                    Name = "Mechanical Keyboard",
                    ItemNumber = "KB-002",
                    Color = "RGB",
                    StandardCost = 45.00M,
                    ListPrice = 89.99M,
                    Size = 44,
                    Weight = 1.2M,
                    ItemCategoryID = 1
                },
                new Item
                {
                    ItemID = 3,
                    Name = "Office Chair",
                    ItemNumber = "OC-003",
                    Color = "Gray",
                    StandardCost = 120.00M,
                    ListPrice = 249.99M,
                    Size = 32,
                    Weight = 18.5M,
                    ItemCategoryID = 2
                },
                new Item
                {
                    ItemID = 4,
                    Name = "T-Shirt",
                    ItemNumber = "TS-004",
                    Color = "Blue",
                    StandardCost = 8.75M,
                    ListPrice = 19.99M,
                    Size = 40,
                    Weight = 0.25M,
                    ItemCategoryID = 3
                },
                new Item
                {
                    ItemID = 5,
                    Name = "Leather Wallet",
                    ItemNumber = "LW-005",
                    Color = "Brown",
                    StandardCost = 15.00M,
                    ListPrice = 34.99M,
                    Size = 6,
                    Weight = 0.08M,
                    ItemCategoryID = 4
                }
            });
        }
    }
}