(async () => {
  console.log("Starting WhatsApp participant scraper...");

  const dialog = document.querySelector('[role="dialog"]');
  if (!dialog) {
    console.error("Open group info → participants list first.");
    return;
  }

  // find actual scroll container
  const scrollBox = [...dialog.querySelectorAll("*")]
    .find(el => el.scrollHeight > el.clientHeight + 100);

  if (!scrollBox) {
    console.error("Scrollable participants list not found.");
    return;
  }

  const numbers = new Set();

  function collectVisibleNumbers() {
    dialog.querySelectorAll("span._ao3e").forEach(el => {
      const text = el.getAttribute("title") || el.textContent;
      if (!text) return;

      const match = text.match(/\+?\d[\d\s]{9,}/);
      if (match) numbers.add(match[0].replace(/\s/g, ""));
    });

    console.log("Collected so far:", numbers.size);
  }

  console.log("Scrolling slowly and collecting numbers...");

  let lastScroll = -1;
  let sameScrollCount = 0;

  // scroll step-by-step (human-like)
  while (sameScrollCount < 8) {
    collectVisibleNumbers();

    scrollBox.scrollTop += 400; // small step
    await new Promise(r => setTimeout(r, 1200));

    if (scrollBox.scrollTop === lastScroll) sameScrollCount++;
    else sameScrollCount = 0;

    lastScroll = scrollBox.scrollTop;
  }

  // collect final visible items
  collectVisibleNumbers();

  const result = [...numbers];

  console.log(`✅ FINAL: Found ${result.length} numbers`);
  console.log(result);

  if (!result.length) return;

  // download
  const blob = new Blob([result.join("\n")], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = `whatsapp_numbers_${Date.now()}.txt`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  console.log("Download complete.");
})();