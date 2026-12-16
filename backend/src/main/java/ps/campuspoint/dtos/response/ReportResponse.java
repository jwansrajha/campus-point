package ps.campuspoint.dtos.response;

import ps.campuspoint.domain.ReportStatus;
import ps.campuspoint.domain.ReportType;

public record ReportResponse(
        long id,
        String title,
        String description,
        String building,
        String category,
        ReportType type,
        ReportStatus status
) {
}
