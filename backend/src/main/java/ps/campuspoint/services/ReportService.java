package ps.campuspoint.services;

import java.util.List;

import ps.campuspoint.dtos.response.ReportResponse;

public interface ReportService {
    List<ReportResponse> getReports();
}
