# Private S3 Hosting with CloudFront

## Objective
Serve static website content through CloudFront while keeping
the S3 bucket private.

## Architecture
Browser → CloudFront → S3

## Configuration
- S3 bucket: employee-portal-sumit-dev-2026
- Region: ap-south-1
- CloudFront distribution: employee-portal-cdn
- Origin Access Control (OAC): Enabled
- Default root object: index.html
- S3 Block Public Access: All four settings enabled
- S3 encryption: SSE-S3

## Validation
- Uploaded index.html to S3.
- Accessed index.html through the CloudFront domain.
- Configured and tested the default root object.
- Confirmed the S3 bucket remains private.

## Key Learnings
- CloudFront acts as a CDN in front of S3.
- OAC allows CloudFront to access private S3 content.
- Default root object serves index.html at the domain root.
- Public access to the S3 bucket is not required.

## Day 53 — CloudFront Caching

### Cache behaviour
- Cache Miss: CloudFront fetches the object from S3.
- Cache Hit: CloudFront serves the cached object.
- Age header: Indicates how long the object has been cached.
- Invalidation: Removes cached objects so updated content can be fetched.

### Practical verification
- Inspected HTTP headers using curl -I.
- Observed initial Cache Miss.
- Observed subsequent Cache Hit.
- Created invalidation for /index.html.
- Verified Miss followed by Hit after invalidation.

### Key learning
Cache invalidation helps deliver updated content without
waiting for the existing cache TTL to expire.