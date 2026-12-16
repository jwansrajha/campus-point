package ps.campuspoint.service;

import java.util.List;

import org.springframework.stereotype.Service;
import ps.campuspoint.model.Report;
import ps.campuspoint.repository.ReportRepository;

@Service
public class ReportService {
    private final ReportRepository reportRepository;

    public ReportService(ReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    public List<Report> getReports() {
        return reportRepository.findAll();
    }
}
