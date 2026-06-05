using System.ComponentModel.DataAnnotations;

namespace ContactApi.Models;
public class ContactDto
{
	[Required]
	[StringLength(100, MinimumLength = 2)]
	public string Name {get; set;} = string.Empty;

	[Required]
	[RegularExpression(@"^\+?[1-9]\d{10,14}$", ErrorMessage = "Invalid phone format")]
	public string MobilePhone {get; set;} = string.Empty;

	[Required]
	public string JobTitle {get; set;} = string.Empty;

	[Required]
	public DateTime BirthDate {get; set;}
}