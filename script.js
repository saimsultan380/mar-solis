const artworks = [
    // ORIGIN (ORIGEN)
    {
        id: "huracan-espacial",
        category: "ORIGEN (ORIGIN)",
        type: "drawing",
        title: "Huracán Espacial",
        year: "2025",
        material: "Chalk on wood",
        dimensions: "400x100 cm",
        location: "CENTROCENTRO, Madrid",
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&h=800&fit=crop"
    },
    {
        id: "origen-exhibition",
        category: "ORIGEN (ORIGIN)",
        type: "sculpture",
        title: "Origen (exposición en CentroCentro)",
        year: "2024",
        material: "Installation view",
        dimensions: "Variable dimensions",
        location: "Madrid",
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&h=800&fit=crop"
    },
    {
        id: "circulo-transformacion",
        category: "ORIGEN (ORIGIN)",
        type: "sculpture",
        title: "Origen. El círculo en transformación",
        year: "2024",
        material: "Steel and light",
        dimensions: "200x200x200 cm",
        location: "Gallery 5",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=800&fit=crop"
    },

    // ARTE Y ESPIRITUALIDAD
    {
        id: "horizonte-luz-cosmica",
        category: "ARTE Y ESPIRITUALIDAD. IMAGINAR LO EXTRAORDINARIO",
        type: "sculpture",
        title: "Horizonte de Luz Cósmica",
        year: "2023",
        material: "Mixed Media",
        dimensions: "150x150 cm",
        location: "Private Collection",
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&h=800&fit=crop"
    },
    {
        id: "ripple-onda-expansiva",
        category: "ARTE Y ESPIRITUALIDAD. IMAGINAR LO EXTRAORDINARIO",
        type: "performance",
        title: "RIPPLE: Onda Expansiva (Performance)",
        year: "2023",
        material: "Live Performance",
        dimensions: "N/A",
        location: "Tokyo",
        image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=800&fit=crop"
    },

    // INGRAVIDOS
    {
        id: "ingravidos-1",
        category: "INGRAVIDOS",
        type: "sculpture",
        title: "Ingrávidos 1",
        year: "2022",
        material: "Aluminum",
        dimensions: "80x40x40 cm",
        location: "Museum of Modern Art",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=1200&h=800&fit=crop"
    },
    {
        id: "ingravidos-2",
        category: "INGRAVIDOS",
        type: "sculpture",
        title: "Ingrávidos 2",
        year: "2022",
        material: "Suspended aluminum",
        dimensions: "90x45x45 cm",
        location: "Museum of Modern Art",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=1200&h=800&fit=crop"
    },

    // PRINCIPIO DE INCERTIDUMBRE
    {
        id: "fluctuacion-cuantica",
        category: "PRINCIPIO DE INCERTIDUMBRE",
        type: "photography",
        title: "Fluctuación Cuántica",
        year: "2024",
        material: "Digital Print",
        dimensions: "100x140 cm",
        location: "Berlin",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop"
    },
    {
        id: "infinitos",
        category: "PRINCIPIO DE INCERTIDUMBRE",
        type: "drawing",
        title: "Infinitos",
        year: "2023",
        material: "Ink on Paper",
        dimensions: "50x70 cm",
        location: "Archive",
        image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=1200&h=800&fit=crop"
    },
    {
        id: "instalacion-espacio-tiempo",
        category: "PRINCIPIO DE INCERTIDUMBRE",
        type: "sculpture",
        title: "Instalación Espacio-Tiempo",
        year: "2023",
        material: "Mixed media installation",
        dimensions: "Variable",
        location: "Contemporary Art Museum",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&h=800&fit=crop"
    },
    {
        id: "origen-ii",
        category: "PRINCIPIO DE INCERTIDUMBRE",
        type: "drawing",
        title: "Origen II",
        year: "2022",
        material: "Charcoal on canvas",
        dimensions: "120x90 cm",
        location: "Private collection",
        image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=1200&h=800&fit=crop"
    },
    {
        id: "oscilaciones",
        category: "PRINCIPIO DE INCERTIDUMBRE",
        type: "sculpture",
        title: "Oscilaciones",
        year: "2022",
        material: "Kinetic sculpture",
        dimensions: "180x60x60 cm",
        location: "Science Museum",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop"
    },
    {
        id: "topologia-espacio-tiempo",
        category: "PRINCIPIO DE INCERTIDUMBRE",
        type: "drawing",
        title: "Topología del Espacio-Tiempo",
        year: "2021",
        material: "Digital print",
        dimensions: "100x150 cm",
        location: "Gallery Archive",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop"
    },

    // HORIZONTE DE SUCESOS
    {
        id: "horizonte-sucesos-1",
        category: "HORIZONTE DE SUCESOS",
        type: "photography",
        title: "Event Horizon I",
        year: "2024",
        material: "Photographic series",
        dimensions: "80x120 cm",
        location: "Photography Gallery",
        image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&h=800&fit=crop"
    },
    {
        id: "singularidad",
        category: "HORIZONTE DE SUCESOS",
        type: "sculpture",
        title: "Singularidad",
        year: "2023",
        material: "Black metal and light",
        dimensions: "200x200x300 cm",
        location: "Public installation",
        image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1200&h=800&fit=crop"
    },

];

