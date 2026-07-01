// Central htm ⇄ React binding. Every component imports { html, ...hooks } from here,
// so there is exactly one React instance and one htm binding across the whole app.
import React from 'react';
import htm from 'htm';

export const html = htm.bind(React.createElement);

export const {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
  useContext,
  useReducer,
  createContext,
  Fragment,
  createElement,
} = React;

export { React };
