function wireSidebar(sidebarRoot) {
    const links = sidebarRoot.querySelectorAll(".sidebar ul li a");

    if (!links.length) {
        return;
    }

    const currentFile = window.location.pathname.split("/").pop().toLowerCase();
    sidebarRoot.querySelectorAll(".sidebar ul li").forEach(li => li.classList.remove("active"));

    links.forEach(link => {
        const href = (link.getAttribute("href") || "").toLowerCase();
        const hrefFile = href.split("/").pop();
        link.removeAttribute("target");

        if (hrefFile && hrefFile === currentFile) {
            link.parentElement.classList.add("active");
        }

        link.addEventListener("click", function () {
            sidebarRoot.querySelectorAll(".sidebar ul li").forEach(li => li.classList.remove("active"));
            this.parentElement.classList.add("active");
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const sidebarMount = document.getElementById("admin-sidebar");
    if (!sidebarMount) {
        return;
    }

    fetch("admin_sidebar.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load sidebar: " + response.status);
            }

            return response.text();
        })
        .then(html => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, "text/html");
            const sidebar = doc.querySelector(".sidebar");

            if (!sidebar) {
                return;
            }

            sidebarMount.innerHTML = sidebar.outerHTML;
            wireSidebar(sidebarMount);
        })
        .catch(error => {
            console.error(error);
            sidebarMount.innerHTML = "<div class=\"sidebar-error\">Navigation unavailable</div>";
        });
});
