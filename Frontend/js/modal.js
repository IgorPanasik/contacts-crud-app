import { domElements } from './domElements.js';
import { valid } from './valid.js';

let bModal = null;
export const modalManager = {
	init() {
		bModal = new bootstrap.Modal(domElements.$contactModal);
	},

	openCreate(form, contactId, modalTitle) {
		valid.clearValidation();
		form.reset();
		contactId.value = '';
		modalTitle.textContent = 'Add a new contact';
		bModal.show();
	},

	openEdit(
		contact,
		modalTitle,
		contactId,
		contactName,
		contactPhone,
		contactJob,
		contactBirth,
	) {
		valid.clearValidation();
		modalTitle.textContent = 'Edit content';
		contactId.value = contact.id;
		contactName.value = contact.name;
		contactPhone.value = contact.mobilePhone;
		contactJob.value = contact.jobTitle;
		contactBirth.value = contact.birthDate.split('T')[0];
		bModal.show();
	},

	close() {
		if (bModal) bModal.hide();
	},

	getFormData() {
		return {
			id: domElements.$id.value,
			name: domElements.$name.value,
			mobilePhone: domElements.$phone.value,
			jobTitle: domElements.$job.value,
			birthDate: domElements.$birth.value,
		};
	},
};
