(() => {
  const navGroups = [
    document.querySelector(".desktop-nav"),
    document.querySelector(".bottom-nav")
  ].filter(Boolean);

  const links = navGroups
    .flatMap((nav) => Array.from(nav.querySelectorAll('a[href^="#"]')));
  const sections = Array.from(new Set(
    links
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean)
  ));

  function setActive(id) {
    links.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function isAtPageEnd() {
    const root = document.documentElement;
    return window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  }

  function updateAtPageEnd() {
    if (isAtPageEnd() && sections.length) {
      setActive(sections[sections.length - 1].id);
    }
  }

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      if (isAtPageEnd()) {
        updateAtPageEnd();
        return;
      }

      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) setActive(visible.target.id);
    }, {
      rootMargin: "-10% 0px -75% 0px",
      threshold: [0.05, 0.25, 0.5]
    });

    sections.forEach((section) => observer.observe(section));
  }

  window.addEventListener("scroll", updateAtPageEnd, { passive: true });

  const currentHash = window.location.hash.slice(1);
  if (currentHash && sections.some((section) => section.id === currentHash)) {
    setActive(currentHash);
  } else if (sections[0]) {
    setActive(sections[0].id);
  }
  updateAtPageEnd();
})();
