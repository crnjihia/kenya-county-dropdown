document.addEventListener('DOMContentLoaded', () => {
    const dropdown = document.getElementById('countyDropdown');
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownLabel = document.getElementById('dropdownLabel');
    const dropdownMenu = document.getElementById('dropdownMenu');

    const counties = [
        "Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu", "Taita/Taveta",
        "Garissa", "Wajir", "Mandera", "Marsabit", "Isiolo", "Meru",
        "Tharaka-Nithi", "Embu", "Kitui", "Machakos", "Makueni", "Nyandarua",
        "Nyeri", "Kirinyaga", "Murang'a", "Kiambu", "Turkana", "West Pokot",
        "Samburu", "Trans Nzoia", "Uasin Gishu", "Elgeyo/Marakwet", "Nandi",
        "Baringo", "Laikipia", "Nakuru", "Narok", "Kajiado", "Kericho",
        "Bomet", "Kakamega", "Vihiga", "Bungoma", "Busia", "Siaya",
        "Kisumu", "Homa Bay", "Migori", "Kisii", "Nyamira", "Nairobi City"
    ].sort();

    let selectedIndex = -1;
    let items = [];

    // Populate dropdown
    counties.forEach((county, index) => {
        const li = document.createElement('li');
        li.classList.add('dropdown-item');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', 'false');
        li.setAttribute('tabindex', '-1');
        li.dataset.value = county;
        li.dataset.index = index;

        li.innerHTML = `
            <span>${county}</span>
            <i class="fa-solid fa-check check-icon"></i>
        `;

        li.addEventListener('click', (e) => {
            e.stopPropagation();
            selectItem(index, county);
        });

        // Keyboard navigation support for item focus
        li.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                selectItem(index, county);
            }
        });

        dropdownMenu.appendChild(li);
    });

    items = dropdownMenu.querySelectorAll('.dropdown-item');

    function toggleDropdown() {
        const isOpen = dropdown.classList.contains('open');
        if (isOpen) {
            closeDropdown();
        } else {
            openDropdown();
        }
    }

    function openDropdown() {
        dropdown.classList.add('open');
        dropdownToggle.setAttribute('aria-expanded', 'true');

        // Scroll selected item into view if any, and set focus
        setTimeout(() => {
            if (selectedIndex >= 0) {
                items[selectedIndex].focus();
            } else {
                items[0].focus();
            }
        }, 50); // slight delay to allow menu to render
    }

    function closeDropdown() {
        dropdown.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
        dropdownToggle.focus();
    }

    function selectItem(index, value) {
        if (selectedIndex >= 0) {
            items[selectedIndex].classList.remove('selected');
            items[selectedIndex].setAttribute('aria-selected', 'false');
        }

        selectedIndex = index;
        items[selectedIndex].classList.add('selected');
        items[selectedIndex].setAttribute('aria-selected', 'true');

        dropdownLabel.textContent = value;
        dropdownLabel.classList.remove('placeholder');
        dropdownToggle.classList.add('selected');

        closeDropdown();
    }

    dropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleDropdown();
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && dropdown.classList.contains('open')) {
            closeDropdown();
        }
    });

    dropdown.addEventListener('keydown', (e) => {
        const isOpen = dropdown.classList.contains('open');

        if (e.key === 'Escape' && isOpen) {
            closeDropdown();
            return;
        }

        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();

            if (!isOpen) {
                openDropdown();
                return;
            }

            const activeElement = document.activeElement;
            const currentIndex = Array.from(items).indexOf(activeElement);
            let nextIndex = 0;

            if (e.key === 'ArrowDown') {
                nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
            } else {
                nextIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
            }

            items[nextIndex].focus();
        }
    });
});