// Contextual Data for Categories
const categoryData = {
    "ORIGEN (ORIGIN)": {
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&h=800&fit=crop", // Using Huracan image as placeholder or similar
        description: "ORIGEN is a project launched in 2025 as a large-scale installation located on the fourth floor of CentroCentro, consisting of more than 20 sculptural works, drawings, and a performance. It invites the public to explore the nature of the universe through artistic matter. Today, the project continues to evolve, driven by my deep interest in science—especially quantum physics—and its intersection with art as a tool to propose new ways of perceiving our lives.",
        website: "origen.marsolis.art",
        websiteUrl: "https://origen.marsolis.art",
        year: "2025"
    },
    "ARTE Y ESPIRITUALIDAD. IMAGINAR LO EXTRAORDINARIO": {
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&h=800&fit=crop",
        description: "Exploring the connection between the spiritual and the artistic, this collection seeks to visualize the extraordinary aspects of existence.",
        website: "marsolis.art",
        websiteUrl: "#",
        year: "2023"
    },
    // Defaults for others
    "INGRAVIDOS": {
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=1200&h=800&fit=crop",
        description: "A study on weightlessness and suspension using aluminum forms.",
        website: "marsolis.art",
        websiteUrl: "#",
        year: "2022"
    },
    "PRINCIPIO DE INCERTIDUMBRE": {
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop",
        description: "Inspired by Heisenberg's principle, these works capture the fluctuating nature of reality.",
        website: "marsolis.art",
        websiteUrl: "#",
        year: "2023"
    },
    "HORIZONTE DE SUCESOS": {
        image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&h=800&fit=crop",
        description: "Visualizing the point of no return and the boundaries of our perception.",
        website: "marsolis.art",
        websiteUrl: "#",
        year: "2024"
    }
};

const sidebar = document.getElementById('sidebar');
const displayArea = document.getElementById('display-area');

// View Components
const contentHeader = document.getElementById('content-header');
const contentCategoryLabel = document.getElementById('content-category');
const closeBtn = document.getElementById('close-btn');

const artworkView = document.getElementById('artwork-view');
const categoryView = document.getElementById('category-view'); // New Category View

const artImage = document.getElementById('art-image');
const artTitle = document.getElementById('art-title');
const artYear = document.getElementById('art-year');
const artMaterial = document.getElementById('art-material');
const artDimensions = document.getElementById('art-dimensions');
const artLocation = document.getElementById('art-location');
const artType = document.getElementById('art-type');

const filterBtns = document.querySelectorAll('.filter-btn');

// State
let selectedArtworkId = null;
let isCategoryViewOpen = false;

// Initialize
function init() {
    renderSidebar('all');
    setupFilters();
    closeBtn.addEventListener('click', closeView);
    setupLightbox();
    setupNavigation();
    setupSearch();
    setupMobileMenu();
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const activeFilter = document.querySelector('.filter-btn.active').dataset.category;
        renderSidebar(activeFilter, query);

        // Close current view when searching
        if (query) {
            closeView();
        }
    });
}

