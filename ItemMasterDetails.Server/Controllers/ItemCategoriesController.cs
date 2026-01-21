using ItemMasterDetails.Server.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ItemMasterDetails.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemCategoriesController : ControllerBase
    {
        private readonly ItemsAPIContext _context;

        public ItemCategoriesController(ItemsAPIContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ItemCategory>>> GetItemCategory()
        {
            return await _context.ItemCategory.Include(ic => ic.Items).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ItemCategory>> GetItemCategory(int id)
        {
            var itemCategory = await _context.ItemCategory
                .Include(ic => ic.Items)
                .FirstOrDefaultAsync(ic => ic.ItemCategoryID == id);

            if (itemCategory == null)
            {
                return NotFound();
            }

            return itemCategory;
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutItemCategory(int id, ItemCategory itemCategory)
        {
            if (id != itemCategory.ItemCategoryID)
            {
                return BadRequest();
            }

            // First, get existing category with items
            var existingCategory = await _context.ItemCategory
                .Include(ic => ic.Items)
                .FirstOrDefaultAsync(ic => ic.ItemCategoryID == id);

            if (existingCategory == null)
            {
                return NotFound();
            }

            // Update category name
            existingCategory.Name = itemCategory.Name;

            // Handle items update
            if (itemCategory.Items != null)
            {
                // Remove items that are no longer in the list
                var itemsToRemove = existingCategory.Items
                    .Where(existingItem => !itemCategory.Items.Any(newItem => newItem.ItemID == existingItem.ItemID))
                    .ToList();

                foreach (var itemToRemove in itemsToRemove)
                {
                    _context.Item.Remove(itemToRemove);
                }

                // Update or add items
                foreach (var itemDto in itemCategory.Items)
                {
                    if (itemDto.ItemID > 0)
                    {
                        // Update existing item
                        var existingItem = existingCategory.Items
                            .FirstOrDefault(i => i.ItemID == itemDto.ItemID);

                        if (existingItem != null)
                        {
                            existingItem.Name = itemDto.Name;
                            existingItem.ItemNumber = itemDto.ItemNumber;
                            existingItem.Color = itemDto.Color;
                            existingItem.StandardCost = itemDto.StandardCost;
                            existingItem.ListPrice = itemDto.ListPrice;
                            existingItem.Size = itemDto.Size;
                            existingItem.Weight = itemDto.Weight;
                            existingItem.ItemCategoryID = id;
                        }
                    }
                    else
                    {
                        // Add new item
                        var newItem = new Item
                        {
                            Name = itemDto.Name,
                            ItemNumber = itemDto.ItemNumber,
                            Color = itemDto.Color,
                            StandardCost = itemDto.StandardCost,
                            ListPrice = itemDto.ListPrice,
                            Size = itemDto.Size,
                            Weight = itemDto.Weight,
                            ItemCategoryID = id
                        };

                        _context.Item.Add(newItem);
                    }
                }
            }

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ItemCategoryExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }
        [HttpPost]
        public async Task<ActionResult<ItemCategory>> PostItemCategory(ItemCategory itemCategory)
        {
            _context.ItemCategory.Add(itemCategory);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetItemCategory", new { id = itemCategory.ItemCategoryID }, itemCategory);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteItemCategory(int id)
        {
            var itemCategory = await _context.ItemCategory.FindAsync(id);
            if (itemCategory == null)
            {
                return NotFound();
            }

            _context.ItemCategory.Remove(itemCategory);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ItemCategoryExists(int id)
        {
            return _context.ItemCategory.Any(e => e.ItemCategoryID == id);
        }
    }
}