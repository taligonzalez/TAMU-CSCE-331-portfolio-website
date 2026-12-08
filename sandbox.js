// Functional image sliders for each .blogFrame's .carousel
// Each carousel is wired up independently so multiple sliders can live on one page.
// Pressing left/right slides the track horizontally with a CSS transition.

document.addEventListener('DOMContentLoaded', () => {
  const carousels = document.querySelectorAll('.carousel');

  carousels.forEach((carousel) => {
    const track = carousel.querySelector('.slideTrack');
    const slides = Array.from(carousel.querySelectorAll('.slide'));
    const blogFrame = carousel.closest('.blogFrame');
    const dots = blogFrame
      ? Array.from(blogFrame.querySelectorAll('.dots span'))
      : [];

    const prevBtn = carousel.querySelector('.prevBtn');
    const nextBtn = carousel.querySelector('.nextBtn');

    if (!track || slides.length === 0) return;

    let currentIndex = slides.findIndex((slide) =>
      slide.classList.contains('active')
    );
    if (currentIndex === -1) currentIndex = 0;

    function goToSlide(index) {
      const total = slides.length;
      currentIndex = (index + total) % total;

      // Slide the track so the current slide is in view
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentIndex);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
      });
    }

    // Allow clicking a dot directly to jump to that slide
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goToSlide(i));
    });

    // Initialize position/state in case markup didn't mark an active slide
    goToSlide(currentIndex);
  });

  // ===== Image popup modal =====
  const imgModal = document.getElementById('imgModal');
  const imgModalImage = document.getElementById('imgModalImage');
  const imgModalHeading = document.getElementById('imgModalHeading');
  const imgModalDesc = document.getElementById('imgModalDesc');
  const imgModalClose = imgModal
    ? imgModal.querySelector('.imgModalClose')
    : null;

  function openImgModal(src, alt, heading, desc) {
    if (!imgModal || !imgModalImage) return;
    imgModalImage.src = src;
    imgModalImage.alt = alt || 'Enlarged view';
    if (imgModalHeading) imgModalHeading.textContent = heading || '';
    if (imgModalDesc) imgModalDesc.textContent = desc || '';
    imgModal.classList.add('open');
  }

  function closeImgModal() {
    if (!imgModal || !imgModalImage) return;
    imgModal.classList.remove('open');
    imgModalImage.src = '';
    if (imgModalHeading) imgModalHeading.textContent = '';
    if (imgModalDesc) imgModalDesc.textContent = '';
  }

  // Clicking any slide image opens the popup with that post's heading/text.
  // Use data-title / data-desc on an <img> to override the text per-image;
  // otherwise it falls back to that slider's post title/description.
  document.querySelectorAll('.carousel .slide img').forEach((img) => {
    img.addEventListener('click', () => {
      const blogFrame = img.closest('.blogFrame');
      const fallbackHeading = blogFrame
        ? blogFrame.querySelector('.postTitle')?.textContent.trim()
        : '';
      const fallbackDesc = blogFrame
        ? blogFrame.querySelector('.postDesc')?.textContent.trim()
        : '';

      openImgModal(
        img.src,
        img.alt,
        img.dataset.title || fallbackHeading,
        img.dataset.desc || fallbackDesc
      );
    });
  });

  // X button closes the popup
  if (imgModalClose) {
    imgModalClose.addEventListener('click', closeImgModal);
  }

  // Clicking the dark backdrop (outside the image) also closes it
  if (imgModal) {
    imgModal.addEventListener('click', (event) => {
      if (event.target === imgModal) closeImgModal();
    });
  }

  // Escape key closes the popup
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeImgModal();
  });
});