function setupNavigation() {
    const imageWrapper = document.getElementById('image-wrapper');
    const cursorNav = document.getElementById('cursor-nav');
    const navText = cursorNav.querySelector('.nav-text');

    let mouseX = 0;
    let mouseY = 0;
    let isHovering = false;

    imageWrapper.addEventListener('mouseenter', () => {
        if (!selectedArtworkId || displayArea.classList.contains('preview-mode')) return;
        isHovering = true;
        cursorNav.style.opacity = '1';
    });

    imageWrapper.addEventListener('mousemove', (e) => {
        if (!selectedArtworkId || displayArea.classList.contains('preview-mode')) return;

        const rect = imageWrapper.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        const midpoint = rect.width / 2;

        // Smooth position update
        requestAnimationFrame(() => {
            cursorNav.style.left = mouseX + 'px';
            cursorNav.style.top = mouseY + 'px';
        });

        // Determine if we're on left (previous) or right (next) side
        const isLeftSide = mouseX < midpoint;
        const isFirst = cursorNav.dataset.isFirst === 'true';
        const isLast = cursorNav.dataset.isLast === 'true';

        if (isLeftSide) {
            // Previous side
            if (isFirst) {
                // At first item, hide navigation
                cursorNav.style.opacity = '0';
            } else {
                cursorNav.style.opacity = '1';
                cursorNav.classList.add('prev');
                navText.textContent = 'Previous';
            }
        } else {
            // Next side
            if (isLast) {
                // At last item, hide navigation
                cursorNav.style.opacity = '0';
            } else {
                cursorNav.style.opacity = '1';
                cursorNav.classList.remove('prev');
                navText.textContent = 'Next';
            }
        }
    });

    imageWrapper.addEventListener('click', (e) => {
        if (!selectedArtworkId || displayArea.classList.contains('preview-mode')) return;

        // Prevent if clicking on expand icon
        if (e.target.closest('.expand-icon')) return;

        const rect = imageWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const midpoint = rect.width / 2;

        // Navigate based on which side was clicked
        if (x < midpoint) {
            navigateArtwork(-1); // Previous
        } else {
            navigateArtwork(1); // Next
        }
    });

    imageWrapper.addEventListener('mouseleave', () => {
        isHovering = false;
        cursorNav.style.opacity = '0';
    });
}

function navigateArtwork(direction) {
    if (!selectedArtworkId) return;

    // Get the current artwork
    const currentArt = artworks.find(art => art.id === selectedArtworkId);
    if (!currentArt) return;

    // Get all visible items in the SAME CATEGORY only
    const visibleItems = Array.from(document.querySelectorAll('.art-item')).filter(item => {
        const itemArt = artworks.find(art => art.id === item.dataset.id);
        return itemArt && itemArt.category === currentArt.category;
    });

    const currentIndex = visibleItems.findIndex(item => item.dataset.id === selectedArtworkId);
    if (currentIndex === -1) return;

    let newIndex = currentIndex + direction;

    // Check boundaries - DO NOT wrap around, stay within category
    if (newIndex < 0 || newIndex >= visibleItems.length) {
        // At boundary - don't navigate
        return;
    }

    const newItem = visibleItems[newIndex];
    const newArt = artworks.find(art => art.id === newItem.dataset.id);

    if (newArt) {
        handleClick(newArt, newItem);
    }
}

function updateNavigationState() {
    if (!selectedArtworkId) return;

    const cursorNav = document.getElementById('cursor-nav');
    const currentArt = artworks.find(art => art.id === selectedArtworkId);
    if (!currentArt) return;

    // Get all items in the same category
    const categoryItems = Array.from(document.querySelectorAll('.art-item')).filter(item => {
        const itemArt = artworks.find(art => art.id === item.dataset.id);
        return itemArt && itemArt.category === currentArt.category;
    });

    const currentIndex = categoryItems.findIndex(item => item.dataset.id === selectedArtworkId);

    // Store boundary state for cursor navigation
    cursorNav.dataset.isFirst = currentIndex === 0 ? 'true' : 'false';
    cursorNav.dataset.isLast = currentIndex === categoryItems.length - 1 ? 'true' : 'false';
}

