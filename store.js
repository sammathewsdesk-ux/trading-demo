// Shared app context (kept separate from app.js so modes can consume it
// without a circular import back to the App component).
import { createContext, useContext } from './html.js';

export const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);
