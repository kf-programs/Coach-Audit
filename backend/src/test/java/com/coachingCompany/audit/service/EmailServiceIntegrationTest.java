package com.coachingCompany.audit.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.testcontainers.containers.localstack.LocalStackContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.utility.DockerImageName;

import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.ses.SesClient;
import software.amazon.awssdk.services.ses.model.VerifyEmailIdentityRequest;
import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;

/**
 * * Integration tests for EmailService using LocalStack to mock AWS SES. 
 * Test makes a LocalStack docker container using TestContainers.
 */
@Testcontainers
class EmailServiceIntegrationTest {
    private static final String TEST_EMAIL = "test@example.com";
    
    @Container
    private static final LocalStackContainer localstack = new LocalStackContainer(DockerImageName.parse("localstack/localstack:2.1"))
            .withServices(LocalStackContainer.Service.SES);
    
    private SesClient localStackSesClient;
    private EmailService emailService;

    @BeforeEach
    void setUp() {
        // Create LocalStack SES client
        localStackSesClient = SesClient.builder()
                .endpointOverride(localstack.getEndpoint())
                .credentialsProvider(StaticCredentialsProvider.create(
                        AwsBasicCredentials.create(localstack.getAccessKey(), localstack.getSecretKey())))
                .region(Region.of(localstack.getRegion()))
                .build();

        // Verify email identity in LocalStack
        localStackSesClient.verifyEmailIdentity(VerifyEmailIdentityRequest.builder()
                .emailAddress(TEST_EMAIL)
                .build());

        // Create EmailService instance
        emailService = new EmailService(
                "us-east-1",
                TEST_EMAIL,
                localstack.getEndpoint().toString(),
                "dev");
    }

    @Test
    void shouldSendEmailSuccessfully() {
        assertDoesNotThrow(() -> 
            emailService.sendEmail(
                "Test Subject",
                "This is a test email body",
                "testReceiver@test.com"
            )
        );
    }
}
