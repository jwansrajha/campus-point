package ps.campuspoint.service;

import java.util.List;

import ps.campuspoint.dto.response.ReportResponse;

public interface ReportService {
    List<ReportResponse> getReports();
}
