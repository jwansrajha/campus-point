import assert from 'node:assert/strict';
import test from 'node:test';
import { filterReports } from '../features/reports/utils/report-filters.js';
import { getReportImage } from '../features/reports/data/report-images.js';

const samples = [
    { id: 1, type: 'LOST', title: 'Lost headphones', building: 'Science Building' },
    { id: 2, type: 'FOUND', title: 'Found water bottle', building: 'Main Library' },
];

test('search trims spaces and matches a building case-insensitively', () => {
    assert.deepEqual(filterReports(samples, 'ALL', '  MAIN library  '), [samples[1]]);
});

test('search and report type must both match', () => {
    assert.deepEqual(filterReports(samples, 'FOUND', 'water'), [samples[1]]);
    assert.deepEqual(filterReports(samples, 'LOST', 'water'), []);
});

test('only the two demo reports receive illustrative photos', () => {
    assert.match(getReportImage(samples[0]).src, /black-wireless-headphones/);
    assert.match(getReportImage(samples[1]).src, /blue-water-bottle/);
    assert.equal(getReportImage({ id: 1, type: 'FOUND' }), undefined);
});
