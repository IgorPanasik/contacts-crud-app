import { domElements } from './domElements.js';

export const initDateLimits = () => {
	const minDate = new Date();
	minDate.setHours(0, 0, 0, 0);
	minDate.setFullYear(minDate.getFullYear() - 120);
	domElements.$birth.min = minDate.toISOString().split('T')[0];
};
