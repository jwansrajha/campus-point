package ps.campuspoint.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ps.campuspoint.entities.Report;

public interface ReportRepository extends JpaRepository<Report, Long> {
}
