const demoPhotos = new Map([
    ['1:LOST', {
        src: '/features/reports/assets/images/black-wireless-headphones.jpg',
        alt: 'Illustrative photo of black wireless headphones',
    }],
    ['2:FOUND', {
        src: '/features/reports/assets/images/blue-water-bottle.jpg',
        alt: 'Illustrative photo of a blue reusable water bottle',
    }],
]);

export function getReportImage({ id, type }) {
    return demoPhotos.get(`${id}:${type}`);
}
