package ps.campuspoint.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import ps.campuspoint.dtos.response.ReportResponse;
import ps.campuspoint.mappers.ReportMapper;
import ps.campuspoint.repositories.ReportRepository;
import ps.campuspoint.services.ReportService;

@Service
public class DefaultReportService implements ReportService {
    private final ReportRepository reportRepository;

    public DefaultReportService(ReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    @Override
    public List<ReportResponse> getReports() {
        return reportRepository.findAll().stream()
                .map(ReportMapper::toResponse)
                .toList();
    }
}
