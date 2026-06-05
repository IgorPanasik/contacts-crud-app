import { domElements } from './domElements.js';

export const valid = {
	validateForm(name, phone, job, birth) {
		if (!birth.value) {
			this.markInvalid(birth);
			return false;
		}

		const [year, month, day] = birth.value.split('-');
		const localBirthDate = new Date(year, month - 1, day);

		const today = new Date();
		today.setHours(0, 0, 0, 0);

		const currentYear = today.getFullYear();
		const minAllowedYear = currentYear - 120;
		const inputYear = parseInt(year, 10);

		if (localBirthDate > today || inputYear < minAllowedYear) {
			this.markInvalid(birth);
			return false;
		}
		this.markValid(birth);

		const regexNameAndJob = /^[A-za-zA-Яа-яЁё\s-]+$/;

		if (name.value.trim().length < 2 || !regexNameAndJob.test(name.value)) {
			this.markInvalid(name);
			return false;
		} else {
			this.markValid(name);
		}

		const phoneRegex = /^\+?[1-9]\d{10,14}$/;
		if (!phoneRegex.test(phone.value.trim())) {
			this.markInvalid(phone);
			return false;
		} else {
			this.markValid(phone);
		}

		if (job.value.trim() === '' || !regexNameAndJob.test(job.value)) {
			this.markInvalid(job);
			return false;
		} else {
			this.markValid(job);
		}

		if (!birth.value || localBirthDate > today || inputYear < minAllowedYear) {
			this.markInvalid(birth);
			return false;
		} else {
			this.markValid(birth);
		}
		return true;
	},

	markValid(el) {
		el.classList.remove('is-invalid');
		el.classList.add('is-valid');
	},

	markInvalid(el) {
		el.classList.remove('is-valid');
		el.classList.add('is-invalid');
	},

	clearValidation() {
		const inputs = domElements.$formControl;
		inputs.forEach((input) => {
			input.classList.remove('is-invalid', 'is-valid');
		});
	},
};