function setupLightbox() {
    // Creating the modal dynamically
    const modalHTML = `
        <div id="lightboxModal" class="lightbox-modal">
            <span class="lightbox-close">&times;</span>
            <img class="lightbox-content" id="lightboxImg">
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('lightboxModal');
    const modalImg = document.getElementById('lightboxImg');
    const span = document.getElementsByClassName("lightbox-close")[0];

    // Select both expand buttons (Artwork View and Category View)
    const expandBtns = document.querySelectorAll('.expand-icon');
    const artImage = document.getElementById('art-image');
    const catImage = document.getElementById('cat-image');
    const catImageWrapper = document.querySelector('.cat-image-wrapper');

    // Function to open modal
    const openModal = (imgSrc) => {
        if (imgSrc) {
            modal.style.display = "flex";
            modalImg.src = imgSrc;
        }
    };

    // Attach listeners to all expand buttons
    expandBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Determine which view is active or which button was clicked
            if (btn.id === 'cat-expand-icon') {
                openModal(catImage.src);
            } else {
                openModal(artImage.src);
            }
        });
    });

    // Also allow clicking the Category Image Wrapper ("View Gallery")
    if (catImageWrapper) {
        catImageWrapper.addEventListener('click', () => {
            openModal(catImage.src);
        });
    }

    // Close Modal
    span.onclick = function () {
        modal.style.display = "none";
    }

    // Click outside to close
    modal.onclick = function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    }
}

function renderSidebar(filter, searchQuery = '') {
    sidebar.innerHTML = '';

    // Group by Category
    const grouped = {};
    const filteredItems = artworks.filter(art => {
        const matchesFilter = filter === 'all' || art.type.toLowerCase() === filter.toLowerCase();
        const matchesSearch = !searchQuery ||
            art.title.toLowerCase().includes(searchQuery) ||
            art.category.toLowerCase().includes(searchQuery) ||
            art.material.toLowerCase().includes(searchQuery);

        return matchesFilter && matchesSearch;
    });

    filteredItems.forEach(art => {
        if (!grouped[art.category]) grouped[art.category] = [];
        grouped[art.category].push(art);
    });

    for (const [category, items] of Object.entries(grouped)) {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'category-group';

        const title = document.createElement('div');
        title.className = 'category-title';
        title.textContent = category;
        groupDiv.appendChild(title);

        items.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'art-item';
            itemDiv.textContent = item.title;
            itemDiv.dataset.id = item.id;

            // Interaction Events
            itemDiv.addEventListener('mouseenter', () => handleHover(item));
            itemDiv.addEventListener('mouseleave', () => handleMouseLeave());
            itemDiv.addEventListener('click', () => handleClick(item, itemDiv));

            groupDiv.appendChild(itemDiv);
        });

        // Make Title Clickable
        title.style.cursor = "pointer";
        title.addEventListener('click', () => showCategoryOverview(category));

        sidebar.appendChild(groupDiv);
    }

    // Show "no results" message if nothing found
    if (filteredItems.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.textContent = 'No artworks found';
        noResults.style.padding = '2rem';
        noResults.style.color = '#999';
        noResults.style.textAlign = 'center';
        sidebar.appendChild(noResults);
    }
}

function updateView(art, isPreview = false) {
    // Smooth transition logic
    // 1. Add fade-out class immediately
    artImage.classList.add('fade-out');

    // 2. Wait for fade out to complete (300ms matches CSS)
    setTimeout(() => {
        // 3. Change content while invisible
        artImage.src = art.image;
        contentCategoryLabel.textContent = art.category;

        artTitle.textContent = art.title;
        artYear.textContent = art.year;
        artMaterial.textContent = art.material;
        artDimensions.textContent = art.dimensions;
        artLocation.textContent = art.location;
        artType.textContent = art.type;

        // View Modes
        if (isPreview) {
            displayArea.classList.add('preview-mode');
            // In preview, we don't need to explicitly show/hide header, CSS does it via .preview-mode class
            // But we DO need to make sure the main container is visible
            artworkView.style.display = 'flex';
            contentHeader.style.display = 'none';
        } else {
            displayArea.classList.remove('preview-mode');
            // Full View
            contentHeader.style.display = 'flex';
            artworkView.style.display = 'flex';
            // Ensure Category View is hidden
            if (categoryView) categoryView.style.display = 'none';
        }

        // 4. Fade back in
        requestAnimationFrame(() => {
            artImage.classList.remove('fade-out');
        });
    }, 300);
}

function handleHover(art) {
    // Disable hover on mobile
    if (window.innerWidth <= 900) return;

    // Only show preview if nothing is currently selected/locked AND Category View is NOT open
    if (!selectedArtworkId && !isCategoryViewOpen) {
        updateView(art, true); // true = isPreview
    }
}

function handleMouseLeave() {
    // Disable on mobile
    if (window.innerWidth <= 900) return;

    // Hide preview only if nothing is selected/locked
    if (!selectedArtworkId && !isCategoryViewOpen) {
        artworkView.style.display = 'none';
        contentHeader.style.display = 'none';
        displayArea.classList.remove('preview-mode');
    }
}

function handleClick(art, element) {
    selectedArtworkId = art.id;
    isCategoryViewOpen = false; // Ensure category view flag is cleared
    document.body.classList.add('mobile-view-active'); // Enable mobile overlay

    // Update active class
    document.querySelectorAll('.art-item').forEach(el => el.classList.remove('active'));
    element.classList.add('active');

    updateView(art, false); // false = not preview (Full View)

    // Update navigation state for category boundaries
    updateNavigationState();
}

function closeView() {
    selectedArtworkId = null;
    isCategoryViewOpen = false;
    document.body.classList.remove('mobile-view-active'); // Disable mobile overlay

    // Remove active class
    document.querySelectorAll('.art-item').forEach(el => el.classList.remove('active'));

    // Hide Content
    displayArea.classList.remove('preview-mode');
    contentHeader.style.display = 'none';
    artworkView.style.display = 'none';
    if (categoryView) categoryView.style.display = 'none';
}

function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update UI
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Logic
            renderSidebar(e.target.dataset.category);
            closeView(); // Reset view on filter change
        });
    });
}

function showCategoryOverview(category) {
    const data = categoryData[category];
    if (!data) return; // Or show default

    // Hide other views
    artworkView.style.display = 'none';
    displayArea.classList.remove('preview-mode'); // Ensure clear view
    document.querySelectorAll('.art-item').forEach(el => el.classList.remove('active')); // Deselect items
    selectedArtworkId = null;
    isCategoryViewOpen = true; // Set flag to block hovers
    document.body.classList.add('mobile-view-active'); // Enable mobile overlay

    // Show Header
    contentHeader.style.display = 'flex';
    contentCategoryLabel.textContent = category;

    // Populate Category View
    const catImage = document.getElementById('cat-image');
    const catDesc = document.getElementById('cat-description');
    const catWebLinkEn = document.getElementById('cat-web-link-en');
    const catWebLinkEs = document.getElementById('cat-web-link-es');
    const catYear = document.getElementById('cat-year');
    const seeArtworksBtn = document.getElementById('see-artworks-btn');

    catImage.src = data.image;
    catDesc.textContent = data.description;

    // Links
    catWebLinkEn.textContent = data.website;
    catWebLinkEn.href = data.websiteUrl;
    catWebLinkEs.textContent = data.website;
    catWebLinkEs.href = data.websiteUrl;

    catYear.textContent = data.year;

    // Show View
    categoryView.style.display = 'flex';

    // Button Logic
    seeArtworksBtn.onclick = () => {
        // On mobile, we need to "close" the view to see the list again
        if (window.innerWidth <= 900) {
            closeView();
        }

        // Scroll to first item of this category in sidebar
        const firstItem = Array.from(document.querySelectorAll('.art-item')).find(item => {
            const art = artworks.find(a => a.id === item.dataset.id);
            return art && art.category === category;
        });

        if (firstItem) {
            // Tiny delay to allow view to close first if needed
            setTimeout(() => {
                firstItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Optional: visual flash
                firstItem.style.color = "#000";
                setTimeout(() => firstItem.style.color = "", 1000);
            }, 100);
        }
    };
}

// Start
init();

function setupMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const menuOverlay = document.getElementById('mobile-menu-overlay');
    const menuCloseBtn = document.getElementById('mobile-menu-close'); // New close button
    const body = document.body;

    if (menuToggle && menuOverlay) {
        // Functions to Open/Close
        const openMenu = () => {
            menuOverlay.classList.add('open');
            body.style.overflow = 'hidden';
        };

        const closeMenu = () => {
            menuOverlay.classList.remove('open');
            body.style.overflow = '';
        };

        // Open
        menuToggle.addEventListener('click', openMenu);

        // Close
        if (menuCloseBtn) {
            menuCloseBtn.addEventListener('click', closeMenu);
        }
    }
}
