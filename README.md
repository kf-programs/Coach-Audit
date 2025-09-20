# Coaching Company Audit Application

## Description
This is a generified version of an application I created for a leadership coach to help potential clients track their attention, energy, and capacity. This tool provides a seamless way for users to self-assess, with their answers being sent directly to the coach via email for personalized follow-up and targeted coaching services.

The coach gains a direct, low-friction channel to engage with potential clients and gather valuable insights, streamlining lead generation. The app securely integrates with his Kit API for seamless email automation in the future, creating a smooth, engaging experience for users while giving the coach a powerful tool to grow his business.

For clients, it’s a simple, intuitive way to gain self-awareness and reflect on their daily patterns, demonstrating the value of coaching from day one.

## Technology
The frontend was created with React.js and was deployed for the client on AWS S3 with Cloudfront for highly available, fast, and secure content delivery. Through AWS Certificate Manager, I updated the client's domain to enable seamless integration of the application with his coaching website by hosting it with his domain.

The REST API backend was created with Java and deployed on AWS Lambda with API Gateway for scalability, cost-effectiveness, and automatic resource management. It also integrates with AWS Simple Email Service (SES) to send automated emails and stores the API key as a secure parameter in Simple Systems Manager (SSM).

## Frontend Local Development

Start the frontend:
```powershell
cd frontend
npm install
npm run dev
```

Access the application at http://localhost:5173

## Frontend Deployment (AWS S3)

1. Navigate to the frontend directory:
```powershell
cd frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Build the production version:
```powershell
npm run build
```
This creates a `dist` folder containing the static files to be deployed.

4. Deploy to AWS S3:
Navigate to S3 in the AWS management console.

Select the coaching company mini audit bucket.

Delete all the current files.

Click Upload.

Drag and drop all the files and folders inside of the dist folder onto the page to upload them all.

Invalidate Cloudfront Caches:

Navigvate to Cloudfront in AWS Management Console

Select the coaching company mini audit distribution

Go to Invalidations and click Create Invalidations

type in /* (this is the most comprehensive and the cheapest since AWS charges per path, first 1000 being free) and click Confirm

OR if you have the aws cli on your machine:

```powershell
aws s3 sync dist/ s3://your-bucket-name --delete
```
Replace `your-bucket-name` with your S3 bucket name.

Note: Ensure your S3 bucket is configured for static website hosting and has the appropriate CORS configuration.

## Environment Configuration

### Frontend
Create `.env` `.env.production` files in the frontend directory with:
```
VITE_API_URL=your-backend-url
```

## Backend Deployment (AWS Lambda)

1. Navigate to the backend directory:
```powershell
cd backendLambda
```

2. Build the JAR file:
```powershell
.\mvnw clean package
```

3. Deploy to AWS Lambda
Navigate to Lambda in AWS Management Console

Click the coaching company function you want to update

Click Code tab

Click Upload from

Upload the jar and click Save

## Backend Deployment (AWS Elastic Beanstalk) - Depricated

1. Navigate to the backend directory:
```powershell
cd backend
```

2. Build the JAR file (skipping tests):
```powershell
.\mvnw.cmd package -DskipTests
```

3. Copy the JAR to the deploy directory:
```powershell
copy target\*.jar deploy\app.jar
```

4. Create a deployment zip file:
```powershell
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
Compress-Archive -Path deploy\* -DestinationPath "deployZip\deploy-${timestamp}.zip" -Force
```

5. Deploy to Elastic Beanstalk:
Navigate to Elastic Beanstalk in AWS Management Console

Click the coaching company mini audit environment

Click Upload and Deploy

Click upload and select the zip file created above. Give the version a name.

Click upload.

Wait several minutes for deployment to finish.

OR if you have aws cli:

```powershell
aws elasticbeanstalk create-application-version `
    --application-name "CoachingCompanyAudit" `
    --version-label "v-${timestamp}" `
    --source-bundle S3Bucket="your-bucket-name",S3Key="deploy-${timestamp}.zip"

aws elasticbeanstalk update-environment `
    --environment-name "your-environment-name" `
    --version-label "v-${timestamp}"
```
Replace `your-bucket-name` and `your-environment-name` with your AWS resource names.
