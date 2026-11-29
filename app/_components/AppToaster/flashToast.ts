// A toast that survives a full page load.
// Login / logout change who the user is, and the Navbar lives in the layout,
// which client navigation never redraws: only a full load gives fresh counts.
// A full load wipes the toast, so the message waits in sessionStorage and
// AppToaster shows it once the new page is up.

const KEY = "flash-toast";

export type FlashToast = { message: string; icon?: string };

export function navigateWithToast(url: string, toast: FlashToast) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(toast));
  } catch {
    // storage blocked (private mode...): we still navigate, just no toast
  }
  window.location.assign(url);
}

// Reads the waiting toast once, then removes it
export function takeFlashToast(): FlashToast | null {
  try {
    const saved = sessionStorage.getItem(KEY);
    if (!saved) return null;
    sessionStorage.removeItem(KEY);
    return JSON.parse(saved) as FlashToast;
  } catch {
    return null;
  }
}
