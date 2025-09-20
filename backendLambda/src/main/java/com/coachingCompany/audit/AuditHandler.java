package com.coachingCompany.audit;

import com.amazonaws.services.lambda.runtime.Context;
import com.amazonaws.services.lambda.runtime.RequestHandler;
import com.amazonaws.services.lambda.runtime.events.APIGatewayProxyRequestEvent;
import com.amazonaws.services.lambda.runtime.events.APIGatewayProxyResponseEvent;
import com.coachingCompany.audit.model.AuditSubmissionRequest;
import com.coachingCompany.audit.service.EmailService;
import com.coachingCompany.audit.utils.EmailContentCreator;
import com.coachingCompany.audit.utils.KitApiUtil;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.HashMap;
import java.util.Map;

public class AuditHandler implements RequestHandler<APIGatewayProxyRequestEvent, APIGatewayProxyResponseEvent> {
    private final ObjectMapper objectMapper;
    private final EmailService emailService;

    public AuditHandler() {
        this.objectMapper = new ObjectMapper();
        this.emailService = new EmailService();
    }

    @Override
    public APIGatewayProxyResponseEvent handleRequest(APIGatewayProxyRequestEvent input, Context context) {        
        APIGatewayProxyResponseEvent response = new APIGatewayProxyResponseEvent();
        Map<String, String> headers = new HashMap<>();
        headers.put("Content-Type", "application/json");
        headers.put("Access-Control-Allow-Origin", "https://frontend.example.com"); // Adjust as needed
        headers.put("Access-Control-Allow-Methods", "POST,OPTIONS"); 
        response.setHeaders(headers);        
        
        try {
            // Log the raw request body
            System.out.println("Raw request body: " + input.getBody());

            KitApiUtil.getTags(); // Call to Kit API to fetch tags, if needed
            
            // Parse the request body
            AuditSubmissionRequest request = objectMapper.readValue(input.getBody(), AuditSubmissionRequest.class);
            
            // Log the parsed request object
            System.out.println("Parsed request: " + objectMapper.writeValueAsString(request));

            // Generate email content
            String htmlContent = EmailContentCreator.buildAuditSubmissionEmail(
                request.email(),
                request.agreedToTerms(),
                request.auditData()
            );

            // Send the email
            emailService.sendHtmlEmail(
                "Mini Audit Submission Confirmation",
                htmlContent,
                request.email()
            );

            // Create success response
            Map<String, Object> responseBody = new HashMap<>();
            responseBody.put("message", "Submission received and confirmation email sent");
            responseBody.put("success", true);
            
            response.setStatusCode(200);
            response.setBody(objectMapper.writeValueAsString(responseBody));

        } catch (Exception e) {
            // Log the error
            context.getLogger().log("Error processing request: " + e.getMessage());
            
            // Create error response
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("message", "Failed to process submission: " + e.getMessage());
            errorResponse.put("success", false);
            
            try {
                response.setStatusCode(500);
                response.setBody(objectMapper.writeValueAsString(errorResponse));
            } catch (Exception jsonError) {
                response.setStatusCode(500);
                response.setBody("{\"message\":\"Internal server error\",\"success\":false}");
            }
        }

        return response;
    }
}
