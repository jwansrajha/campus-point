package ps.campuspoint.repositories;

import java.util.List;

import ps.campuspoint.domain.Report;

public interface ReportRepository {
    List<Report> findAll();
}
