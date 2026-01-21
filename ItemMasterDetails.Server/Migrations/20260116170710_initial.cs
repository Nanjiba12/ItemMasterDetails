using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ItemMasterDetails.Server.Migrations
{
    /// <inheritdoc />
    public partial class initial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ItemCategory",
                columns: table => new
                {
                    ItemCategoryID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ItemCategory", x => x.ItemCategoryID);
                });

            migrationBuilder.CreateTable(
                name: "Item",
                columns: table => new
                {
                    ItemID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ItemNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Color = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    StandardCost = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ListPrice = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Size = table.Column<int>(type: "int", nullable: false),
                    Weight = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ItemCategoryID = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Item", x => x.ItemID);
                    table.ForeignKey(
                        name: "FK_Item_ItemCategory_ItemCategoryID",
                        column: x => x.ItemCategoryID,
                        principalTable: "ItemCategory",
                        principalColumn: "ItemCategoryID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "ItemCategory",
                columns: new[] { "ItemCategoryID", "Name" },
                values: new object[,]
                {
                    { 1, "Electronics" },
                    { 2, "Furniture" },
                    { 3, "Clothing" },
                    { 4, "Accessories" }
                });

            migrationBuilder.InsertData(
                table: "Item",
                columns: new[] { "ItemID", "Color", "ItemCategoryID", "ItemNumber", "ListPrice", "Name", "Size", "StandardCost", "Weight" },
                values: new object[,]
                {
                    { 1, "Black", 1, "WM-001", 24.99m, "Wireless Mouse", 5, 12.50m, 0.15m },
                    { 2, "RGB", 1, "KB-002", 89.99m, "Mechanical Keyboard", 44, 45.00m, 1.2m },
                    { 3, "Gray", 2, "OC-003", 249.99m, "Office Chair", 32, 120.00m, 18.5m },
                    { 4, "Blue", 3, "TS-004", 19.99m, "T-Shirt", 40, 8.75m, 0.25m },
                    { 5, "Brown", 4, "LW-005", 34.99m, "Leather Wallet", 6, 15.00m, 0.08m }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Item_ItemCategoryID",
                table: "Item",
                column: "ItemCategoryID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Item");

            migrationBuilder.DropTable(
                name: "ItemCategory");
        }
    }
}
