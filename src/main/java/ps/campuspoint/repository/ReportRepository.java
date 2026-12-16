package ps.campuspoint.repository;

import java.util.List;

import org.springframework.stereotype.Repository;
import ps.campuspoint.model.Report;
import ps.campuspoint.model.ReportType;

@Repository
public class ReportRepository {
    public List<Report> findAll() {
        return List.of(
                new Report(1, "Lost headphones", "Black wireless headphones",
                        "Science Building", "Electronics", ReportType.LOST),
                new Report(2, "Found water bottle", "Blue bottle near the entrance",
                        "Main Library", "Personal Items", ReportType.FOUND)
        );
    }
}
