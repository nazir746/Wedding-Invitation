// Background prefetch & off-thread decode for hero calligraphy image.
// Runs after the envelope screen renders so initial load has zero contention,
// while ensuring instant paint when the guest opens the invitation.
let bismillahReady = false;
let started = false;

export const isBismillahReady = () => bismillahReady;

export const preloadBismillah = () => {
  if (started) return;
  started = true;

  if (typeof Image !== 'undefined') {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .catch(() => {})
          .finally(() => {
            bismillahReady = true;
          });
      } else {
        bismillahReady = true;
      }
    };
    img.src = '/assets/bismillah.png';
  }
};
