// YouTube Minimal - Content Script
// Hides everything except search bar on home feed and removes recommendations on video pages

(function() {
  'use strict';

  // Function to check if we're on home feed
  function isHomeFeed() {
    const path = window.location.pathname;
    return path === '/' || path === '/feed' || path === '/feed/';
  }

  // Function to check if we're on a video page
  function isVideoPage() {
    return window.location.pathname.startsWith('/watch');
  }

  // Function to hide elements on home feed
  function hideHomeFeedElements() {
    if (!isHomeFeed()) return;

    // Hide sidebar/guide
    const guide = document.querySelector('#guide, ytd-app #guide, #guide-inner-content');
    if (guide) guide.style.display = 'none';

    // Hide all video grids and content
    const richGrid = document.querySelector('ytd-rich-grid-renderer');
    if (richGrid) richGrid.style.display = 'none';

    const twoColumn = document.querySelector('ytd-two-column-browse-results-renderer');
    if (twoColumn) twoColumn.style.display = 'none';

    // Hide browse results
    const browse = document.querySelector('ytd-browse');
    if (browse) {
      const grid = browse.querySelector('ytd-rich-grid-renderer');
      if (grid) grid.style.display = 'none';
    }

    // Hide shorts shelf
    const shortsShelf = document.querySelector('ytd-reel-shelf-renderer');
    if (shortsShelf) shortsShelf.style.display = 'none';

    // Ensure search bar stays visible
    const searchBox = document.querySelector('ytd-searchbox, #search-form');
    if (searchBox) {
      searchBox.style.display = 'block';
      searchBox.style.visibility = 'visible';
    }
  }

  // Function to hide recommendations on video pages
  function hideVideoRecommendations() {
    if (!isVideoPage()) return;

    // Hide sidebar recommendations (right side)
    const secondary = document.querySelector('#secondary, ytd-watch-next-secondary-results-renderer');
    if (secondary) secondary.style.display = 'none';

    // Hide related videos
    const related = document.querySelector('#related, ytd-watch-next-secondary-results-renderer');
    if (related) related.style.display = 'none';

    // Hide end screen recommendations
    const endScreen = document.querySelector('ytd-endscreen-renderer');
    if (endScreen) endScreen.style.display = 'none';

    // Hide watch next section
    const watchNext = document.querySelector('ytd-watch-next-secondary-results-renderer');
    if (watchNext) watchNext.style.display = 'none';

    // Make video player take full width
    const primary = document.querySelector('#primary');
    if (primary) {
      primary.style.maxWidth = '100%';
    }
  }

  // Function to run all hiding functions
  function applyMinimalMode() {
    hideHomeFeedElements();
    hideVideoRecommendations();
  }

  // Run immediately
  applyMinimalMode();

  // Use MutationObserver to handle dynamic content loading
  const observer = new MutationObserver(function() {
    applyMinimalMode();
  });

  // Start observing when DOM is ready
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    });
  }

  // Listen for YouTube's SPA navigation (pushState/popState)
  let lastUrl = location.href;
  const urlObserver = new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      setTimeout(applyMinimalMode, 300);
    }
  });

  urlObserver.observe(document, { subtree: true, childList: true });

  // Also listen to popstate events
  window.addEventListener('popstate', () => {
    setTimeout(applyMinimalMode, 300);
  });

  // Listen for pushState/replaceState
  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function() {
    originalPushState.apply(history, arguments);
    setTimeout(applyMinimalMode, 300);
  };

  history.replaceState = function() {
    originalReplaceState.apply(history, arguments);
    setTimeout(applyMinimalMode, 300);
  };

})();

