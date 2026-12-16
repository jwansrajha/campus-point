package ps.campuspoint.repositories.impl;

import java.util.List;

import org.springframework.stereotype.Repository;
import ps.campuspoint.domain.Report;
import ps.campuspoint.domain.ReportType;
import ps.campuspoint.repositories.ReportRepository;

@Repository
public class InMemoryReportRepository implements ReportRepository {
    @Override
    public List<Report> findAll() {
        return List.of(
                new Report(1, "Lost headphones", "Black wireless headphones",
                        "Science Building", "Electronics", ReportType.LOST),
                new Report(2, "Found water bottle", "Blue bottle near the entrance",
                        "Main Library", "Personal Items", ReportType.FOUND)
        );
    }
}
