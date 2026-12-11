// podColors.js
//
// The colors a student can pick for the Pomodoro pod. All are bright enough
// for the pod's dark outlines and text to stay readable. The choice is saved
// in this browser; if storage is blocked or the saved value is unknown, the
// pod uses Studyo blue.

export const POD_COLORS = [
  { id: 'blue', label: 'Blue', value: '#5BC0EB' },
  { id: 'green', label: 'Green', value: '#7DD3A0' },
  { id: 'yellow', label: 'Yellow', value: '#FBBF24' },
  { id: 'pink', label: 'Pink', value: '#F5A9D0' },
  { id: 'purple', label: 'Purple', value: '#B9A4F7' },
  { id: 'coral', label: 'Coral', value: '#FF9F7A' },
];

export const DEFAULT_POD_COLOR = 'blue';
export const POD_COLOR_KEY = 'studyo-pod-color';

// The color entry for an id, or the default for anything unknown.
export function findPodColor(id) {
  return POD_COLORS.find(c => c.id === id) || POD_COLORS.find(c => c.id === DEFAULT_POD_COLOR);
}

export function loadPodColor() {
  try {
    return findPodColor(localStorage.getItem(POD_COLOR_KEY)).id;
  } catch {
    return DEFAULT_POD_COLOR; // storage blocked
  }
}

export function savePodColor(id) {
  try {
    localStorage.setItem(POD_COLOR_KEY, findPodColor(id).id);
  } catch {
    // Not saved; the color still applies until the page is reloaded.
  }
}
