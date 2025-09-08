document.getElementById("pick").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      // Collect all problem links visible on the page
      let problems = [...document.querySelectorAll("a[href^='/problems/']")]
        .map(a => a.href)
        .filter(href => href.includes("/problems/"));

      if (problems.length === 0) {
        alert("No solved problems visible! Apply 'Solved' filter and scroll down if needed.");
        return;
      }

      // Pick random problem
      let randomProblem = problems[Math.floor(Math.random() * problems.length)];
      window.open(randomProblem, "_blank");
    }
  });
});
