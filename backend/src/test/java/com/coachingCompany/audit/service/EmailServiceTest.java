package com.coachingCompany.audit.service;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import software.amazon.awssdk.services.ses.SesClient;
import software.amazon.awssdk.services.ses.model.SendEmailRequest;
import software.amazon.awssdk.services.ses.model.SendEmailResponse;

/**
 * * Unit tests for EmailService using Mockito to mock SesClient.
 */
@ExtendWith(MockitoExtension.class)
class EmailServiceTest {
    @Mock
    private SesClient sesClient;
    
    private EmailService emailService;

    @BeforeEach
    void setUp() {
        emailService = new EmailService(sesClient, "test@example.com");
    }

    @Test
    void shouldSendEmail() {
        // Verify the correct request was made
        when(sesClient.sendEmail((SendEmailRequest) any(SendEmailRequest.class)))
            .thenReturn(SendEmailResponse.builder().build());

        emailService.sendEmail("Test Subject", "Test Body", "testReceiver@test.com");

        verify(sesClient).sendEmail(argThat((SendEmailRequest request) ->
            request.source().equals("test@example.com") &&
            request.message().subject().data().equals("Test Subject") &&
            request.message().body().text().data().equals("Test Body") &&
            request.destination().toAddresses().get(0).equals("testReceiver@test.com")
        ));
    }
}
