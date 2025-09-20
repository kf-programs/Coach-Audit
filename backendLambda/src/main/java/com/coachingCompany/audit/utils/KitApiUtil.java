package com.coachingCompany.audit.utils;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import java.io.IOException;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Utility class for interacting with the Kit API, using OkHttp for HTTP requests.
 */
public class KitApiUtil {

    private static final Logger LOGGER = Logger.getLogger(KitApiUtil.class.getName());
    private static final String API_ENDPOINT = "https://api.kit.com/v4/tags";
    private static final OkHttpClient client = new OkHttpClient(); // OkHttpClient should be a singleton or reused.

    /**
     * Makes a GET request to the Kit API tags endpoint.
     * The request includes an "X-Kit-Api-Key" header, whose value is obtained
     * from LambdaParameterStoreRetriever.handleRequest().
     *
     * @return The response body as a String if the request is successful,
     * or null if an error occurs.
     */
    public static String getTags() {
        LOGGER.log(Level.INFO, "LOGGER message Starting GET request to Kit API tags endpoint: {0}", API_ENDPOINT);
        System.out.println("System message Starting GET request to Kit API tags endpoint: " + API_ENDPOINT);
        try {
            
            LambdaParameterStoreRetriever lambdaParameterStoreRetriever = new LambdaParameterStoreRetriever();
            String apiKey = lambdaParameterStoreRetriever.handleRequest(); // Replace with your actual call

            // Build the request using OkHttp's Request.Builder
            Request request = new Request.Builder()
                    .url(API_ENDPOINT)
                    .header("X-Kit-Api-Key", apiKey)
                    .get() // Specify GET method
                    .build();

            // Execute the request and get the response
            try (Response response = client.newCall(request).execute()) {
                // Check if the response was successful (2xx range)
                if (response.isSuccessful()) {
                    String responseBody = response.body() != null ? response.body().string() : null;
                    LOGGER.log(Level.INFO, "GET request successful. Response Code: {0}", response.code());
                    return responseBody;
                } else {
                    // Log error details for non-successful responses
                    String errorBody = response.body() != null ? response.body().string() : "No error body";
                    LOGGER.log(Level.SEVERE, "GET request failed with response code {0}. Error message: {1}",
                            new Object[]{response.code(), errorBody});
                    return null;
                }
            }

        } catch (IOException e) {
            // Log any IO exceptions that occur during the process (e.g., network issues)
            LOGGER.log(Level.SEVERE, "An IO error occurred during the GET request to {0}: {1}",
                    new Object[]{API_ENDPOINT, e.getMessage()});
            return null;
        } catch (Exception e) {
            // Catch any other unexpected exceptions
            LOGGER.log(Level.SEVERE, "An unexpected error occurred during the GET request to {0}: {1}",
                    new Object[]{API_ENDPOINT, e.getMessage()});
            return null;
        }
    }
}

