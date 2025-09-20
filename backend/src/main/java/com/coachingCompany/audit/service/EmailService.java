package com.coachingCompany.audit.service;

import java.net.URI;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.ses.SesClient;
import software.amazon.awssdk.services.ses.SesClientBuilder;
import software.amazon.awssdk.services.ses.model.Body;
import software.amazon.awssdk.services.ses.model.Content;
import software.amazon.awssdk.services.ses.model.Destination;
import software.amazon.awssdk.services.ses.model.Message;
import software.amazon.awssdk.services.ses.model.SendEmailRequest;
import software.amazon.awssdk.services.ses.model.SesException;

/**
 * Service for sending emails using AWS SES. If the current spring profile is "dev",
 * the service is configured to use LocalStack, which emulates AWS services locally.
 */
@Service
public class EmailService {
    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);
    private final SesClient sesClient;
    private final String fromEmailAddress;

    // Constructor for injecting a mock or custom SesClient (used in tests)
    public EmailService(SesClient sesClient, String fromEmailAddress) {
        this.sesClient = sesClient;
        this.fromEmailAddress = fromEmailAddress;
    }

    // Primary constructor for Spring to use when creating the bean    
    @Autowired
    public EmailService(@Value("${aws.region:us-east-1}") String awsRegion,
                       @Value("${aws.ses.from-email}") String fromEmail,
                       @Value("${aws.ses.endpoint:}") String endpoint,
                       @Value("${spring.profiles.active:}") String activeProfile) {
        this.fromEmailAddress = fromEmail;
        logger.info("Using AWS SES region: {}, fromEmail: {}, endpoint: {}, profile: {}", 
            awsRegion, fromEmail, endpoint, activeProfile);
        
        SesClientBuilder builder = SesClient.builder()
                .region(Region.of(awsRegion));
        
        // Use LocalStack endpoint for development
        if ("dev".equals(activeProfile) && !endpoint.isEmpty()) {
            builder.endpointOverride(URI.create(endpoint));
            // Disable HTTPS requirement for LocalStack
            builder.credentialsProvider(StaticCredentialsProvider.create(
                AwsBasicCredentials.create("test", "test")
            ));
        }
        
        this.sesClient = builder.build();

        // Verify sender email in dev environment
        if ("dev".equals(activeProfile)) {
            try {
                sesClient.verifyEmailIdentity(req -> req.emailAddress(fromEmail));
                logger.info("Successfully verified sender email: {}", fromEmail);
            } catch (Exception e) {
                logger.warn("Could not verify sender email: {}. Error: {}", fromEmail, e.getMessage());
            }
        }
    }

    public void sendEmail(String subject, String body, String toAddress) {
        try {
            SendEmailRequest request = SendEmailRequest.builder()
                .destination(Destination.builder()
                    .toAddresses(toAddress)
                    .build())
                .message(Message.builder()
                    .subject(Content.builder()
                        .data(subject)
                        .build())
                    .body(Body.builder()
                        .text(Content.builder()
                            .data(body)
                            .build())
                        .build())
                    .build())
                .source(fromEmailAddress)
                .build();

            sesClient.sendEmail(request);
            logger.info("Email sent successfully to {}", toAddress);
        } catch (SesException e) {
            logger.error("Failed to send email to {}", toAddress, e);
            throw new RuntimeException("Failed to send email: " + e.getMessage(), e);
        }
    }

    public void sendHtmlEmail(String subject, String htmlBody, String toAddress) {
        try {
            SendEmailRequest request = SendEmailRequest.builder()
                .destination(Destination.builder()
                    .toAddresses(toAddress)
                    .build())
                .message(Message.builder()
                    .subject(Content.builder()
                        .data(subject)
                        .build())
                    .body(Body.builder()
                        .html(Content.builder()
                            .data(htmlBody)
                            .build())
                        .build())
                    .build())
                .source(fromEmailAddress)
                .build();

            sesClient.sendEmail(request);
            logger.info("HTML email sent successfully to {}", toAddress);
        } catch (SesException e) {
            logger.error("Failed to send HTML email to {}", toAddress, e);
            throw new RuntimeException("Failed to send email: " + e.getMessage(), e);
        }
    }
}
