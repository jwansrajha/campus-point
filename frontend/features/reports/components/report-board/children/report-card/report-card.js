import { getReportImage } from '../../../../data/report-images.js';

export function createReportCard(template, report) {
    const card = template.content.cloneNode(true);
    const type = card.querySelector('.type');

    type.dataset.type = report.type;
    type.textContent = report.type === 'LOST' ? 'Lost' : 'Found';
    card.querySelector('.status').textContent = report.status === 'RESOLVED' ? 'Resolved' : 'Open';
    card.querySelector('h3').textContent = report.title;
    card.querySelector('.description').textContent = report.description;
    card.querySelector('.building').textContent = report.building;
    card.querySelector('.category').textContent = report.category;

    const imageData = getReportImage(report);
    if (imageData) {
        const photo = card.querySelector('.report-photo');
        const image = photo.querySelector('.report-image');
        image.alt = imageData.alt;
        image.addEventListener('error', () => { photo.hidden = true; }, { once: true });
        image.src = imageData.src;
        photo.hidden = false;
    }

    return card;
}
