document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll(".sidebar ul li a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            // remove active from all li
            document.querySelectorAll(".sidebar ul li").forEach(li => {
                li.classList.remove("active");
            });

            // add active to clicked li
            this.parentElement.classList.add("active");

            // get page name
            const page = this.getAttribute("data-page");

            // call function to show page
            showPage(page);
        });
    });

    function showPage(page) {

        // hide all sections
        document.querySelectorAll(".page").forEach(section => {
            section.style.display = "none";
        });

        // show selected section
        const activePage = document.getElementById(page);

        if (activePage) {
            activePage.style.display = "block";
        }
    }

});
