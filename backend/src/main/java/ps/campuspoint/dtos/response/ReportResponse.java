package ps.campuspoint.dtos.response;

import ps.campuspoint.enums.ReportStatus;
import ps.campuspoint.enums.ReportType;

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
