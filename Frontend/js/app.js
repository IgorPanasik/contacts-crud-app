import { api } from './api.js';
import { domElements } from './domElements.js';
import { initDateLimits } from './initDateLimits.js';
import { modalManager } from './modal.js';
import { showToast } from './showToast.js';
import { valid } from './valid.js';

document.addEventListener('DOMContentLoaded', () => {
	modalManager.init();
	initDateLimits();
	renderTable();
	setupEventListener();
});

function setupEventListener() {
	domElements.$createContact.addEventListener('click', () =>
		modalManager.openCreate(
			domElements.$contactForm,
			domElements.$id,
			domElements.$modalTitle,
		),
	);
	domElements.$closeModal.addEventListener('click', () => modalManager.close());
	domElements.$closeModalCancel.addEventListener('click', () =>
		modalManager.close(),
	);
	domElements.$saveContact.addEventListener('click', handleSave);

	domElements.$contactsTableBody.addEventListener('click', async (ev) => {
		const target = ev.target.closest('button');
		if (!target) return;

		const id = target.dataset?.id;
		if (!id) return;

		if (target.classList.contains('edit-btn')) {
			const contacts = await api.getALL();
			const contact = contacts.find((c) => c.id === Number(id));
			if (contact)
				modalManager.openEdit(
					contact,
					domElements.$modalTitle,
					domElements.$id,
					domElements.$name,
					domElements.$phone,
					domElements.$job,
					domElements.$birth,
				);
		} else if (target.classList.contains('delete-btn')) {
			await api.delete(id);
			renderTable();
			showToast('Contact deleted', 'success');
		}
	});
}

async function renderTable() {
	const fragment = document.createDocumentFragment();

	const tbody = document.querySelector('#contactsTableBody');
	const contacts = await api.getALL();

	if (!contacts || contacts.length === 0) {
		tbody.replaceChildren();
		const tr = document.createElement('tr');
		const td = document.createElement('td');
		td.colSpan = 5;
		td.className = 'text-center text-muted p-4';
		td.textContent = 'List of contacts is empty';
		tr.appendChild(td);
		tbody.appendChild(tr);
		return;
	}

	contacts.forEach((c) => {
		const stringHtml = `<tr>
            <td class="align-middle ps-4 fw-semibold text-capitalize row-name"></td>
            <td class="align-middle row-phone"></td>
            <td class="align-middle row-title text-capitalize"></td>
            <td class="align-middle row-date"></td>
            <td class="text-end pe-4">
                <button class="btn btn-outline-warning btn-sm me-2 edit-btn">Edit</button>
                <button class="btn btn-outline-danger btn-sm delete-btn">Delete</button>
            </td>
        </tr>`;

		const template = document.createElement('template');
		template.innerHTML = stringHtml.trim();
		const tr = template.content.querySelector('tr');

		tr.querySelector('.row-name').textContent = c.name;
		tr.querySelector('.row-phone').textContent = c.mobilePhone;
		tr.querySelector('.row-title').textContent = c.jobTitle;
		tr.querySelector('.row-date').textContent = c.birthDate.split('T')[0];

		tr.querySelector('.edit-btn').dataset.id = c.id;
		tr.querySelector('.delete-btn').dataset.id = c.id;
		fragment.appendChild(tr);
	});

	tbody.replaceChildren(fragment);
}

async function handleSave() {
	if (
		!valid.validateForm(
			domElements.$name,
			domElements.$phone,
			domElements.$job,
			domElements.$birth,
		)
	)
		return;
	const formData = modalManager.getFormData();

	try {
		if (formData.id) {
			await api.update(formData.id, formData);
		} else {
			await api.create(formData);
		}
		modalManager.close();
		renderTable();
		showToast('Contact saved successfully!', 'success');
	} catch (error) {
		showToast('Error: ' + error.message, 'danger');
		console.error(error);
	}
}
