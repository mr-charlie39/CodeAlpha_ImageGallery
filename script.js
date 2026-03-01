const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
let activeCategory = 'all';

const getVisibleItems = () => {
	if (activeCategory === 'all') {
		return galleryItems;
	}

	return galleryItems.filter(
		(item) => item.dataset.category === activeCategory
	);
};

const updateFilterUI = (category) => {
	activeCategory = category;

	filterButtons.forEach((button) => {
		button.classList.toggle('is-active', button.dataset.filter === category);
	});

	galleryItems.forEach((item) => {
		const match = category === 'all' || item.dataset.category === category;
		item.classList.toggle('hidden', !match);
	});
};

const showImageByIndex = (index) => {
	const visibleItems = getVisibleItems();
	if (!visibleItems.length) {
		return;
	}

	currentIndex = (index + visibleItems.length) % visibleItems.length;
	const currentItem = visibleItems[currentIndex];
	const image = currentItem.querySelector('img');

	lightboxImage.src = image.src;
	lightboxImage.alt = image.alt;
};

const openLightbox = (clickedItem) => {
	const visibleItems = getVisibleItems();
	currentIndex = visibleItems.indexOf(clickedItem);

	showImageByIndex(currentIndex);
	lightbox.classList.add('active');
	lightbox.setAttribute('aria-hidden', 'false');
	document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
	lightbox.classList.remove('active');
	lightbox.setAttribute('aria-hidden', 'true');
	document.body.style.overflow = '';
};

filterButtons.forEach((button) => {
	button.addEventListener('click', () => {
		updateFilterUI(button.dataset.filter);
	});
});

galleryItems.forEach((item) => {
	item.addEventListener('click', () => openLightbox(item));
});

prevBtn.addEventListener('click', () => showImageByIndex(currentIndex - 1));
nextBtn.addEventListener('click', () => showImageByIndex(currentIndex + 1));

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
	if (event.target === lightbox) {
		closeLightbox();
	}
});

document.addEventListener('keydown', (event) => {
	if (!lightbox.classList.contains('active')) {
		return;
	}

	if (event.key === 'Escape') {
		closeLightbox();
	}

	if (event.key === 'ArrowRight') {
		showImageByIndex(currentIndex + 1);
	}

	if (event.key === 'ArrowLeft') {
		showImageByIndex(currentIndex - 1);
	}
});

updateFilterUI('all');
