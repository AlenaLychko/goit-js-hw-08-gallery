

const gallery = document.querySelector(".js-gallery");
const lightbox = document.querySelector(".js-lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const closeBtn = document.querySelector('[data-action="close-lightbox"]');
const overlay = document.querySelector(".lightbox__overlay");
if (event.target.tagName !== "IMG") return;
const largeImage = event.target.dataset.source;
const createGalleryItems = function () {
  const items = galleryItems.map((item) => {
    const list = document.createElement("li");
    list.classList.add("gallery__item");

    const link = document.createElement("a");
    link.classList.add("gallery__link");
    link.href = item.original;

    const img = document.createElement("img");
    img.classList.add("gallery__image");
    img.src = item.preview;
    img.dataset.source = item.original;
    img.alt = item.description;

    link.append(img);
    li.append(link);

    return li;
  });

  gallery.append(...items);
};

createGalleryItems();