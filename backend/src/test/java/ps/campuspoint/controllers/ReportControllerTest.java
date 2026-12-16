package ps.campuspoint.controllers;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.transaction.annotation.Transactional;
import ps.campuspoint.entities.Report;
import ps.campuspoint.enums.ReportType;
import ps.campuspoint.repositories.ReportRepository;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

@SpringBootTest
@ActiveProfiles("test")
@AutoConfigureMockMvc
class ReportControllerTest {
    @Autowired
    private MockMvc mvc;

    @Autowired
    private ReportRepository reportRepository;

    @Test
    @Transactional
    void includesAReportSavedInTheDatabase() throws Exception {
        Report report = reportRepository.saveAndFlush(
                new Report("Found notebook", "Green cover", "Main Library", "Stationery", ReportType.FOUND)
        );

        mvc.perform(get("/api/reports"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[2].id").value(report.getId()))
                .andExpect(jsonPath("$[2].title").value("Found notebook"))
                .andExpect(jsonPath("$[2].type").value("FOUND"))
                .andExpect(jsonPath("$[2].status").value("OPEN"));
    }

    @Test
    void keepsTheDay24ReportsResponseContract() throws Exception {
        mvc.perform(get("/api/reports").accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(content().json("""
                        [
                          {
                            "id": 1,
                            "title": "Lost headphones",
                            "description": "Black wireless headphones",
                            "building": "Science Building",
                            "category": "Electronics",
                            "type": "LOST",
                            "status": "OPEN"
                          },
                          {
                            "id": 2,
                            "title": "Found water bottle",
                            "description": "Blue bottle near the entrance",
                            "building": "Main Library",
                            "category": "Personal Items",
                            "type": "FOUND",
                            "status": "OPEN"
                          }
                        ]
                        """, JsonCompareMode.STRICT));
    }
}
