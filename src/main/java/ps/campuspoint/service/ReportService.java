package ps.campuspoint.service;

import org.springframework.stereotype.Service;
import ps.campuspoint.repository.ReportRepository;

@Service
public class ReportService {
    private final ReportRepository reportRepository;

    public ReportService(ReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }
}
