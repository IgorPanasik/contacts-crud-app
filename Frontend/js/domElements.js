export const domElements = {
	// btns
	$createContact: document.querySelector('#createContact'),
	$closeModal: document.querySelector('#closeModal'),
	$closeModalCancel: document.querySelector('#closeModalCancel'),
	$saveContact: document.querySelector('#saveContact'),

	//inputs
	$id: document.querySelector('#contactId'),
	$name: document.querySelector('#contactName'),
	$phone: document.querySelector('#contactPhone'),
	$job: document.querySelector('#contactJob'),
	$birth: document.querySelector('#contactBirth'),

	//form

	$formControl: document.querySelectorAll('.form-control'),

	//modal
	$contactModal: document.querySelector('#contactModal'),
	$contactForm: document.querySelector('#contactForm'),
	$modalTitle: document.querySelector('#modalTitle'),

	//table
	$contactsTableBody: document.querySelector('#contactsTableBody'),

	//toast
	$toast: document.querySelector('#live-toast'),
	$toastBody: document.querySelector('#toast-body-text'),
};
