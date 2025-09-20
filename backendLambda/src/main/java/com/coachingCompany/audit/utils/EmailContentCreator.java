package com.coachingCompany.audit.utils;

import com.coachingCompany.audit.model.DayData;

public class EmailContentCreator {
    public static String buildAuditSubmissionEmail(String email, boolean agreedToTerms, DayData[] auditData) {
        StringBuilder sb = new StringBuilder();
        String tableStyle = "border-collapse: collapse; width: 100%; margin-bottom: 20px;";
        String baseCellStyle = "border: 1px solid #ddd; padding: 8px; text-align: left;";
        String headerStyle = baseCellStyle + " background-color: #f2f2f2;";

        sb.append("""
            <html>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                    <h2 style="color: #2c3e50;">Mini Audit Submission Received</h2>
                    <p>New submission from: <strong>%s</strong></p>
                    <p>Newsletter subscription: <strong>%s</strong></p>
                    <hr style="border: 1px solid #eee;">
                    <h3>Audit Data Summary:</h3>
            """.formatted(email, agreedToTerms ? "Yes" : "No"));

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
            
            // Add comments section if present
            if (dayData.comment() != null && !dayData.comment().trim().isEmpty()) {
                sb.append(String.format("""
                    <div style='margin: 10px 0; padding: 10px; background-color: #f8f9fa; border-radius: 4px;'>
                        <strong>Comments:</strong><br>
                        %s
                    </div>
                    """, dayData.comment().replace("\n", "<br>")));
            }
        }

        sb.append("""
                    <hr style="border: 1px solid #eee;">
                    <p style="font-size: 0.9em; color: #667;">
                        This is an automated message from Coaching Company.
                    </p>
                </body>
            </html>
        """);

        return sb.toString();
    }

    private static String getBackgroundColorStyle(String value) {
        return switch (value) {
            case "Focused", "High" -> "background-color: rgba(40, 167, 69, 0.1);";
            case "Neutral", "Medium" -> "background-color: rgba(255, 193, 7, 0.1);";
            case "Scattered", "Low" -> "background-color: rgba(220, 53, 69, 0.1);";
            default -> "";
        };
    }
}
