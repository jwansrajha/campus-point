import { mountReportBoard } from './components/report-board/report-board.js';

const reportBoard = document.querySelector('[data-report-board]');
if (reportBoard) mountReportBoard(reportBoard);
