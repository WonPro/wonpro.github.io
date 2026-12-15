(() => {
    "use strict";

    const SELECTORS = {
        tabs: ".tab",
        gallery: ".gallery",
        imageModal: ".imgPopUpWindow",
        imageModalClose: ".imgPopUpWindow .closeBtn",
        popupImage: "#popupImg"
    };
    const PORTFOLIO_ITEMS_PER_PAGE = 8;
    const state = {
        lastFocusedElement: null,
        currentPortfolioCategory: "frontend",
        currentPortfolioPage: 1
    };

    const getElement = (selector, parent = document) => parent.querySelector(selector);
    const getElements = (selector, parent = document) => [...parent.querySelectorAll(selector)];
    const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

    function scrollToElement(element, offset = 0) {
        window.scrollTo({
            top: element.getBoundingClientRect().top + window.scrollY - offset,
            behavior: prefersReducedMotion() ? "instant" : "smooth"
        });
    }

    function initScrollEvents() {
        const topButton = getElement(".topBtn");
        const dock = getElement(".utilityDock");
        const band = getElement(".kineticBand");
        const header = getElement(".header");
        const progress = getElement(".scrollProgress");
        const portfolio = getElement("#portfolio");
        let ticking = false;

        function update() {
            const bottom = document.documentElement.scrollHeight - innerHeight;
            const bandRect = band.getBoundingClientRect();
            const dockRect = dock.getBoundingClientRect();
            const overlaps = dockRect.top < bandRect.bottom && dockRect.bottom > bandRect.top;
            // Fade the moving line before it runs under Sound, only while the two intersect.
            if (overlaps) band.style.setProperty("--dock-space", (bandRect.right - dockRect.left + 32) + "px");
            else band.style.removeProperty("--dock-space");
            progress.style.transform = "scaleX(" + Math.min(1, scrollY / Math.max(1, bottom)) + ")";
            header.classList.toggle("sticky", scrollY > 4);
            topButton.hidden = portfolio.getBoundingClientRect().top > innerHeight / 2;
            ticking = false;
        }
        function schedule() {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(update);
        }
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        const sizes = new ResizeObserver(schedule);
        sizes.observe(document.body);
        sizes.observe(dock);
        topButton.addEventListener("click", () => {
            history.replaceState(history.state, "", location.pathname + location.search);
            getElement(".logoLink").focus({ preventScroll: true });
            scrollToElement(document.body);
        });
        update();
    }

    function initSound() {
        const sound = getElement("#player");
        const button = getElement("#toggleButton");
        sound.volume = 0.25;
        let enabled = false;

        function update() {
            button.setAttribute("aria-pressed", String(!sound.paused));
            button.setAttribute("aria-label", sound.paused ? "배경 음악 재생" : "배경 음악 일시정지");
        }
        function sync() {
            if (!enabled || document.hidden || document.body.classList.contains("modal-open")) {
                sound.pause();
                return;
            }
            sound.play().catch((error) => {
                if (error.name === "AbortError") return;
                enabled = false;
                update();
                button.title = "배경 음악을 재생할 수 없습니다. 다시 시도해 주세요.";
            });
        }
        button.addEventListener("click", () => {
            enabled = sound.paused;
            button.removeAttribute("title");
            sync();
        });
        sound.addEventListener("play", update);
        sound.addEventListener("pause", update);
        document.addEventListener("portfolio:modal", sync);
        document.addEventListener("visibilitychange", sync);
    }

    function initShare() {
        const button = getElement(".copyLink");
        getElement(".jumpImages").addEventListener("click", () => {
            const heading = getElement(".projectImagesTitle");
            if (!heading) return;
            heading.focus({ preventScroll: true });
            heading.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "instant" : "smooth" });
        });
        let timeout;
        const reset = () => {
            clearTimeout(timeout);
            button.textContent = "링크 복사";
        };
        document.addEventListener("portfolio:modal", reset);
        button.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(location.href);
                button.textContent = "복사 완료";
            } catch {
                button.textContent = "주소창에서 복사";
            }
            clearTimeout(timeout);
            timeout = setTimeout(reset, 2100);
        });
    }

    function getFocusableElements(container) {
        if (!container) {
            return [];
        }

        return getElements(
            [
                "a[href]",
                "button:not([disabled])",
                "input:not([disabled])",
                "select:not([disabled])",
                "textarea:not([disabled])",
                '[tabindex]:not([tabindex="-1"])'
            ].join(","),
            container
        ).filter((element) => !element.hidden && element.offsetParent !== null);
    }


    function initPortfolio() {
        const gallery = getElement(SELECTORS.gallery);
        const tabs = getElements(SELECTORS.tabs);

        if (!gallery) {
            return;
        }

        const data = Array.isArray(window.portfolioData)
            ? window.portfolioData
            : [];

        // Keep curated order: development projects lead every visit.

        gallery.replaceChildren();

        data.forEach((item) => {
            gallery.append(createPortfolioCard(item));
        });

        preparePortfolioTabs(tabs);

        const saved = history.state?.portfolio;
        const initialTab =
            tabs.find((tab) => tab.dataset.category === saved?.category) ??
            tabs.find((tab) => tab.classList.contains("active")) ??
            tabs[0];

        if (initialTab) {
            selectPortfolioTab(initialTab, tabs, saved?.page);
        } else {
            filterPortfolioItems("uiux");
        }

        gallery.addEventListener("click", (event) => {
            const modalButton = event.target.closest(
                '.card button[data-portfolio-modal="true"]'
            );

            if (!modalButton) {
                return;
            }

            const item = data.find((entry) => String(entry.id) === modalButton.dataset.projectId);
            if (!item) return;

            // Remember this exact listing even when a project belongs to several tabs.
            pushPortfolioProject(item);
            openImageModal(item, modalButton);
        });
    }

    function savePortfolioList(url = location.href) {
        const portfolio = {
            category: state.currentPortfolioCategory,
            page: state.currentPortfolioPage
        };
        history.replaceState({ ...history.state, portfolio, portfolioProject: null }, "", url);
    }

    function projectHash(item) {
        return "#project-" + encodeURIComponent(item.id);
    }

    function pushPortfolioProject(item, listUrl) {
        savePortfolioList(listUrl);
        history.pushState(
            { ...history.state, portfolioProject: String(item.id) },
            "",
            projectHash(item)
        );
    }

    function revealPortfolioTab(tab) {
        const list = tab.parentElement;
        if (!list || list.scrollWidth <= list.clientWidth) return;
        const bounds = list.getBoundingClientRect();
        const active = tab.getBoundingClientRect();
        if (active.left < bounds.left + 8 || active.right > bounds.right - 8) {
            list.scrollLeft += active.left - bounds.left - (bounds.width - active.width) / 2;
        }
    }

    function preparePortfolioTabs(tabs) {
        const tabList = tabs[0]?.parentElement;
        const bar = tabList.parentElement;
        const previous = getElement(".tabPrev", bar);
        const next = getElement(".tabNext", bar);

        function activateTab(tab) {
            if (tab.getAttribute("aria-selected") === "true") {
                // Replay the current page without resetting its pagination.
                revealPortfolioTab(tab);
            } else {
                selectPortfolioTab(tab, tabs);
                savePortfolioList();
            }
            getElement(SELECTORS.gallery).dispatchEvent(new Event("portfolio:tabchange"));
        }

        function moveBy(direction) {
            const current = tabs.findIndex((tab) => tab.classList.contains("active"));
            const tab = tabs[(current + direction + tabs.length) % tabs.length];
            activateTab(tab);
        }
        previous.addEventListener("click", () => moveBy(-1));
        next.addEventListener("click", () => moveBy(1));
        function fitTabs() {
            const fits = tabList.scrollWidth <= bar.clientWidth;
            previous.hidden = next.hidden = fits;
            const current = tabs.find((tab) => tab.classList.contains("active"));
            if (current) revealPortfolioTab(current);
        }
        new ResizeObserver(fitTabs).observe(bar);
        document.fonts.ready.then(fitTabs);

        tabs.forEach((tab, index) => {
            tab.setAttribute("role", "tab");
            tab.setAttribute(
                "aria-selected",
                String(tab.classList.contains("active"))
            );

            if (!tab.id) {
                tab.id = `portfolioTab${index + 1}`;
            }

            tab.addEventListener("click", () => activateTab(tab));

            tab.addEventListener("keydown", (event) => {
                const currentIndex = tabs.indexOf(tab);
                let nextIndex = currentIndex;

                if (event.key === "ArrowRight") {
                    nextIndex = (currentIndex + 1) % tabs.length;
                } else if (event.key === "ArrowLeft") {
                    nextIndex =
                        (currentIndex - 1 + tabs.length) % tabs.length;
                } else if (event.key === "Home") {
                    nextIndex = 0;
                } else if (event.key === "End") {
                    nextIndex = tabs.length - 1;
                } else {
                    return;
                }

                event.preventDefault();
                tabs[nextIndex].focus({ preventScroll: true });
                activateTab(tabs[nextIndex]);
            });
        });
    }

    function selectPortfolioTab(selectedTab, tabs, page = 1) {
        const category = selectedTab.dataset.category ?? "all";
        state.currentPortfolioPage = Number.isInteger(page) && page > 0 ? page : 1;

        tabs.forEach((tab) => {
            const isSelected = tab === selectedTab;

            tab.classList.toggle("active", isSelected);
            tab.setAttribute("aria-selected", String(isSelected));
            tab.setAttribute("tabindex", isSelected ? "0" : "-1");
        });

        getElement(SELECTORS.gallery).setAttribute("aria-labelledby", selectedTab.id);
        filterPortfolioItems(category);
        revealPortfolioTab(selectedTab);
    }

    const categoryNames = {
        frontend: "Frontend", uiux: "UI/UX Design", detail: "Product Pages",
        etc: "Social Media", homepage: "Web Publishing", "ai-video": "AI Video"
    };

    function span(className, text) {
        const element = document.createElement("span");
        element.className = className;
        if (text) element.textContent = text;
        return element;
    }

    function showCategories(container, categories, videoType) {
        const selected = state.currentPortfolioCategory;
        const ordered = categories.includes(selected)
            ? [selected, ...categories.filter((key) => key !== selected)]
            : categories;
        const labels = ordered.map((key) => {
            const label = span("project-category", categoryNames[key]);
            label.dataset.category = key;
            if (key === selected) label.classList.add("is-current");

            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("aria-hidden", "true");
            const use = document.createElementNS(svg.namespaceURI, "use");
            use.setAttribute("href", "#category-" + key);
            svg.append(use);
            label.prepend(svg);
            if (key === "ai-video" && videoType) {
                const type = span("video-type", videoType);
                type.lang = "ko";
                label.append(type);
            }
            return label;
        });
        container.replaceChildren(...labels);
    }

    function createPortfolioCard(item) {
        const card = document.createElement("article");
        const categories = item.categories ?? [item.category];
        const featured = Boolean(item.cardSummary);
        card.className = "card";
        card.dataset.category = categories.join(" ");
        if (item.videoType) card.dataset.videoType = item.videoType;
        card.dataset.id = item.id;
        if (featured) card.classList.add("featured");

        const button = document.createElement("button");
        button.type = "button";
        button.dataset.portfolioModal = "true";
        button.dataset.projectId = item.id;
        button.setAttribute("aria-label", item.title + " 프로젝트 상세 보기");
        button.setAttribute("aria-haspopup", "dialog");

        const frame = span("card-frame");
        frame.setAttribute("aria-hidden", "true");
        if (item.thumbnail) {
            const image = document.createElement("img");
            image.alt = "";
            image.loading = "lazy";
            image.decoding = "async";
            image.className = "card-image";
            image.src = item.preview || item.thumbnail;
            frame.append(image);
            if (item.video || item.watchUrl) frame.append(span("videoFlag", "▶"));
        } else {
            frame.classList.add("card-text-cover");
            frame.append(span("coverText", "Crypto"), span("coverText", "Simulator"));
        }

        const copy = span("card-copy");
        const labels = span("project-categories");
        labels.lang = "en";
        labels.id = "categories-" + item.id;
        button.setAttribute("aria-describedby", labels.id);
        if (featured) copy.append(span("featured-label", "Featured  /  Sellerconnect"));
        copy.append(labels, span("description", item.cardTitle || item.title));
        if (featured) {
            copy.append(span("card-summary", item.cardSummary));
        }
        const skills = item.cardSkills || (item.skills || []).slice(0, 3);
        copy.append(span("card-skills", skills.join("  ·  ")));
        const detailIcon = span("card-open");
        detailIcon.setAttribute("aria-hidden", "true");
        copy.append(detailIcon);
        button.append(frame, copy);
        card.append(button);
        return card;
    }

    function portfolioCards(category) {
        const gallery = getElement(SELECTORS.gallery);
        return getElements(".card", gallery).filter((card) =>
            category === "all" || card.dataset.category.split(" ").includes(category)
        );
    }

    function filterPortfolioItems(category) {
        const gallery = getElement(SELECTORS.gallery);
        if (!gallery) {
            return;
        }

        state.currentPortfolioCategory = category;
        const filteredCards = portfolioCards(category);
        getElement("#workCount").textContent = (categoryNames[category] || "All Works") + "  /  " +
            String(filteredCards.length).padStart(2, "0");

        const totalPages = Math.ceil(
            filteredCards.length / PORTFOLIO_ITEMS_PER_PAGE
        );

        if (
            totalPages > 0 &&
            state.currentPortfolioPage > totalPages
        ) {
            state.currentPortfolioPage = totalPages;
        }

        const startIndex =
            (state.currentPortfolioPage - 1) *
            PORTFOLIO_ITEMS_PER_PAGE;

        const endIndex =
            startIndex + PORTFOLIO_ITEMS_PER_PAGE;

        getElements(".card:not(.hidden)", gallery).forEach((card) => {
            card.classList.add("hidden");
        });

        filteredCards
            .slice(startIndex, endIndex)
            .forEach((card) => {
                showCategories(getElement(".project-categories", card), card.dataset.category.split(" "), card.dataset.videoType);
                card.classList.remove("hidden");
            });

        renderPortfolioPagination(totalPages);
    }

    function renderPortfolioPagination(totalPages) {
        const gallery = getElement(SELECTORS.gallery);

        if (!gallery) {
            return;
        }

        let pagination = getElement(".portfolio-pagination");

        if (!pagination) {
            pagination = document.createElement("nav");
            pagination.className = "portfolio-pagination";
            pagination.setAttribute(
                "aria-label",
                "포트폴리오 페이지"
            );

            gallery.insertAdjacentElement(
                "afterend",
                pagination
            );

            pagination.addEventListener("click", (event) => {
                const button = event.target.closest("[data-page]");

                if (!button || button.disabled) {
                    return;
                }

                const page = Number(button.dataset.page);

                if (
                    !Number.isInteger(page) ||
                    page < 1 ||
                    page === state.currentPortfolioPage
                ) {
                    return;
                }

                state.currentPortfolioPage = page;

                filterPortfolioItems(
                    state.currentPortfolioCategory
                );

                savePortfolioList();
                getElement(".card:not(.hidden) button", gallery)?.focus({ preventScroll: true });
                const tabs = getElement('[role="tablist"]');
                scrollToElement(gallery, (tabs?.offsetHeight ?? 0) + getElement(".header").offsetHeight + 40);
            });
        }

        pagination.replaceChildren();

        if (totalPages <= 1) {
            pagination.hidden = true;
            return;
        }

        pagination.hidden = false;

        pagination.append(
            createPaginationButton(
                "이전",
                state.currentPortfolioPage - 1,
                state.currentPortfolioPage === 1
            )
        );

        for (let page = 1; page <= totalPages; page += 1) {
            const button = createPaginationButton(
                String(page),
                page,
                false
            );

            if (page === state.currentPortfolioPage) {
                button.classList.add("active");
                button.setAttribute("aria-current", "page");
            }

            pagination.append(button);
        }

        pagination.append(
            createPaginationButton(
                "다음",
                state.currentPortfolioPage + 1,
                state.currentPortfolioPage === totalPages
            )
        );
    }

    function createPaginationButton(label, page, disabled) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "pagination-button";
        button.textContent = label;
        if (/^\d+$/.test(label)) {
            button.setAttribute("aria-label", label + "페이지");
        }
        button.dataset.page = String(page);
        button.disabled = disabled;

        return button;
    }


    // Project details and browser navigation.

    function syncPortfolioLocation() {
        const modal = getElement(SELECTORS.imageModal);
        const tabs = getElements(SELECTORS.tabs);
        const saved = history.state?.portfolio;
        const item = window.portfolioData?.find((entry) => projectHash(entry) === location.hash);
        const savedTab = tabs.find((tab) => tab.dataset.category === saved?.category);

        if (!item) {
            if (savedTab && (saved.category !== state.currentPortfolioCategory ||
                saved.page !== state.currentPortfolioPage)) {
                selectPortfolioTab(savedTab, tabs, saved.page);
            }
            if (modal.classList.contains("active")) closeImageModal();
            return;
        }

        // Shared URLs have no listing state. Locate the card on its default tab and page.
        const categories = item.categories ?? [item.category];
        const category = savedTab && (saved.category === "all" || categories.includes(saved.category))
            ? saved.category
            : categories[0];
        const tab = tabs.find((button) => button.dataset.category === category);
        const cards = portfolioCards(category);
        const index = cards.findIndex((card) =>
            card.querySelector("[data-project-id]")?.dataset.projectId === String(item.id)
        );
        if (!tab || index < 0) return;

        const page = Math.floor(index / PORTFOLIO_ITEMS_PER_PAGE) + 1;
        selectPortfolioTab(tab, tabs, page);
        const opener = cards[index].querySelector("button");
        if (history.state?.portfolioProject !== String(item.id)) {
            // Back and Close should both return a direct visitor to the matching card.
            opener.scrollIntoView({ block: "center", behavior: "instant" });
            pushPortfolioProject(item, "#portfolio");
        }
        openImageModal(item, opener);
    }

    function initImageModal() {
        const modal = getElement(SELECTORS.imageModal);
        const closeButton = getElement(SELECTORS.imageModalClose);

        if (!modal) {
            return;
        }

        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-hidden", "true");

        closeButton?.setAttribute("aria-label", "프로젝트 상세 닫기");

        function requestClose() {
            if (!modal.classList.contains("active")) return;
            if (history.state?.portfolioProject) {
                history.back();
            } else {
                savePortfolioList("#portfolio");
                closeImageModal();
            }
        }

        closeButton?.addEventListener("click", requestClose);

        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                requestClose();
            }
        });

        modal.addEventListener("keydown", trapModalFocus);

        document.addEventListener("keydown", (event) => {
            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {
                requestClose();
            }
        });
        window.addEventListener("hashchange", syncPortfolioLocation);
        syncPortfolioLocation();
    }

    const modalBackground = new Set();

    function setModalBackground(open) {
        if (open) {
            for (const element of document.body.children) {
                if (element.matches(".imgPopUpWindow, script, style") || element.inert) continue;
                element.inert = true;
                modalBackground.add(element);
            }
        } else {
            modalBackground.forEach((element) => element.inert = false);
            modalBackground.clear();
        }
        document.body.classList.toggle("modal-open", open);
        document.dispatchEvent(new CustomEvent("portfolio:modal", { detail: { open } }));
    }

    function openImageModal(item, opener) {
        const modal = getElement(SELECTORS.imageModal);
        const popupImage = getElement(SELECTORS.popupImage);
        const closeButton = getElement(SELECTORS.imageModalClose);

        if (!modal || !popupImage || !item) {
            return;
        }

        state.lastFocusedElement = opener ?? document.activeElement;

        showCategories(getElement("#modalCategory"), item.categories ?? [item.category], item.videoType);
        document.getElementById("modalTitle").textContent = item.title;
        const details = document.getElementById("projectDetails");
        const projectVideo = document.getElementById("projectVideo");
        projectVideo.replaceChildren();
        projectVideo.hidden = !item.video && !item.watchUrl;
        projectVideo.classList.toggle("projectVideo--portrait", item.videoOrientation === "portrait");
        if (item.video) {
            const video = document.createElement("video");
            video.src = item.video;
            video.poster = item.thumbnail;
            video.controls = true;
            video.preload = "none";
            video.playsInline = true;
            video.tabIndex = 0;
            video.setAttribute("aria-label", item.title);
            projectVideo.append(video);
        }
        details.replaceChildren();
        function section(title, value, className = "") {
            if (!value?.length) return;
            const block = document.createElement("section");
            block.className = className;
            const heading = document.createElement("h3");
            heading.textContent = title;
            block.append(heading);
            if (Array.isArray(value)) {
                const list = document.createElement("ul");
                value.forEach((text) => { const li = document.createElement("li"); li.textContent = text; list.append(li); });
                block.append(list);
            } else {
                const text = document.createElement("p"); text.textContent = value; block.append(text);
            }
            details.append(block);
        }
        section("서비스 / 작업 개요", item.overview || item.description, "overview");
        section("담당 범위", item.role, "responsibilities");
        section("사용 기술", item.skills, "skills");
        section("주요 구현 / 작업 내용", item.features);
        if (!["detail", "etc"].includes(item.category)) {
            section("구현 과정 / 문제 해결", item.process);
        }
        if (item.watchUrl) {
            const link = document.createElement("a");
            link.href = item.watchUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            const label = (item.watchPlatform || "YouTube") + "에서 전체 영상 보기 ↗ (새 창)";
            if (item.video) {
                link.textContent = label;
                details.append(link);
            } else {
                const poster = document.createElement("img");
                poster.src = item.thumbnail;
                poster.alt = item.alt || item.title;
                link.className = "watchPoster";
                link.append(poster, span("watchLabel", label));
                projectVideo.append(link);
            }
        }
        if (item.url) {
            const link = document.createElement("a");
            link.href = item.url; link.target = "_blank"; link.rel = "noopener noreferrer";
            link.textContent = "서비스 보기 ↗ (새 창)";
            details.append(link);
            section("링크 안내", "현재 운영 화면은 작업 당시 결과와 다를 수 있습니다.");
        }
        popupImage.hidden = !!item.video || (!item.image && (!item.thumbnail || !!item.watchUrl));
        const jump = getElement(".jumpImages");
        jump.hidden = popupImage.hidden || !item.features?.length;
        const imageLink = popupImage.parentElement;
        imageLink.hidden = popupImage.hidden;
        if (!popupImage.hidden) {
            popupImage.src = item.image || item.thumbnail;
            popupImage.alt = item.alt || `${item.title} 화면`;
            imageLink.href = popupImage.src;
            imageLink.setAttribute("aria-label", popupImage.alt + " 원본 보기 (새 창)");
            const heading = document.createElement("h3");
            heading.className = "projectImagesTitle";
            heading.tabIndex = -1;
            heading.textContent = "화면 이미지";
            details.append(heading);
        } else {
            imageLink.removeAttribute("href");
            popupImage.removeAttribute("src");
        }
        const screenshots = document.getElementById("projectScreenshots");
        screenshots.replaceChildren();
        (item.screenshots || []).forEach((screen) => {
            const figure = document.createElement("figure");
            const image = document.createElement("img");
            image.src = screen.src;
            image.alt = screen.alt;
            image.loading = "lazy";
            const link = imageLink.cloneNode(false);
            link.href = screen.src;
            link.setAttribute("aria-label", screen.alt + " 원본 보기 (새 창)");
            link.append(image);
            figure.append(link);
            screenshots.append(figure);
        });
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        getElement(".imgWrap", modal).scrollTop = 0;
        setModalBackground(true);
        closeButton?.focus({ preventScroll: true });
    }

    function closeImageModal() {
        const modal = getElement(SELECTORS.imageModal);
        const popupImage = getElement(SELECTORS.popupImage);

        if (!modal) {
            return;
        }

        modal.classList.remove("active");
        const projectVideo = document.getElementById("projectVideo");
        projectVideo.querySelector("video")?.pause();
        projectVideo.replaceChildren();
        projectVideo.hidden = true;
        setModalBackground(false);

        if (popupImage) {
            popupImage.hidden = true;
            popupImage.parentElement.removeAttribute("href");
            popupImage.removeAttribute("src");
            popupImage.alt = "";
        }
        getElement("#projectScreenshots").replaceChildren();

        if (
            state.lastFocusedElement instanceof HTMLElement &&
            document.contains(state.lastFocusedElement)
        ) {
            state.lastFocusedElement.focus({ preventScroll: true });
        }

        modal.setAttribute("aria-hidden", "true");
        state.lastFocusedElement = null;
    }

    function trapModalFocus(event) {
        if (event.key !== "Tab") {
            return;
        }

        const modal = getElement(SELECTORS.imageModal);
        const focusableElements = getFocusableElements(modal);

        if (focusableElements.length === 0) {
            event.preventDefault();
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement =
            focusableElements[focusableElements.length - 1];

        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {
            event.preventDefault();
            lastElement.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {
            event.preventDefault();
            firstElement.focus();
        }
    }

    initSound();
    initShare();
    initPortfolio();
    initImageModal();
    initScrollEvents();
})();
