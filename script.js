const themeToggles = document.querySelectorAll(".theme-toggle");

themeToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
        const isLight = document.body.dataset.theme !== "light";
        document.body.dataset.theme = isLight ? "light" : "dark";
        themeToggles.forEach((button) => {
            button.setAttribute("aria-pressed", String(isLight));
            button.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
        });
    });
});

const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector("#post-search");
const postFilter = document.querySelector("#post-filter");
const noPostsMessage = document.querySelector("#no-posts");

if (searchToggle && searchPanel && postFilter && noPostsMessage) {
    searchToggle.addEventListener("click", () => {
        const isOpening = searchPanel.hidden;
        searchPanel.hidden = !isOpening;
        searchToggle.setAttribute("aria-expanded", String(isOpening));

        if (isOpening) {
            postFilter.focus();
        } else {
            postFilter.value = "";
            filterPosts("");
        }
    });

    postFilter.addEventListener("input", () => filterPosts(postFilter.value));
}

function filterPosts(query) {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const posts = document.querySelectorAll("[data-filter-item]");
    let visibleCount = 0;

    posts.forEach((post) => {
        const matches = post.textContent.toLocaleLowerCase().includes(normalizedQuery);
        post.hidden = !matches;
        if (matches) visibleCount += 1;
    });

    if (noPostsMessage) {
        noPostsMessage.hidden = visibleCount > 0;
    }
}

document.querySelectorAll("#current-year").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
});
