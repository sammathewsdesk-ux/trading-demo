import { crudeCargo } from './crudeCargo.js';
import { gasLngPower } from './gasLngPower.js';

export const SCENARIOS = [crudeCargo, gasLngPower];
export const scenarioById = (id) => SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
export { crudeCargo, gasLngPower };
