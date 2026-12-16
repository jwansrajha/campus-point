package ps.campuspoint.mapper;

import ps.campuspoint.domain.Report;
import ps.campuspoint.dto.response.ReportResponse;

public final class ReportMapper {
    private ReportMapper() {
    }

    public static ReportResponse toResponse(Report report) {
        return new ReportResponse(
                report.getId(),
                report.getTitle(),
                report.getDescription(),
                report.getBuilding(),
                report.getCategory(),
                report.getType(),
                report.getStatus()
        );
    }
}
