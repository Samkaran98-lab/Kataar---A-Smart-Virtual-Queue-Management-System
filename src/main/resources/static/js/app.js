/* ==========================================================================
   Kataar - shared interactions
   Phase 1 uses clearly marked dummy data. Nothing here talks to a server.
   ========================================================================== */

(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function ready(fn) {
        if (document.readyState !== "loading") {
            fn();
        } else {
            document.addEventListener("DOMContentLoaded", fn);
        }
    }

    function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    function formatTime(date) {
        return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    }

    function formatDateInput(value) {
        if (!value) {
            return "Choose a date";
        }
        var date = new Date(value + "T00:00:00");
        if (Number.isNaN(date.getTime())) {
            return value;
        }
        return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    }

    /* ----------------------------------------------------------------------
       Toasts
       ---------------------------------------------------------------------- */

    function showToast(message, type) {
        var stack = document.querySelector(".toast-stack");
        if (!stack) {
            stack = document.createElement("div");
            stack.className = "toast-stack";
            stack.setAttribute("aria-live", "polite");
            stack.setAttribute("aria-atomic", "true");
            document.body.appendChild(stack);
        }

        var tone = type || "success";
        var icon = tone === "error" ? "alert-circle" : (tone === "info" ? "info" : "check");
        var toast = document.createElement("div");
        toast.className = "toast toast-" + tone;

        var iconWrap = document.createElement("span");
        iconWrap.className = "toast-icon";
        iconWrap.setAttribute("aria-hidden", "true");
        iconWrap.innerHTML = '<i data-lucide="' + icon + '"></i>';

        var copy = document.createElement("p");
        copy.textContent = message;

        var close = document.createElement("button");
        close.type = "button";
        close.setAttribute("aria-label", "Dismiss notification");
        close.innerHTML = '<i data-lucide="x"></i>';

        toast.appendChild(iconWrap);
        toast.appendChild(copy);
        toast.appendChild(close);
        stack.appendChild(toast);
        refreshIcons();

        function dismiss() {
            if (!toast.isConnected) {
                return;
            }
            toast.classList.add("is-leaving");
            window.setTimeout(function () {
                toast.remove();
            }, 200);
        }

        close.addEventListener("click", dismiss);
        window.setTimeout(dismiss, 4600);
    }

    /* ----------------------------------------------------------------------
       Global page chrome
       ---------------------------------------------------------------------- */

    function initYear() {
        var year = new Date().getFullYear();
        document.querySelectorAll("[data-current-year]").forEach(function (el) {
            el.textContent = String(year);
        });
    }

    function initNav() {
        var nav = document.querySelector("[data-site-nav]");
        var toggle = document.querySelector("[data-nav-toggle]");
        var menu = document.querySelector("[data-nav-menu]");

        if (nav) {
            var onScroll = function () {
                nav.classList.toggle("is-scrolled", window.scrollY > 8);
            };
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
        }

        if (!toggle || !menu) {
            return;
        }

        function closeMenu() {
            document.body.classList.remove("nav-open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Open navigation menu");
        }

        toggle.addEventListener("click", function () {
            var isOpen = document.body.classList.toggle("nav-open");
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
                closeMenu();
                toggle.focus();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 960) {
                closeMenu();
            }
        });
    }

    function initSidebar() {
        var toggle = document.querySelector("[data-sidebar-toggle]");
        var close = document.querySelector("[data-sidebar-close]");
        var backdrop = document.querySelector("[data-sidebar-backdrop]");
        var sidebar = document.querySelector("[data-sidebar]");

        function openSidebar() {
            document.body.classList.add("sidebar-open");
            if (toggle) {
                toggle.setAttribute("aria-expanded", "true");
            }
        }

        function closeSidebar() {
            document.body.classList.remove("sidebar-open");
            if (toggle) {
                toggle.setAttribute("aria-expanded", "false");
            }
        }

        if (toggle) {
            toggle.addEventListener("click", openSidebar);
        }
        if (close) {
            close.addEventListener("click", closeSidebar);
        }
        if (backdrop) {
            backdrop.addEventListener("click", closeSidebar);
        }
        if (sidebar) {
            sidebar.querySelectorAll("a").forEach(function (link) {
                link.addEventListener("click", function () {
                    if (window.innerWidth <= 1080) {
                        closeSidebar();
                    }
                });
            });
        }

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && document.body.classList.contains("sidebar-open")) {
                closeSidebar();
                if (toggle) {
                    toggle.focus();
                }
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 1080) {
                closeSidebar();
            }
        });
    }

    function initDemoStates() {
        var params = new URLSearchParams(window.location.search);
        var state = params.get("state");
        if (state !== "loading" && state !== "empty" && state !== "error") {
            return;
        }

        document.body.dataset.demoState = state;
        document.querySelectorAll("[data-demo-region]").forEach(function (region) {
            region.setAttribute("aria-busy", state === "loading" ? "true" : "false");
        });
    }

    function initRetry() {
        document.querySelectorAll('[data-action="retry"]').forEach(function (button) {
            button.addEventListener("click", function () {
                var url = new URL(window.location.href);
                url.searchParams.delete("state");
                window.location.assign(url.toString());
            });
        });
    }

    /* ----------------------------------------------------------------------
       Small UI details
       ---------------------------------------------------------------------- */

    function initProgressBars() {
        document.querySelectorAll("[data-progress]").forEach(function (bar) {
            var value = Number(bar.dataset.progress);
            if (!Number.isFinite(value)) {
                return;
            }
            value = Math.max(0, Math.min(100, value));
            window.setTimeout(function () {
                bar.style.width = value + "%";
            }, reduceMotion ? 0 : 180);
        });
    }

    function initCounters() {
        var counters = Array.prototype.slice.call(document.querySelectorAll("[data-counter]"));
        if (!counters.length) {
            return;
        }

        function finish(el) {
            el.textContent = Number(el.dataset.counter).toLocaleString("en-IN");
            el.dataset.counterDone = "true";
        }

        function animate(el) {
            if (el.dataset.counterDone === "true") {
                return;
            }
            var target = Number(el.dataset.counter);
            if (!Number.isFinite(target)) {
                return;
            }
            var duration = 1200;
            var start = null;
            function frame(now) {
                if (start === null) {
                    start = now;
                }
                var progress = Math.min((now - start) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(target * eased).toLocaleString("en-IN");
                if (progress < 1) {
                    window.requestAnimationFrame(frame);
                } else {
                    el.dataset.counterDone = "true";
                }
            }
            window.requestAnimationFrame(frame);
        }

        if (reduceMotion || !("IntersectionObserver" in window)) {
            counters.forEach(finish);
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animate(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(function (counter) {
            observer.observe(counter);
        });
    }

    function initPasswordToggles() {
        document.querySelectorAll("[data-toggle-password]").forEach(function (button) {
            var input = document.getElementById(button.dataset.togglePassword);
            if (!input) {
                return;
            }
            button.addEventListener("click", function () {
                var show = input.type === "password";
                input.type = show ? "text" : "password";
                button.setAttribute("aria-label", show ? "Hide password" : "Show password");
                button.innerHTML = '<i data-lucide="' + (show ? "eye-off" : "eye") + '"></i>';
                refreshIcons();
                input.focus();
            });
        });
    }

    function initPasswordStrength() {
        var input = document.querySelector("[data-password-input]");
        var meter = document.querySelector("[data-password-strength]");
        var label = document.querySelector("[data-password-label]");
        if (!input || !meter || !label) {
            return;
        }

        var labels = [
            "Use 8+ characters with a number and symbol.",
            "Weak. Add a few more characters.",
            "Getting there. Mix letters and numbers.",
            "Good. Add a symbol for extra strength.",
            "Strong password. Nice work."
        ];

        input.addEventListener("input", function () {
            var value = input.value;
            var score = 0;
            if (value.length >= 8) {
                score += 1;
            }
            if (/[a-z]/.test(value) && /[A-Z]/.test(value)) {
                score += 1;
            }
            if (/\d/.test(value)) {
                score += 1;
            }
            if (/[^A-Za-z0-9]/.test(value)) {
                score += 1;
            }
            meter.dataset.strength = String(score);
            label.textContent = labels[score];
        });
    }

    /* ----------------------------------------------------------------------
       Auth forms
       ---------------------------------------------------------------------- */

    function initDemoForms() {
        document.querySelectorAll("[data-demo-form]").forEach(function (form) {
            var error = form.parentElement.querySelector("[data-form-error]");
            var submit = form.querySelector('button[type="submit"]');
            var confirm = form.querySelector('[name="confirmPassword"]');
            var password = form.querySelector('[name="password"]');

            if (confirm && password) {
                var checkMatch = function () {
                    confirm.setCustomValidity(confirm.value === password.value ? "" : "Passwords do not match");
                };
                confirm.addEventListener("input", checkMatch);
                password.addEventListener("input", checkMatch);
            }

            form.addEventListener("submit", function (event) {
                event.preventDefault();
                if (form.dataset.submitting === "true") {
                    return;
                }

                form.classList.add("was-validated");
                if (error) {
                    error.hidden = true;
                }

                if (!form.checkValidity()) {
                    if (error) {
                        error.hidden = false;
                    }
                    var firstInvalid = form.querySelector(":invalid");
                    if (firstInvalid) {
                        firstInvalid.focus();
                    }
                    showToast("Please check the highlighted fields.", "error");
                    return;
                }

                form.dataset.submitting = "true";
                if (submit) {
                    submit.classList.add("is-loading");
                    submit.disabled = true;
                }

                window.setTimeout(function () {
                    window.location.assign("/dashboard");
                }, reduceMotion ? 150 : 850);
            });
        });
    }

    /* ----------------------------------------------------------------------
       Dialogs, copy buttons and generic demo actions
       ---------------------------------------------------------------------- */

    function initDialogs() {
        document.querySelectorAll("[data-dialog-open]").forEach(function (button) {
            button.addEventListener("click", function () {
                var dialog = document.getElementById(button.dataset.dialogOpen);
                if (dialog && typeof dialog.showModal === "function") {
                    dialog.showModal();
                }
            });
        });

        document.querySelectorAll("[data-dialog-close]").forEach(function (button) {
            button.addEventListener("click", function () {
                var dialog = button.closest("dialog");
                if (dialog) {
                    dialog.close();
                }
            });
        });

        document.querySelectorAll("dialog.app-dialog").forEach(function (dialog) {
            dialog.addEventListener("click", function (event) {
                if (event.target === dialog) {
                    dialog.close();
                }
            });
        });
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            var field = document.createElement("textarea");
            field.value = text;
            field.setAttribute("readonly", "readonly");
            field.className = "visually-hidden";
            document.body.appendChild(field);
            field.select();
            try {
                document.execCommand("copy");
                resolve();
            } catch (error) {
                reject(error);
            } finally {
                field.remove();
            }
        });
    }

    function initCopyButtons() {
        document.querySelectorAll("[data-copy-token]").forEach(function (button) {
            button.addEventListener("click", function () {
                var token = button.dataset.copyToken;
                copyText(token).then(function () {
                    showToast("Token " + token + " copied to your clipboard.", "success");
                }).catch(function () {
                    showToast("Could not copy the token. Please select it manually.", "error");
                });
            });
        });
    }

    function initGenericActions() {
        document.addEventListener("click", function (event) {
            var trigger = event.target.closest("[data-toast]");
            if (!trigger) {
                return;
            }
            if (trigger.tagName === "A") {
                event.preventDefault();
            }
            showToast(trigger.dataset.toast, trigger.dataset.toastType || "info");
        });
    }

    /* ----------------------------------------------------------------------
       Cancel token
       ---------------------------------------------------------------------- */

    function initCancelToken() {
        document.querySelectorAll("[data-cancel-token]").forEach(function (button) {
            button.addEventListener("click", function () {
                var region = document.querySelector("[data-active-ticket-region]");
                if (!region) {
                    return;
                }
                var normal = region.querySelector(".demo-normal");
                var empty = region.querySelector(".state-empty");
                if (normal) {
                    normal.hidden = true;
                }
                if (empty) {
                    empty.classList.add("is-visible");
                }

                var subtitle = document.querySelector("[data-welcome-subtitle]");
                if (subtitle) {
                    subtitle.textContent = "No active token right now. Book a token when you are ready.";
                }
                var pageTitle = document.querySelector(".page-title");
                if (pageTitle && window.location.pathname === "/my-token") {
                    pageTitle.textContent = "No active token";
                }
                document.querySelectorAll("[data-notification-dot]").forEach(function (dot) {
                    dot.hidden = true;
                });
                showToast("Token A-042 cancelled. Your place has been released.", "info");
            });
        });
    }

    /* ----------------------------------------------------------------------
       Notifications and service search
       ---------------------------------------------------------------------- */

    function initNotifications() {
        var markRead = document.querySelector("[data-mark-read]");
        if (!markRead) {
            return;
        }
        markRead.addEventListener("click", function () {
            var list = document.querySelector("[data-notification-list]");
            if (!list) {
                return;
            }
            list.querySelectorAll(".notification-dot").forEach(function (dot) {
                dot.remove();
            });
            var count = document.querySelector("[data-unread-count]");
            if (count) {
                count.textContent = "0";
            }
            document.querySelectorAll("[data-notification-dot]").forEach(function (dot) {
                dot.hidden = true;
            });
            showToast("All notifications marked as read.", "success");
        });
    }

    function initServiceSearch() {
        var search = document.querySelector("[data-service-search]");
        var list = document.querySelector("[data-service-list]");
        if (!search || !list) {
            return;
        }
        var cards = Array.prototype.slice.call(list.querySelectorAll(".service-card"));
        var empty = document.querySelector("[data-service-empty]");

        function filter() {
            var query = search.value.trim().toLowerCase();
            var visible = 0;
            cards.forEach(function (card) {
                var haystack = (card.dataset.serviceName || card.textContent).toLowerCase();
                var matches = !query || haystack.indexOf(query) !== -1;
                card.hidden = !matches;
                if (matches) {
                    visible += 1;
                }
            });
            if (empty) {
                empty.hidden = visible !== 0;
            }
        }

        search.addEventListener("input", filter);
        search.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                search.value = "";
                filter();
            }
        });
    }

    /* ----------------------------------------------------------------------
       Booking flow
       ---------------------------------------------------------------------- */

    function initBooking() {
        var form = document.querySelector("[data-booking-form]");
        if (!form) {
            return;
        }

        var services = Array.prototype.slice.call(form.querySelectorAll("[data-service-option]"));
        var priorities = Array.prototype.slice.call(form.querySelectorAll("[data-priority-option]"));
        var location = form.querySelector("[data-booking-location]");
        var date = form.querySelector("[data-booking-date]");
        var summaryService = document.querySelector("[data-summary-service]");
        var summaryLocation = document.querySelector("[data-summary-location]");
        var summaryDate = document.querySelector("[data-summary-date]");
        var summaryPriority = document.querySelector("[data-summary-priority]");
        var summaryWait = document.querySelector("[data-summary-wait]");
        var summaryFee = document.querySelector("[data-summary-fee]");
        var errorBlocks = document.querySelectorAll("[data-booking-error]");
        var submit = document.querySelector('button[form="booking-form"]') || form.querySelector('button[type="submit"]');
        var successDialog = document.getElementById("booking-success-dialog");
        var successService = document.querySelector("[data-booking-success-service]");
        var successWait = document.querySelector("[data-booking-success-wait]");

        var requested = new URLSearchParams(window.location.search).get("service");
        if (requested) {
            var match = services.find(function (input) {
                return input.value === requested;
            });
            if (match) {
                match.checked = true;
            }
        }

        function selectedService() {
            return services.find(function (input) {
                return input.checked;
            }) || services[0];
        }

        function selectedPriority() {
            return priorities.find(function (input) {
                return input.checked;
            }) || priorities[0];
        }

        function updateSummary() {
            var service = selectedService();
            var priority = selectedPriority();
            if (!service || !priority) {
                return;
            }

            var wait = Math.max(1, Number(service.dataset.serviceWait || 0) + Number(priority.dataset.priorityExtra || 0));
            var fee = Number(priority.dataset.priorityFee || 0);

            if (summaryService) {
                summaryService.textContent = service.dataset.serviceName || "Service";
            }
            if (summaryLocation) {
                summaryLocation.textContent = location ? location.value : "City Care Clinic";
            }
            if (summaryDate) {
                summaryDate.textContent = formatDateInput(date ? date.value : "");
            }
            if (summaryPriority) {
                summaryPriority.textContent = priority.dataset.priorityName || "Standard queue";
            }
            if (summaryWait) {
                summaryWait.textContent = "~" + wait + " min";
            }
            if (summaryFee) {
                summaryFee.textContent = "\u20B9" + fee;
            }
        }

        services.forEach(function (input) {
            input.addEventListener("change", updateSummary);
        });
        priorities.forEach(function (input) {
            input.addEventListener("change", updateSummary);
        });
        if (location) {
            location.addEventListener("change", updateSummary);
        }
        if (date) {
            date.addEventListener("change", updateSummary);
        }
        updateSummary();

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            if (form.dataset.submitting === "true") {
                return;
            }

            errorBlocks.forEach(function (block) {
                block.hidden = true;
            });
            form.classList.add("was-validated");

            if (!form.checkValidity() || !selectedService()) {
                errorBlocks.forEach(function (block) {
                    block.hidden = false;
                });
                var invalid = form.querySelector(":invalid");
                if (invalid) {
                    invalid.focus();
                }
                showToast("Please choose a service and date first.", "error");
                return;
            }

            form.dataset.submitting = "true";
            if (submit) {
                submit.classList.add("is-loading");
                submit.disabled = true;
            }

            window.setTimeout(function () {
                var service = selectedService();
                var priority = selectedPriority();
                var wait = Math.max(1, Number(service.dataset.serviceWait || 0) + Number(priority.dataset.priorityExtra || 0));
                if (successService) {
                    successService.textContent = (service.dataset.serviceName || "Service") + " \u00B7 " + (location ? location.value : "City Care Clinic");
                }
                if (successWait) {
                    successWait.textContent = "Estimated wait: ~" + wait + " min";
                }
                if (submit) {
                    submit.classList.remove("is-loading");
                    submit.disabled = false;
                }
                form.dataset.submitting = "false";
                if (successDialog && typeof successDialog.showModal === "function") {
                    successDialog.showModal();
                }
                showToast("Token A-043 booked. We will hold your place.", "success");
            }, reduceMotion ? 150 : 950);
        });
    }

    /* ----------------------------------------------------------------------
       Staff panel
       ---------------------------------------------------------------------- */

    function initStaff() {
        var queueList = document.querySelector("[data-queue-list]");
        if (!queueList) {
            return;
        }

        var active = document.querySelector("[data-serving-active]");
        var empty = document.querySelector("[data-serving-empty]");
        var emptyTitle = document.querySelector("[data-serving-empty-title]");
        var emptyText = document.querySelector("[data-serving-empty-text]");
        var emptyCall = empty ? empty.querySelector('[data-staff-action="call-next"]') : null;
        var activityList = document.querySelector("[data-activity-list]");
        var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-queue-filter]"));

        function items() {
            return Array.prototype.slice.call(queueList.querySelectorAll("[data-queue-item]"));
        }

        function visibleItems() {
            return items().filter(function (item) {
                return !item.hidden;
            });
        }

        function updateCounts() {
            var all = items();
            var shown = visibleItems().length;
            queueList.querySelectorAll(".queue-item").forEach(function (item) {
                item.classList.remove("is-next");
            });
            if (all.length) {
                all[0].classList.add("is-next");
            }
            document.querySelectorAll("[data-queue-count]").forEach(function (el) {
                el.textContent = String(all.length);
            });
            document.querySelectorAll("[data-queue-total]").forEach(function (el) {
                el.textContent = String(all.length);
            });
            document.querySelectorAll("[data-queue-shown]").forEach(function (el) {
                el.textContent = String(shown);
            });
            document.querySelectorAll("[data-stat-waiting]").forEach(function (el) {
                el.textContent = String(all.length);
            });

            var emptyNotice = document.querySelector("[data-queue-empty]");
            if (emptyNotice) {
                var span = emptyNotice.querySelector("span");
                if (all.length === 0) {
                    emptyNotice.hidden = false;
                    if (span) {
                        span.textContent = "No tokens are waiting right now. New arrivals will appear here automatically.";
                    }
                } else if (shown === 0) {
                    emptyNotice.hidden = false;
                    if (span) {
                        span.textContent = "The priority filter is clear. Switch back to All to see everyone waiting.";
                    }
                } else {
                    emptyNotice.hidden = true;
                }
            }

            if (emptyCall) {
                emptyCall.disabled = all.length === 0;
            }
        }

        function addActivity(icon, tone, title, text) {
            if (!activityList) {
                return;
            }
            var item = document.createElement("div");
            item.className = "activity-item";
            var iconClass = "activity-icon" + (tone ? " " + tone : "");
            item.innerHTML = '<span class="' + iconClass + '" aria-hidden="true"><i data-lucide="' + icon + '"></i></span>' +
                '<div class="activity-copy"><strong></strong><p></p><time></time></div>';
            item.querySelector("strong").textContent = title;
            item.querySelector("p").textContent = text;
            var time = item.querySelector("time");
            time.textContent = "Just now";
            time.setAttribute("datetime", new Date().toISOString());
            activityList.prepend(item);
            while (activityList.children.length > 6) {
                activityList.lastElementChild.remove();
            }
            refreshIcons();
        }

        function setServing(item) {
            if (!active || !empty) {
                return;
            }
            var token = item.dataset.token;
            var name = item.dataset.name;
            var service = item.dataset.service;
            var priority = item.dataset.priority === "true";

            document.querySelectorAll("[data-serving-token]").forEach(function (el) {
                el.textContent = token;
            });
            document.querySelectorAll("[data-serving-name]").forEach(function (el) {
                el.textContent = name;
            });
            document.querySelectorAll("[data-serving-service]").forEach(function (el) {
                el.textContent = service;
            });
            document.querySelectorAll("[data-serving-priority]").forEach(function (el) {
                el.textContent = priority ? "Priority" : "Standard";
                el.className = "badge " + (priority ? "badge-lime" : "badge-neutral");
            });
            document.querySelectorAll("[data-serving-time]").forEach(function (el) {
                el.textContent = formatTime(new Date());
            });
            document.querySelectorAll("[data-counter-token]").forEach(function (el) {
                el.textContent = token;
            });

            active.hidden = false;
            empty.hidden = true;
            item.remove();
            addActivity("play", "lime", token + " called to Counter 3", name + " \u00B7 " + service);
            updateCounts();
            showToast("Now serving " + token + " - " + name + ".", "success");
        }

        function showCounterEmpty() {
            if (!active || !empty) {
                return;
            }
            var remaining = items().length;
            active.hidden = true;
            empty.hidden = false;
            if (emptyTitle) {
                emptyTitle.textContent = remaining > 0 ? "Counter is free" : "Queue is clear";
            }
            if (emptyText) {
                emptyText.textContent = remaining > 0
                    ? "Call the next person from the live queue when you are ready."
                    : "No one else is waiting. New tokens will appear here automatically.";
            }
            document.querySelectorAll("[data-counter-token]").forEach(function (el) {
                el.textContent = "\u2014";
            });
            updateCounts();
        }

        function callNext() {
            var all = items();
            if (!all.length) {
                showToast("No one is waiting right now.", "error");
                updateCounts();
                return;
            }
            if (active && !active.hidden) {
                showToast("Finish or skip the current token before calling the next person.", "info");
                return;
            }
            setServing(all[0]);
        }

        function currentToken() {
            var tokenEl = document.querySelector("[data-serving-token]");
            return tokenEl ? tokenEl.textContent : "";
        }

        function finishCurrent(action) {
            if (!active || active.hidden) {
                showToast("No one is at the counter right now.", "info");
                return;
            }

            var token = currentToken();
            var nameEl = document.querySelector("[data-serving-name]");
            var name = nameEl ? nameEl.textContent : "Customer";

            if (action === "complete") {
                addActivity("check", "violet", token + " completed", name + " \u00B7 Service finished");
                document.querySelectorAll("[data-stat-served]").forEach(function (el) {
                    el.textContent = String(Number(el.textContent || 0) + 1);
                });
                showToast(token + " completed. " + (items().length ? "Calling the next token." : "The queue is now clear."), "success");
            } else {
                addActivity("skip-forward", "coral", token + " skipped", name + " \u00B7 No-show after two calls");
                showToast(token + " skipped. Their place has been released.", "info");
            }

            active.hidden = true;
            empty.hidden = false;
            if (items().length) {
                window.setTimeout(callNext, 200);
            } else {
                showCounterEmpty();
            }
        }

        document.querySelectorAll("[data-staff-action]").forEach(function (button) {
            button.addEventListener("click", function () {
                var action = button.dataset.staffAction;
                if (action === "call-next") {
                    callNext();
                } else if (action === "complete" || action === "skip") {
                    finishCurrent(action);
                }
            });
        });

        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                filterButtons.forEach(function (other) {
                    other.classList.remove("is-active");
                });
                button.classList.add("is-active");
                var filter = button.dataset.queueFilter;
                items().forEach(function (item) {
                    item.hidden = filter === "priority" && item.dataset.priority !== "true";
                });
                updateCounts();
            });
        });

        updateCounts();
    }

    /* ----------------------------------------------------------------------
       Admin dashboard
       ---------------------------------------------------------------------- */

    function initAdmin() {
        var search = document.querySelector("[data-queue-search]");
        var status = document.querySelector("[data-queue-status]");
        var table = document.querySelector("[data-queue-table]");
        if (table && (search || status)) {
            var rows = Array.prototype.slice.call(table.querySelectorAll("[data-queue-row]"));
            var empty = document.querySelector("[data-queue-empty]");
            var resultCount = document.querySelector("[data-queue-result-count]");

            var filterRows = function () {
                var query = search ? search.value.trim().toLowerCase() : "";
                var wanted = status ? status.value : "all";
                var visible = 0;
                rows.forEach(function (row) {
                    var matchesText = !query || row.textContent.toLowerCase().indexOf(query) !== -1;
                    var matchesStatus = wanted === "all" || row.dataset.status === wanted;
                    var matches = matchesText && matchesStatus;
                    row.hidden = !matches;
                    if (matches) {
                        visible += 1;
                    }
                });
                if (empty) {
                    empty.hidden = visible !== 0;
                }
                if (resultCount) {
                    resultCount.textContent = visible + (visible === 1 ? " queue" : " queues");
                }
            };

            if (search) {
                search.addEventListener("input", filterRows);
            }
            if (status) {
                status.addEventListener("change", filterRows);
            }
            filterRows();
        }

        var chartButtons = Array.prototype.slice.call(document.querySelectorAll("[data-chart-range]"));
        var chartValue = document.querySelector(".chart-summary strong");
        chartButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                chartButtons.forEach(function (other) {
                    other.classList.remove("is-active");
                });
                button.classList.add("is-active");
                if (chartValue) {
                    chartValue.textContent = button.dataset.chartRange === "month" ? "5,120" : "1,284";
                }
                showToast("Showing sample " + button.dataset.chartRange + " data.", "info");
            });
        });
    }

    /* ----------------------------------------------------------------------
       Display board clock
       ---------------------------------------------------------------------- */

    function initDisplayClock() {
        var clock = document.querySelector("[data-display-clock]");
        var dateEl = document.querySelector("[data-display-date]");
        if (!clock) {
            return;
        }

        function tick() {
            var now = new Date();
            clock.textContent = formatTime(now);
            if (dateEl) {
                dateEl.textContent = now.toLocaleDateString("en-GB", {
                    weekday: "long",
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                });
            }
        }

        tick();
        window.setInterval(tick, 30000);
    }

    /* ----------------------------------------------------------------------
       Boot
       ---------------------------------------------------------------------- */

    ready(function () {
        refreshIcons();
        initYear();
        initNav();
        initSidebar();
        initDemoStates();
        initRetry();
        initProgressBars();
        initCounters();
        initPasswordToggles();
        initPasswordStrength();
        initDemoForms();
        initDialogs();
        initCopyButtons();
        initGenericActions();
        initCancelToken();
        initNotifications();
        initServiceSearch();
        initBooking();
        initStaff();
        initAdmin();
        initDisplayClock();
    });
})();
