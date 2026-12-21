const prepareStory = async () => {
  await document.fonts.ready;
  const storyBlocks = document.querySelectorAll<HTMLElement>(".story-block");

  document
    .querySelectorAll<HTMLElement>(".story-block p")
    .forEach((paragraph) => {
      const text = paragraph.textContent?.trim();
      if (!text) return;
      const textNode = document.createTextNode(text);
      paragraph.replaceChildren(textNode);

      const lines = new Map<number, string[]>();
      const range = document.createRange();
      for (const match of text.matchAll(/\S+/g)) {
        const word = match[0];
        const start = match.index ?? 0;
        range.setStart(textNode, start);
        range.setEnd(textNode, start + word.length);
        const top = Math.round(range.getBoundingClientRect().top);
        const line = lines.get(top) ?? [];
        line.push(word);
        lines.set(top, line);
      }

      paragraph.replaceChildren(
        ...[...lines.values()].map((words) => {
          const line = document.createElement("span");
          line.className = "story-line";
          line.textContent = words.join(" ");
          return line;
        }),
      );
    });

  document.documentElement.classList.add("story-prepared");
  const reveal = async (
    elements: HTMLElement[],
    distance: string,
    stagger: number,
    duration: number,
  ) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "none";
      });
      return;
    }

    await Promise.all(
      elements.map(async (element, index) => {
        const animation = element.animate(
          [
            { opacity: 0, transform: `translateY(${distance})` },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration,
            delay: index * stagger,
            easing: "cubic-bezier(0.2, 0, 0, 1)",
            fill: "both",
          },
        );
        await animation.finished;
      }),
    );
  };

  let revealQueue = Promise.resolve();
  if ("IntersectionObserver" in window) {
    const observeBlocks = (blocks: HTMLElement[], rootMargin: string) => {
      const storyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const block = entry.target as HTMLElement;
            storyObserver.unobserve(entry.target);
            revealQueue = revealQueue.then(async () => {
              const heading = block.querySelector<HTMLElement>("h1, h2");
              const lines = [
                ...block.querySelectorAll<HTMLElement>(".story-line"),
              ];
              const yearDigits = [
                ...block.querySelectorAll<HTMLElement>(".story-year-digit"),
              ];
              const storyElements = [...(heading ? [heading] : []), ...lines];
              if (storyElements.length) {
                const isMobile =
                  window.matchMedia("(max-width: 700px)").matches;
                await reveal(
                  storyElements,
                  "12px",
                  isMobile ? 100 : 140,
                  isMobile ? 300 : 360,
                );
              }
              if (yearDigits.length) await reveal(yearDigits, "105%", 100, 560);
            });
          }
        },
        { rootMargin, threshold: 0.01 },
      );

      blocks.forEach((block) => storyObserver.observe(block));
    };

    observeBlocks(
      [...storyBlocks].filter(
        (block) => !block.querySelector(".story-year-digit"),
      ),
      "0px 0px -20% 0px",
    );
    observeBlocks(
      [...storyBlocks].filter((block) =>
        block.querySelector(".story-year-digit"),
      ),
      "0px 0px -10% 0px",
    );

    const mobileYearTitle = document.querySelector<HTMLElement>(
      "[data-mobile-year-title]",
    );
    const mobileYearDigits = [
      ...(mobileYearTitle?.querySelectorAll<HTMLElement>(
        ".mobile-year-digit",
      ) ?? []),
    ];
    const mobileWarning = document.querySelector<HTMLElement>(
      "[data-mobile-warning]",
    );
    const mobileCards = [
      ...document.querySelectorAll<HTMLElement>("[data-mobile-card]"),
    ];

    if (
      mobileYearTitle &&
      mobileYearDigits.length &&
      mobileWarning &&
      mobileCards.length
    ) {
      const mobileObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          mobileObserver.disconnect();
          revealQueue = revealQueue.then(async () => {
            await reveal(mobileYearDigits, "105%", 100, 560);
            await reveal([mobileWarning, ...mobileCards], "12px", 120, 420);
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
      );
      mobileObserver.observe(mobileYearTitle);
    }
  } else {
    document
      .querySelectorAll<HTMLElement>(
        ".story-block h1, .story-block h2, .story-line, .story-year-digit, .mobile-year-digit, [data-mobile-warning], [data-mobile-card]",
      )
      .forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "none";
      });
  }
};

void prepareStory();
