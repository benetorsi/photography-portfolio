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
// to each photograph. Add `frame: true` to an album to give its photos a thin black frame.
// Use \n in a description to start a new line.
window.ALBUMS = [
  {
    name: 'montjuïc',
    frame: true,
    description: 'I followed you here. This was your city and you came to this park to think.\nYou showed me around the garden of your thoughts. Many of them were regrets. No wonder there were so many cacti.',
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
    name: 'never happy together',
    description: 'We HAD to play it cool. We all linked arms and stood with serious faces, scaring all the sticky feelings away. In the backyard our love like ivy in the winter.\nSlowly, one-by-one, we let go of each other. You were the first to move onto something better.\nOnly in our minds we watched you leave.',
    photos: [
      { src: 'assets/photos/separate/image00001.jpeg', alt: 'Never happy together 1', text: '' },
      { src: 'assets/photos/separate/image00006.jpeg', alt: 'Never happy together 2', text: '' },
      { src: 'assets/photos/separate/image00012.jpeg', alt: 'Never happy together 3', text: '' },
      { src: 'assets/photos/separate/image00018.jpeg', alt: 'Never happy together 4', text: '' },
      { src: 'assets/photos/separate/image00020.jpeg', alt: 'Never happy together 5', text: '' },
      { src: 'assets/photos/separate/image00024.jpeg', alt: 'Never happy together 6', text: '' },
      { src: 'assets/photos/separate/image00025.jpeg', alt: 'Never happy together 7', text: '' }
    ]
  },
  {
    name: 'antílipsi',
    description: "You and I met here to escape the winter in our cities. I had a bad haircut and I was trying hard not to think about it. Luckily I dropped and broke a glass at the cute cafe so that embarrassment took over.\nIsn't the constant worry of how one is perceived just another form of presence? Maybe even a way of caring for others?\nWe stood in front of the mirror at the shitty b&b and I resisted the urge to look away.",
    photos: [
      { src: 'assets/photos/antílipsi/000229640005.jpg', alt: 'Antílipsi 1', text: '' },
      { src: 'assets/photos/antílipsi/000229640009.jpg', alt: 'Antílipsi 2', text: '' },
      { src: 'assets/photos/antílipsi/000229640011.jpg', alt: 'Antílipsi 3', text: '' },
      { src: 'assets/photos/antílipsi/000229640013.jpg', alt: 'Antílipsi 4', text: '' },
      { src: 'assets/photos/antílipsi/000229640017.jpg', alt: 'Antílipsi 5', text: '' },
      { src: 'assets/photos/antílipsi/000229640019.jpg', alt: 'Antílipsi 6', text: '' }
    ]
  }
];

// Backward-compatible fallback (older versions of this template).
window.PORTFOLIO_PHOTOS = window.PORTFOLIO_PHOTOS || window.HOMEPAGE_PHOTOS;
