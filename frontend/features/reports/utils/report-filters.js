export function filterReports(reports, selectedType, searchTerm) {
    const query = searchTerm.trim().toLowerCase();
    return reports.filter(report => {
        const matchesType = selectedType === 'ALL' || report.type === selectedType;
        const searchableText = [report.title, report.description, report.building, report.category]
            .join(' ')
            .toLowerCase();
        return matchesType && searchableText.includes(query);
    });
}
