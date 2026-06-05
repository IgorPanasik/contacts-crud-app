export const api = {
	async getALL() {
		const response = await fetch('http://localhost:5219/api/contacts');
		if (!response.ok) {
			throw new Error('Failed to fetch contacts');
		}
		return response.json();
	},

	async create(contactDto) {
		const response = await fetch('http://localhost:5219/api/contacts', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(contactDto),
		});

		if (!response.ok) {
			throw new Error('Failed to create contact');
		}
		return await response.json();
	},

	async update(id, contactDto) {
		const response = await fetch(`http://localhost:5219/api/contacts/${id}`, {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(contactDto),
		});

		if (!response.ok) {
			throw new Error(`Error HTTP: ${response.status}`);
		}

		return true;
	},

	async delete(id) {
		const response = await fetch(`http://localhost:5219/api/contacts/${id}`, {
			method: 'DELETE',
		});

		if (!response.ok) {
			throw new Error(`Error HTTP: ${response.status}`);
		}
		return true;
	},
};
