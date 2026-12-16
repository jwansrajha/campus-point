package ps.campuspoint.mappers;

import ps.campuspoint.entities.Report;
import ps.campuspoint.dtos.response.ReportResponse;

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
