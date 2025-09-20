package com.coachingCompany.audit.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coachingCompany.audit.model.DayData;
import com.coachingCompany.audit.service.EmailService;
import com.coachingCompany.audit.utils.EmailContentCreator;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Controller for handling email-related API requests.
 */
@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "http://localhost:5173") // Allow requests from Vite dev server
public class EmailController {
    private static final Logger logger = LoggerFactory.getLogger(EmailController.class);
    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/send")
    public ResponseEntity<String> sendEmail(@RequestBody EmailRequest request) {
        emailService.sendEmail(request.subject(), request.body(), request.toAddress());
        return ResponseEntity.ok("Email sent successfully");
    }    
      
    @PostMapping("/submit-audit")
    public ResponseEntity<?> submitAudit(@RequestBody AuditSubmissionRequest request) {
        logger.info("Received audit submission request from: {} with data: {}", 
            request.email(), request.auditData());
        
        String htmlContent = EmailContentCreator.buildAuditSubmissionEmail(
            request.email(),
            request.agreedToTerms(),
            request.auditData()
        );

        logger.info("Generated HTML content for email: {}", htmlContent);

        try {
            emailService.sendHtmlEmail(
                "Mini Audit Submission Confirmation",
                htmlContent,
                request.email()
            );
            return ResponseEntity.ok(new ApiResponse("Submission received and confirmation email sent", true));
        } catch (RuntimeException e) {
            logger.error("Failed to process audit submission", e);
            return ResponseEntity
                .status(500)
                .body(new ApiResponse("Failed to send confirmation email: " + e.getMessage(), false));
        }
    }

}

record EmailRequest(String subject, String body, String toAddress) {}

record AuditSubmissionRequest(String email, boolean agreedToTerms, DayData[] auditData) {}

record ApiResponse(String message, boolean success) {}
