package ps.campuspoint.controller;

import org.springframework.web.bind.annotation.RestController;
import ps.campuspoint.service.ReportService;

@RestController
public class ReportController {
    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }
}
