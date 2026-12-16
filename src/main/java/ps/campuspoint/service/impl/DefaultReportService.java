package ps.campuspoint.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import ps.campuspoint.dto.response.ReportResponse;
import ps.campuspoint.mapper.ReportMapper;
import ps.campuspoint.repository.ReportRepository;
import ps.campuspoint.service.ReportService;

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
