using ContactApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ContactApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactsController : ControllerBase
{
	private readonly ContactContext _context;

	public ContactsController(ContactContext context)
	{
		_context = context;
	}

	[HttpGet]
	public async Task<ActionResult<IEnumerable<Contact>>> GetContacts()
	{
		return await _context.Contacts.ToListAsync();
	}

	[HttpPost]
	public async Task<ActionResult<Contact>> PostContact(ContactDto dto)
	{
		var newContact = new Contact
		{
			Name = dto.Name.Trim(),
			MobilePhone = dto.MobilePhone.Trim(),
			JobTitle = dto.JobTitle.Trim(),
			BirthDate = dto.BirthDate
		};

		_context.Contacts.Add(newContact);
		await _context.SaveChangesAsync();
		return CreatedAtAction(
			nameof(GetContact),
			new { id = newContact.Id },
			newContact
		);
	}

	[HttpGet("{id}")]
	public async Task<ActionResult<Contact>> GetContact(int id)
	{
    var contact = await _context.Contacts.FindAsync(id);
    if(contact == null)
		{
			return NotFound();
		}
    return contact;
	}

	[HttpPut("{id}")]
	public async Task<IActionResult> PutContact( int id, ContactDto dto)
	{
		var existingContact = await _context.Contacts.FindAsync(id);

		if(existingContact == null)
		{
			return NotFound();
		}
		
		existingContact.Name = dto.Name.Trim();
		existingContact.MobilePhone = dto.MobilePhone.Trim();
		existingContact.JobTitle = dto.JobTitle.Trim();
		existingContact.BirthDate = dto.BirthDate;

		await _context.SaveChangesAsync();

		return NoContent();
	}

	[HttpDelete("{id}")]
	public async Task<IActionResult> DeleteContact(int id)
	{
		var contact = await _context.Contacts.FindAsync(id);

		if(contact == null)
		{
			return NotFound();
		}

		_context.Contacts.Remove(contact);
		await _context.SaveChangesAsync();

		return NoContent();
	}

}



