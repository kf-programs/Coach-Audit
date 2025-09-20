# Use a base image with Java installed
FROM amazoncorretto:21

# Set the working directory inside the container
WORKDIR /src

# Copy the JAR file built by Maven/Gradle into the container
# Assuming your Spring Boot build generates a JAR file like target/*.jar
COPY target/*.jar app.jar

# Expose the port your Spring Boot application listens on
EXPOSE 8080

# Command to run the application
ENTRYPOINT ["java", "-jar", "app.jar"]