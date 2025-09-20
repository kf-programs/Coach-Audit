package com.coachingCompany.audit.utils;

import com.coachingCompany.audit.model.DayData;

public class EmailContentCreator {
    public static String buildAuditSubmissionEmail(String email, boolean agreedToTerms, DayData[] auditData) {
        return """
            <html>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                    <h2 style="color: #2c3e50;">Mini Audit Submission Received</h2>
                    <p>New submission from: <strong>%s</strong></p>
                    <p>Newsletter subscription: <strong>%s</strong></p>
                    <hr style="border: 1px solid #eee;">
                    <h3>Audit Data Summary:</h3>
                    %s
                    <hr style="border: 1px solid #eee;">
                    <p style="font-size: 0.9em; color: #667;">
                        This is an automated message from Coaching Company.
                    </p>
                </body>
            </html>
            """.formatted(
                email, 
                agreedToTerms ? "Yes" : "No",
                formatAuditDataForEmail(auditData)
            );
    }

    private static String formatAuditDataForEmail(DayData[] auditData) {
        StringBuilder sb = new StringBuilder();
        String tableStyle = "border-collapse: collapse; width: 100%; margin-bottom: 20px;";
        String baseCellStyle = "border: 1px solid #ddd; padding: 8px; text-align: left;";
        String headerStyle = baseCellStyle + " background-color: #f2f2f2;";

        for (int i = 1; i <= 2; i++) {
            DayData dayData = auditData[i - 1];
            sb.append(String.format("<p><strong>Day %d:</strong></p>", i));
            sb.append(String.format("<table style='%s'>", tableStyle));
            
            // Header row
            sb.append("<tr>")
              .append(String.format("<th style='%s'>Time Period</th>", headerStyle))
              .append(String.format("<th style='%s'>Attention</th>", headerStyle))
              .append(String.format("<th style='%s'>Energy</th>", headerStyle))
              .append(String.format("<th style='%s'>Capacity</th>", headerStyle))
              .append("</tr>");

            // Data rows
            dayData.periods().forEach((period, data) -> {
                sb.append("<tr>")
                  .append(String.format("<td style='%s'><strong>%s</strong></td>", baseCellStyle, period))
                  .append(String.format("<td style='%s%s'>%s</td>", 
                        baseCellStyle, getBackgroundColorStyle(data.attention()), data.attention()))
                  .append(String.format("<td style='%s%s'>%s</td>", 
                        baseCellStyle, getBackgroundColorStyle(data.energy()), data.energy()))
                  .append(String.format("<td style='%s%s'>%s</td>", 
                        baseCellStyle, getBackgroundColorStyle(data.capacity()), data.capacity()))
                  .append("</tr>");
            });

            sb.append("</table>");
        }
        return sb.toString();
    }

    private static String getBackgroundColorStyle(String value) {
        return switch (value) {
            case "Focused", "High" -> "; background-color: #ffebee";
            case "Neutral", "Medium" -> "; background-color: #f3e5f5";
            case "Scattered", "Low" -> "; background-color: #e3f2fd";
            default -> "";
        };
    }
}
