package ps.campuspoint.domain;

public class Report {
    private final long id;
    private final String title;
    private final String description;
    private final String building;
    private final String category;
    private final ReportType type;
    private ReportStatus status = ReportStatus.OPEN;

    public Report(long id, String title, String description, String building,
                  String category, ReportType type) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.building = building;
        this.category = category;
        this.type = type;
    }

    public long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getBuilding() {
        return building;
    }

    public String getCategory() {
        return category;
    }

    public ReportType getType() {
        return type;
    }

    public ReportStatus getStatus() {
        return status;
    }

    public void resolve() {
        status = ReportStatus.RESOLVED;
    }
}
