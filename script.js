document.addEventListener('DOMContentLoaded', () => {
    // 1. Select the necessary elements
    const filterTabs = document.querySelectorAll('.tab');
    const workItems = document.querySelectorAll('.work-item');

    // 2. Add event listener to each filter tab
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filterValue = tab.getAttribute('data-filter');

            // 3. Update active state of the buttons
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // 4. Loop through all work items and show/hide based on the filter
            workItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    // Show item
                    item.classList.remove('hidden');
                } else {
                    // Hide item
                    item.classList.add('hidden');
                }
            });
        });
    });
});