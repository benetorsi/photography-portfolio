// Homepage slideshow
// Edit this list to change the photographs that cycle automatically on load.
window.HOMEPAGE_PHOTOS = [
  { src: 'assets/photos/homepage/004.jpg', alt: 'Analog photograph 1', caption: '' },
  { src: 'assets/photos/homepage/005.jpg', alt: 'Analog photograph 2', caption: '' },
  { src: 'assets/photos/homepage/006.jpg', alt: 'Analog photograph 3', caption: '' },
  { src: 'assets/photos/homepage/007.jpg', alt: 'Analog photograph 4', caption: '' }
];

// Albums
// Each album renders as a scrollable list of photos, with a short text block next
// to each photograph. Add `dark: true` to an album to show it on a black background.
window.ALBUMS = [
  {
    name: 'montjuïc',
    dark: true,
    description: '',
    photos: [
      { src: 'assets/photos/montjuïc/image00010.jpeg', alt: 'Montjuïc 1', text: '' },
      { src: 'assets/photos/montjuïc/image00011.jpeg', alt: 'Montjuïc 2', text: '' },
      { src: 'assets/photos/montjuïc/image00037.jpeg', alt: 'Montjuïc 3', text: '' },
      { src: 'assets/photos/montjuïc/image00038.jpeg', alt: 'Montjuïc 4', text: '' },
      { src: 'assets/photos/montjuïc/image00039.jpeg', alt: 'Montjuïc 5', text: '' },
      { src: 'assets/photos/montjuïc/image00040.jpeg', alt: 'Montjuïc 6', text: '' },
      { src: 'assets/photos/montjuïc/image00056.jpeg', alt: 'Montjuïc 7', text: '' },
      { src: 'assets/photos/montjuïc/image00057.jpeg', alt: 'Montjuïc 8', text: '' }
    ]
  },
  {
    name: 'before our separate ways',
    description: '',
    photos: [
      { src: 'assets/photos/separate/image00001.jpeg', alt: 'Before our separate ways 1', text: '' },
      { src: 'assets/photos/separate/image00006.jpeg', alt: 'Before our separate ways 2', text: '' },
      { src: 'assets/photos/separate/image00012.jpeg', alt: 'Before our separate ways 3', text: '' },
      { src: 'assets/photos/separate/image00018.jpeg', alt: 'Before our separate ways 4', text: '' },
      { src: 'assets/photos/separate/image00020.jpeg', alt: 'Before our separate ways 5', text: '' },
      { src: 'assets/photos/separate/image00024.jpeg', alt: 'Before our separate ways 6', text: '' },
      { src: 'assets/photos/separate/image00025.jpeg', alt: 'Before our separate ways 7', text: '' }
    ]
  }
];

// Backward-compatible fallback (older versions of this template).
window.PORTFOLIO_PHOTOS = window.PORTFOLIO_PHOTOS || window.HOMEPAGE_PHOTOS;
