// Inlined before paint. No audio calls, dependencies or artificial waiting.
(() => {
  const root = document.documentElement;
  if (window.__guitoroOriginalComponents) {
    document.querySelector('style[data-myguitar-presentation]')?.remove();
    document.addEventListener(
      'DOMContentLoaded',
      () => document.querySelector('#myguitar-boot-status')?.remove(),
      { once: true },
    );
    for (const name of ['data-myguitar-boot', 'data-studio-ui', 'data-myguitar'])
      root.removeAttribute(name);
    return;
  }
  const boot = (window.__myguitarBoot = {
    fail(message) {
      if (root.dataset.myguitarBoot === 'ready') return;
      root.dataset.myguitarBoot = 'error';
      const status = document.querySelector('#myguitar-boot-status');
      if (status) {
        status.hidden = false;
        status.querySelector('span').textContent =
          message || 'Não foi possível abrir o instrumento. Confira a conexão e tente novamente.';
        status.querySelector('button').hidden = false;
      }
    },
  });
  window.addEventListener(
    'error',
    (event) => {
      if (event.target?.matches?.('script,link[rel=stylesheet]')) boot.fail();
    },
    true,
  );
  window.addEventListener('unhandledrejection', () => {
    if (root.dataset.myguitarBoot !== 'ready') boot.fail();
  });
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      if (root.dataset.myguitarBoot === 'error') boot.fail();
      document
        .querySelector('#myguitar-boot-status button')
        ?.addEventListener('click', () => location.reload());
    },
    { once: true },
  );
})();
