(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  const url = file => new URL(file, base).href;
  window.initRover = container => {
    const clip = document.createElement('video');
    clip.muted = clip.defaultMuted = clip.loop = clip.playsInline = true;
    clip.setAttribute('playsinline', '');
    clip.setAttribute('muted', '');
    clip.disablePictureInPicture = true;
    clip.preload = 'metadata';
    clip.width = 1152;
    clip.height = 720;
    clip.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block';
    clip.setAttribute('aria-hidden', 'true');
    container.replaceChildren(clip);
    let mode;
    const extension = clip.canPlayType('video/mp4; codecs="avc1.64001f"') ? '.mp4' : '.webm';
    let playing = true;
    function play() {
      playing = true;
      clip.play().catch(error => {
        if (playing && error.name === 'NotAllowedError') {
          // Keep the poster available even if autoplay is blocked.
          clip.controls = true;
          clip.removeAttribute('aria-hidden');
        }
      });
    }
    function pause() {
      playing = false;
      clip.pause();
    }
    function setMode(next) {
      if (mode === next || (next !== 'soil' && next !== 'seed')) return;
      mode = next;
      clip.poster = url(next + '.webp');
      clip.src = url(next + extension);
      if (playing) play();
    }
    setMode('soil');
    return {setMode, play, pause};
  };
})();
