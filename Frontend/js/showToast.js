import { domElements } from './domElements.js';

const bootstrapToast = bootstrap.Toast.getOrCreateInstance(domElements.$toast, {
	autohide: true,
	delay: 4000,
});

domElements.$toast.addEventListener('show.bs.toast', () => {
	domElements.$toast.classList.remove('slide-out');
	domElements.$toast.classList.add('slide-in');
});

domElements.$toast.addEventListener('hide.bs.toast', () => {
	domElements.$toast.classList.remove('slide-in');
	domElements.$toast.classList.add('slide-out');
});

domElements.$toast.addEventListener('hidden.bs.toast', () => {
	domElements.$toast.classList.remove('slide-out');
});

export const showToast = (message, type = 'success') => {
	domElements.$toastBody.textContent = message;
	domElements.$toast.classList.remove('text-bg-success', 'text-bg-danger');

	if (type === 'success') {
		domElements.$toast.classList.add('text-bg-success');
	} else if (type === 'danger') {
		domElements.$toast.classList.add('text-bg-danger');
	}

	bootstrapToast.show();
};
