export function createReportControls(root, onChange) {
    const search = root.querySelector('#search');
    const filterButtons = root.querySelectorAll('.filters button[data-type]');
    let selectedType = 'ALL';

    for (const button of filterButtons) {
        button.addEventListener('click', () => {
            selectedType = button.dataset.type;
            for (const filter of filterButtons) {
                filter.setAttribute('aria-pressed', String(filter === button));
            }
            onChange();
        });
    }

    search.addEventListener('input', onChange);

    return {
        getFilters() {
            return { selectedType, searchTerm: search.value };
        },
    };
}
