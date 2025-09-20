package com.coachingCompany.audit.utils;

// Import necessary AWS SDK classes
import com.amazonaws.regions.Regions;
import com.amazonaws.services.simplesystemsmanagement.AWSSimpleSystemsManagement;
import com.amazonaws.services.simplesystemsmanagement.AWSSimpleSystemsManagementClientBuilder;
import com.amazonaws.services.simplesystemsmanagement.model.GetParameterRequest;
import com.amazonaws.services.simplesystemsmanagement.model.GetParameterResult;
import com.amazonaws.services.simplesystemsmanagement.model.ParameterNotFoundException;
import com.amazonaws.services.simplesystemsmanagement.model.ParameterVersionNotFoundException;

import com.amazonaws.services.simplesystemsmanagement.model.InternalServerErrorException;
import com.amazonaws.services.simplesystemsmanagement.model.InvalidKeyIdException;

public class LambdaParameterStoreRetriever {

    // IMPORTANT: Cache the parameter for performance in subsequent invocations
    private static String API_KEY = null;
    private static final String PARAMETER_NAME = "/example/prod/api-keys/kit-api-key"; // Change to path to key stored in AWS

    public String handleRequest() {
        if (API_KEY == null) {
            API_KEY = getSecureParameter();
        }

        // Now you can use API_KEY in your logic
        System.out.println("Retrieved API Key (first 5 chars): " + (API_KEY != null ? API_KEY.substring(0, Math.min(API_KEY.length(), 5)) + "..." : "N/A"));

        // Example: Make a call to the external API using the API_KEY
        // ... (your external API integration logic here) ...

        return "API Key retrieved successfully!";
    }

    private String getSecureParameter() {
        // Create a Systems Manager client
        AWSSimpleSystemsManagement ssmClient = AWSSimpleSystemsManagementClientBuilder.standard()
                .withRegion(Regions.US_EAST_1)
                .build();

        GetParameterRequest getParameterRequest = new GetParameterRequest()
                .withName(PARAMETER_NAME)
                .withWithDecryption(true); // Crucial for SecureString

        GetParameterResult getParameterResult = null;

        try {
            getParameterResult = ssmClient.getParameter(getParameterRequest);
            return getParameterResult.getParameter().getValue();
        } catch (ParameterNotFoundException e) {
            System.err.println("ParameterNotFoundException: " + e.getMessage());
            throw new RuntimeException("Parameter not found.", e);
        } catch (ParameterVersionNotFoundException e) {
            System.err.println("ParameterVersionNotFoundException: " + e.getMessage());
            throw new RuntimeException("Parameter version not found.", e);
        } catch (InternalServerErrorException e) {
            System.err.println("InternalServerErrorException: " + e.getMessage());
            throw new RuntimeException("Internal server error.", e);
        } catch (InvalidKeyIdException e) {
            System.err.println("InvalidKeyIdException: " + e.getMessage());
            throw new RuntimeException("Invalid KMS key for decryption.", e);
        }
    }
}