const demoPhotos = new Map([
    ['1:LOST', {
        src: '/images/black-wireless-headphones.jpg',
        alt: 'Illustrative photo of black wireless headphones',
    }],
    ['2:FOUND', {
        src: '/images/blue-water-bottle.jpg',
        alt: 'Illustrative photo of a blue reusable water bottle',
    }],
]);

export function getReportImage({ id, type }) {
    return demoPhotos.get(`${id}:${type}`);
}
