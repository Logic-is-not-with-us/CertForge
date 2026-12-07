/* V9: original practice items and explicit legacy domain remapping. */
(function(){
const domains={"awsassoc":["Design Secure Architectures","Design Resilient Architectures","Design High-Performing Architectures","Design Cost-Optimized Architectures"],"awssec":["Detection","Incident Response","Infrastructure Security","Identity and Access Management","Data Protection","Security Foundations and Governance"]};
const mapping={"awsassoc":[1,1,0,0,3,1,3,2,2,0],"awssec":[3,0,0,4,2,1,3,0,0,3]};
const additions={
  "awsassoc": [
    {
      "id": "awsassoc-011",
      "domain": "Design Secure Architectures",
      "question": "A company hosts a public website in S3 behind CloudFront. Its bucket must not be directly accessible over the internet. What should the architect configure?",
      "options": [
        "A public S3 access point and signed URLs only",
        "A NAT gateway in each edge location",
        "CloudFront origin access control with a private S3 REST origin",
        "An S3 website endpoint with public read"
      ],
      "answer": "CloudFront origin access control with a private S3 REST origin",
      "explanation": "Origin access control signs requests to a private S3 bucket; a website endpoint cannot be used with OAC.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-012",
      "domain": "Design Secure Architectures",
      "question": "A partner needs temporary read access to an internal AWS account. Which design avoids issuing permanent IAM user credentials?",
      "options": [
        "An IAM user with a shared access key",
        "A root user login with MFA",
        "A bucket ACL granting every authenticated AWS user access",
        "A cross-account IAM role trusted by the partner account with scoped permissions"
      ],
      "answer": "A cross-account IAM role trusted by the partner account with scoped permissions",
      "explanation": "STS role sessions are temporary and can be scoped to the partner's intended access.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-013",
      "domain": "Design Secure Architectures",
      "question": "An EC2 web tier must accept requests from an ALB but not directly from clients. Which rule provides the narrowest access?",
      "options": [
        "Allow the application port from the ALB security group",
        "Allow the application port from 0.0.0.0/0",
        "Allow all ports from the VPC CIDR",
        "Allow all inbound traffic from the public subnet CIDRs"
      ],
      "answer": "Allow the application port from the ALB security group",
      "explanation": "Referencing the load balancer security group limits inbound access to the intended tier.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-014",
      "domain": "Design Secure Architectures",
      "question": "A company wants to prevent member accounts from creating resources in unapproved Regions, except global services. Which control is appropriate?",
      "options": [
        "A permission boundary attached to one administrator",
        "An Organizations service control policy with required exceptions",
        "A single security group in the management account",
        "A CloudWatch dashboard per Region"
      ],
      "answer": "An Organizations service control policy with required exceptions",
      "explanation": "An SCP constrains maximum permissions across targeted member accounts; exceptions must account for global services.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-015",
      "domain": "Design Secure Architectures",
      "question": "A workload needs a database password that is rotated automatically without storing it in source control. Which service fits?",
      "options": [
        "An EC2 user-data script containing the password",
        "An encrypted EBS snapshot shared with developers",
        "Secrets Manager with supported rotation configured",
        "Systems Manager inventory"
      ],
      "answer": "Secrets Manager with supported rotation configured",
      "explanation": "Secrets Manager supports managed secret storage and rotation for supported integrations.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-016",
      "domain": "Design Secure Architectures",
      "question": "A service must encrypt S3 data using a key controlled by the customer and audit key operations. Which design fits?",
      "options": [
        "SSE-S3 only",
        "Client-side base64 encoding",
        "S3 Object Lock without encryption",
        "SSE-KMS with a customer managed KMS key"
      ],
      "answer": "SSE-KMS with a customer managed KMS key",
      "explanation": "SSE-KMS uses KMS keys and permits key-level access control and auditing.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-017",
      "domain": "Design Secure Architectures",
      "question": "A public HTTPS endpoint on an ALB needs managed certificate renewal. Which option minimizes operations?",
      "options": [
        "An ACM-issued public certificate associated with the ALB",
        "A self-signed certificate copied to each instance",
        "A KMS symmetric key assigned to the listener",
        "A certificate stored in S3 without a renewal process"
      ],
      "answer": "An ACM-issued public certificate associated with the ALB",
      "explanation": "ACM manages renewal of eligible certificates used with integrated services such as ALB.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-018",
      "domain": "Design Secure Architectures",
      "question": "An application uses a private API Gateway REST API. Which configuration restricts callers to an approved VPC endpoint?",
      "options": [
        "An S3 endpoint policy applied to the API",
        "An API resource policy conditioned on aws:SourceVpce",
        "A public DNS record with a long TTL",
        "An internet-facing NLB before API Gateway"
      ],
      "answer": "An API resource policy conditioned on aws:SourceVpce",
      "explanation": "A resource policy can restrict the private API to named interface endpoints.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-019",
      "domain": "Design Secure Architectures",
      "question": "A company needs corporate SSO for engineers accessing several AWS accounts. What is the recommended centralized service?",
      "options": [
        "Amazon Cognito user pools for the AWS console",
        "A single shared access key in Secrets Manager",
        "IAM Identity Center integrated with the corporate identity provider",
        "Separate IAM user passwords in every account"
      ],
      "answer": "IAM Identity Center integrated with the corporate identity provider",
      "explanation": "IAM Identity Center centrally manages workforce access and account assignments.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-020",
      "domain": "Design Secure Architectures",
      "question": "A public application must block common SQL injection payloads at the HTTP layer before reaching the ALB targets. What should be deployed?",
      "options": [
        "A network ACL blocking port 443",
        "AWS Shield Standard alone",
        "An IAM permissions boundary",
        "AWS WAF with appropriate managed and custom rules"
      ],
      "answer": "AWS WAF with appropriate managed and custom rules",
      "explanation": "WAF inspects HTTP requests and can block matching injection patterns; network filters do not inspect SQL payloads.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-021",
      "domain": "Design Secure Architectures",
      "question": "A private EC2 application must call Secrets Manager without a public route. What should be added?",
      "options": [
        "A Secrets Manager interface VPC endpoint with private DNS and appropriate security groups",
        "An S3 gateway endpoint",
        "An internet gateway with public IP addresses",
        "A Route 53 public hosted zone"
      ],
      "answer": "A Secrets Manager interface VPC endpoint with private DNS and appropriate security groups",
      "explanation": "PrivateLink provides private connectivity to supported regional service APIs.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-022",
      "domain": "Design Secure Architectures",
      "question": "A web application must authenticate customers who sign in with external social identity providers. Which managed service is designed for this?",
      "options": [
        "An IAM group for each customer",
        "Amazon Cognito user pools with federation",
        "IAM Identity Center workforce assignments",
        "AWS Organizations trusted access"
      ],
      "answer": "Amazon Cognito user pools with federation",
      "explanation": "Cognito user pools support application identity and federated sign-in.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-023",
      "domain": "Design Secure Architectures",
      "question": "A developer must have permission to read only objects under the reports/ prefix in a bucket. Which resource scope is appropriate for GetObject?",
      "options": [
        "arn:aws:s3:::bucket-name/*",
        "arn:aws:s3:::*/reports",
        "arn:aws:s3:::bucket-name/reports/*",
        "arn:aws:s3:::bucket-name"
      ],
      "answer": "arn:aws:s3:::bucket-name/reports/*",
      "explanation": "GetObject uses an object ARN; the prefix wildcard confines access to the intended keys.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-024",
      "domain": "Design Secure Architectures",
      "question": "A public load balancer handles HTTP traffic. The company must redirect plaintext requests to HTTPS without changing application code. What should it configure?",
      "options": [
        "A security group rule allowing only HTTP",
        "A Route 53 alias to a different availability zone",
        "An S3 lifecycle policy",
        "An HTTP listener redirect action to HTTPS"
      ],
      "answer": "An HTTP listener redirect action to HTTPS",
      "explanation": "ALB listener rules can redirect HTTP requests to HTTPS before forwarding.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-025",
      "domain": "Design Secure Architectures",
      "question": "A compliance team needs to prevent accidental public access to S3 buckets across an account. Which TWO actions help?",
      "options": [
        "Enable website hosting on every bucket",
        "Grant public READ ACLs",
        "Disable encryption",
        "Enable account-level S3 Block Public Access",
        "Restrict permission to change public-access settings"
      ],
      "answer": [
        "Enable account-level S3 Block Public Access",
        "Restrict permission to change public-access settings"
      ],
      "explanation": "Block Public Access rejects public grants according to its settings; limiting changes protects the configuration.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-026",
      "domain": "Design Secure Architectures",
      "question": "An ECS task running on Fargate must write to one DynamoDB table. Which mechanism should supply application credentials?",
      "options": [
        "An access key baked into the container image",
        "An ECS task IAM role scoped to the table",
        "The task execution role used for image pulls only",
        "A public anonymous DynamoDB endpoint"
      ],
      "answer": "An ECS task IAM role scoped to the table",
      "explanation": "The task role supplies temporary application credentials; the execution role is used by ECS for infrastructure actions.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-027",
      "domain": "Design Resilient Architectures",
      "question": "An Auto Scaling group spans two AZs behind an ALB. An instance fails its application health check. Which configuration enables automatic replacement based on the ALB check?",
      "options": [
        "Use a static Route 53 record per instance",
        "Enable ELB health checks for the Auto Scaling group",
        "Disable health check replacement",
        "Set the desired capacity to zero"
      ],
      "answer": "Enable ELB health checks for the Auto Scaling group",
      "explanation": "The group can use load balancer health checks to replace unhealthy targets.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-028",
      "domain": "Design Resilient Architectures",
      "question": "A worker consumes SQS standard queue messages and writes to a database. How should it handle duplicate delivery?",
      "options": [
        "Delete messages before committing data",
        "Disable retries globally",
        "Implement idempotent processing using a stable business key",
        "Assume each standard message is delivered exactly once"
      ],
      "answer": "Implement idempotent processing using a stable business key",
      "explanation": "Standard queues can deliver duplicates; idempotency prevents repeated side effects.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-029",
      "domain": "Design Resilient Architectures",
      "question": "A workflow publishes one order event to three services, each requiring its own retryable queue. Which pattern is appropriate?",
      "options": [
        "A single SQS queue shared by competing consumers",
        "A single EC2 instance running synchronous callbacks",
        "A Route 53 weighted record",
        "An SNS topic with a separate SQS subscription for each service"
      ],
      "answer": "An SNS topic with a separate SQS subscription for each service",
      "explanation": "Fan-out creates independent durable queues for consumers.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-030",
      "domain": "Design Resilient Architectures",
      "question": "A serverless API experiences occasional downstream throttling. Which client behavior reduces synchronized retry storms?",
      "options": [
        "Exponential backoff with jitter and bounded retries",
        "Retry immediately in a tight loop",
        "Increase DNS TTL to one day",
        "Disable timeout limits"
      ],
      "answer": "Exponential backoff with jitter and bounded retries",
      "explanation": "Backoff and jitter spread retries and reduce load amplification.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-031",
      "domain": "Design Resilient Architectures",
      "question": "A company needs regional disaster recovery for S3 data with asynchronous replication. Which TWO prerequisites are required for ordinary cross-Region replication?",
      "options": [
        "Configure a replication rule and IAM role with required access",
        "Place both buckets in the same Region",
        "Enable S3 Transfer Acceleration on both buckets",
        "Disable versioning at the destination",
        "Enable versioning on source and destination buckets"
      ],
      "answer": [
        "Enable versioning on source and destination buckets",
        "Configure a replication rule and IAM role with required access"
      ],
      "explanation": "S3 replication requires versioning and a role with appropriate permissions; cross-Region replication uses distinct Regions.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-032",
      "domain": "Design Resilient Architectures",
      "question": "A team wants a relational database read replica in another Region for disaster recovery. What must it account for when promoting the replica after a failure?",
      "options": [
        "The replica cannot be promoted",
        "Read replicas automatically replicate every write synchronously across Regions",
        "Asynchronous replication can leave a recovery-point gap",
        "Promotion guarantees zero data loss for all failures"
      ],
      "answer": "Asynchronous replication can leave a recovery-point gap",
      "explanation": "Asynchronous replication can lag; the recovery point depends on replication state.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-033",
      "domain": "Design Resilient Architectures",
      "question": "An application writes events to Kinesis Data Streams and consumers need to replay recent records after a bug fix. Which capability supports this?",
      "options": [
        "Deleting records immediately after the first consumer reads",
        "A single ALB access log",
        "S3 static website redirect",
        "Configured stream retention and reading from an earlier position"
      ],
      "answer": "Configured stream retention and reading from an earlier position",
      "explanation": "Records remain available during the retention period and can be reread.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-034",
      "domain": "Design Resilient Architectures",
      "question": "A company uses an EBS-backed EC2 instance in one AZ and needs recovery in another AZ. Which backup mechanism supports restoring the disk there?",
      "options": [
        "Create EBS snapshots and restore a volume in the target AZ",
        "Detach the same volume and attach it across AZs",
        "Copy the volume ID into Route 53",
        "Place the source volume in an ALB target group"
      ],
      "answer": "Create EBS snapshots and restore a volume in the target AZ",
      "explanation": "EBS volumes are AZ-scoped; regional snapshots can create volumes in another AZ.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-035",
      "domain": "Design Resilient Architectures",
      "question": "A microservice performs several asynchronous steps with different retry and catch paths. Which managed service coordinates the state transitions?",
      "options": [
        "Amazon EFS lifecycle management",
        "AWS Step Functions",
        "Amazon Route 53 Resolver",
        "AWS Shield"
      ],
      "answer": "AWS Step Functions",
      "explanation": "Step Functions orchestrates workflows with explicit retry and error handling.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-036",
      "domain": "Design Resilient Architectures",
      "question": "A scheduled batch task occasionally fails because a dependency is unavailable. How can failures be investigated without silently losing events?",
      "options": [
        "Delete the schedule on the first failure",
        "Use a public security group as a retry mechanism",
        "Configure an appropriate dead-letter queue and retry policy",
        "Ignore invocation failures"
      ],
      "answer": "Configure an appropriate dead-letter queue and retry policy",
      "explanation": "A supported dead-letter destination preserves events after delivery retries are exhausted.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-037",
      "domain": "Design Resilient Architectures",
      "question": "A file-sharing application requires concurrent POSIX file access from EC2 instances in multiple AZs with regional resilience. Which storage option fits?",
      "options": [
        "One EBS volume attached to instances in different AZs",
        "S3 Glacier Deep Archive as a mounted block device",
        "EC2 instance store on one host",
        "Amazon EFS Regional with mount targets in the relevant AZs"
      ],
      "answer": "Amazon EFS Regional with mount targets in the relevant AZs",
      "explanation": "EFS Regional is a shared file system accessible through mount targets.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-038",
      "domain": "Design Resilient Architectures",
      "question": "An internet service runs in two Regions and should route to the secondary endpoint when the primary is unhealthy. Which DNS configuration fits?",
      "options": [
        "Route 53 failover routing with health evaluation",
        "A multivalue response without health evaluation",
        "A static A record to the primary only",
        "A private hosted zone used by internet clients"
      ],
      "answer": "Route 53 failover routing with health evaluation",
      "explanation": "Failover records can return the secondary when the primary is unhealthy, subject to DNS caching.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-039",
      "domain": "Design Resilient Architectures",
      "question": "A system must recover a DynamoDB table after an accidental mass delete at a known time. Which feature should have been enabled?",
      "options": [
        "A Global Accelerator endpoint",
        "DynamoDB point-in-time recovery",
        "DynamoDB Accelerator only",
        "A larger provisioned read capacity"
      ],
      "answer": "DynamoDB point-in-time recovery",
      "explanation": "PITR supports restoring to a new table at a selected point within its recovery window.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-040",
      "domain": "Design Resilient Architectures",
      "question": "A deployment replaces stateless application versions and must be reversible quickly. Which strategy maintains the previous environment during validation?",
      "options": [
        "Overwrite all hosts simultaneously without health checks",
        "Take only a DNS zone backup",
        "Blue/green deployment with traffic switching",
        "Delete the old environment before deploying"
      ],
      "answer": "Blue/green deployment with traffic switching",
      "explanation": "Blue/green retains the previous environment and supports controlled rollback.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-041",
      "domain": "Design High-Performing Architectures",
      "question": "A read-heavy DynamoDB workload needs microsecond response times for repeated eventually consistent reads. Which service is designed for this?",
      "options": [
        "Amazon EBS io2",
        "Amazon Redshift Spectrum",
        "DynamoDB Accelerator (DAX)",
        "Amazon Athena"
      ],
      "answer": "DynamoDB Accelerator (DAX)",
      "explanation": "DAX is an in-memory cache for supported DynamoDB access patterns.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-042",
      "domain": "Design High-Performing Architectures",
      "question": "An OLTP database is CPU-bound due to large volumes of read-only reports. Which option can offload supported queries without moving writes?",
      "options": [
        "A larger NAT gateway",
        "S3 Transfer Acceleration",
        "An additional standby used as a normal read endpoint in a traditional Multi-AZ DB instance deployment",
        "An RDS read replica with reporting queries routed to it"
      ],
      "answer": "An RDS read replica with reporting queries routed to it",
      "explanation": "A read replica can serve independent read traffic; replication lag must be considered.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-043",
      "domain": "Design High-Performing Architectures",
      "question": "An application uploads individual 20 GB objects to S3 over an unreliable connection. Which upload strategy allows retrying only failed parts?",
      "options": [
        "S3 multipart upload",
        "A single PUT for every object",
        "S3 Select",
        "A CloudFront invalidation"
      ],
      "answer": "S3 multipart upload",
      "explanation": "Multipart upload transfers parts independently and retries failed parts.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-044",
      "domain": "Design High-Performing Architectures",
      "question": "A video processing pipeline needs temporary high-throughput scratch storage on an EC2 instance and can recreate all data. Which option is suitable?",
      "options": [
        "A cold RDS read replica",
        "Instance store on an instance type that supports it",
        "S3 Glacier Deep Archive",
        "A cross-Region EFS mount"
      ],
      "answer": "Instance store on an instance type that supports it",
      "explanation": "Instance store provides local transient storage; data loss on stop or termination is acceptable here.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-045",
      "domain": "Design High-Performing Architectures",
      "question": "A service has frequent identical database reads that can tolerate brief staleness. Which architecture reduces database load?",
      "options": [
        "An S3 lifecycle transition for SQL rows",
        "A larger IAM policy",
        "Cache-aside using ElastiCache with appropriate expiration",
        "A separate NAT gateway for each database connection"
      ],
      "answer": "Cache-aside using ElastiCache with appropriate expiration",
      "explanation": "Cache-aside serves repeated reads from memory and expires entries according to staleness requirements.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-046",
      "domain": "Design High-Performing Architectures",
      "question": "A DynamoDB table partitions by a timestamp rounded to the current hour and experiences hot partitions. Which redesign helps distribute write activity?",
      "options": [
        "Increase the TTL on all items",
        "Use a single constant partition key",
        "Disable all secondary indexes without changing keys",
        "Use a higher-cardinality partition key or calculated write sharding"
      ],
      "answer": "Use a higher-cardinality partition key or calculated write sharding",
      "explanation": "More distributed keys spread writes across partitions; timestamp concentration can cause hot keys.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-047",
      "domain": "Design High-Performing Architectures",
      "question": "An application needs low-latency access for global users over TCP to regional endpoints and stable anycast IPs. Which service fits?",
      "options": [
        "AWS Global Accelerator",
        "S3 Intelligent-Tiering",
        "Route 53 private DNS alone",
        "AWS Backup"
      ],
      "answer": "AWS Global Accelerator",
      "explanation": "Global Accelerator provides static anycast addresses and routes supported traffic through the AWS network.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-048",
      "domain": "Design High-Performing Architectures",
      "question": "A fleet processes independent CPU-intensive jobs; queue depth varies rapidly. Which scaling signal best reflects demand per worker?",
      "options": [
        "Route 53 hosted zone count",
        "SQS backlog per active instance with target tracking",
        "Number of IAM users",
        "Total S3 bucket count"
      ],
      "answer": "SQS backlog per active instance with target tracking",
      "explanation": "Backlog per worker relates pending work to available capacity.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-049",
      "domain": "Design High-Performing Architectures",
      "question": "A team wants to query a large set of S3 logs with SQL without provisioning servers. Which design improves scanned-data efficiency?",
      "options": [
        "Copy logs into EC2 instance store for each query",
        "Use an ALB to filter SQL statements",
        "Athena over partitioned columnar Parquet data",
        "Athena over one unpartitioned CSV with every field queried"
      ],
      "answer": "Athena over partitioned columnar Parquet data",
      "explanation": "Partition pruning and columnar formats reduce bytes scanned and query cost.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-050",
      "domain": "Design High-Performing Architectures",
      "question": "An RDS database reaches its connection limit during bursts from Lambda. What can pool and reuse database connections for supported engines?",
      "options": [
        "Amazon S3 Transfer Acceleration",
        "AWS Transit Gateway",
        "CloudFront origin shield",
        "Amazon RDS Proxy"
      ],
      "answer": "Amazon RDS Proxy",
      "explanation": "RDS Proxy manages connection pooling and helps smooth bursts from short-lived clients.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-051",
      "domain": "Design High-Performing Architectures",
      "question": "A database workload requires sustained, predictable high random IOPS with durable block storage. Which EBS family should be evaluated?",
      "options": [
        "Provisioned IOPS SSD (io2)",
        "Throughput Optimized HDD (st1) for random OLTP access",
        "Cold HDD (sc1)",
        "An S3 archive tier"
      ],
      "answer": "Provisioned IOPS SSD (io2)",
      "explanation": "io2 targets I/O-intensive workloads requiring provisioned performance.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-052",
      "domain": "Design High-Performing Architectures",
      "question": "A team needs to deliver frequently accessed static web content to users worldwide while reducing requests to its origin. Which configuration helps?",
      "options": [
        "CloudFront with an appropriate cache policy and cacheable responses",
        "Use versioned object names for immutable assets",
        "Disable caching for all content",
        "Forward every viewer header unnecessarily",
        "Set the origin to a single instance with no caching"
      ],
      "answer": [
        "CloudFront with an appropriate cache policy and cacheable responses",
        "Use versioned object names for immutable assets"
      ],
      "explanation": "Cache policies control reuse, and versioned asset names permit long caching without stale updates.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-053",
      "domain": "Design High-Performing Architectures",
      "question": "An EC2 analytics workload needs shared high-throughput Lustre storage integrated with S3 datasets. Which service fits?",
      "options": [
        "Amazon EFS One Zone as a Lustre file system",
        "DynamoDB global tables",
        "Amazon FSx for Lustre",
        "Amazon FSx for Windows File Server"
      ],
      "answer": "Amazon FSx for Lustre",
      "explanation": "FSx for Lustre provides a managed high-performance parallel file system and S3 integration.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-054",
      "domain": "Design High-Performing Architectures",
      "question": "A streaming consumer falls behind because a Kinesis shard is at its read throughput limit while other consumers compete for reads. Which capability can provide dedicated per-consumer throughput?",
      "options": [
        "S3 Object Lock",
        "CloudTrail digest validation",
        "EC2 Dedicated Hosts",
        "Enhanced fan-out"
      ],
      "answer": "Enhanced fan-out",
      "explanation": "Enhanced fan-out provides dedicated read throughput per registered consumer per shard.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-055",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A dev/test RDS environment is unused every night. Which approach reduces compute charges while retaining data, within supported stop limits?",
      "options": [
        "Increase allocated storage each night",
        "Add a read replica for every developer",
        "Move the database to a public subnet",
        "Schedule database stop/start when eligible"
      ],
      "answer": "Schedule database stop/start when eligible",
      "explanation": "Stopping an eligible database reduces instance compute charges while storage remains billed.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-056",
      "domain": "Design Cost-Optimized Architectures",
      "question": "An S3 dataset has unpredictable access and must stay online with no retrieval charges for its frequent and infrequent access tiers. Which class should be evaluated?",
      "options": [
        "S3 Intelligent-Tiering",
        "S3 Glacier Deep Archive only",
        "S3 One Zone-IA for every object",
        "S3 Standard with no tiering analysis"
      ],
      "answer": "S3 Intelligent-Tiering",
      "explanation": "Intelligent-Tiering moves eligible objects between access tiers based on observed access; optional archive tiers differ.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-057",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A company runs interruptible batch workers and can resume from checkpoints. Which compute purchasing option lowers cost?",
      "options": [
        "An increase in the size of every instance",
        "EC2 Spot Instances with interruption handling",
        "On-Demand Dedicated Hosts for all jobs",
        "Reserved capacity for a workload that may never run"
      ],
      "answer": "EC2 Spot Instances with interruption handling",
      "explanation": "Spot uses spare capacity at a discount but may be interrupted.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-058",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A workload transfers large volumes to S3 from private subnets through NAT gateways. Which change can reduce NAT processing charges for this traffic?",
      "options": [
        "Use a public ALB as an S3 proxy",
        "Enable CloudTrail data events for each transfer",
        "Add an S3 gateway endpoint and appropriate route tables",
        "Add another NAT gateway to the same route"
      ],
      "answer": "Add an S3 gateway endpoint and appropriate route tables",
      "explanation": "A gateway endpoint routes S3 traffic privately without NAT data processing charges.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-059",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A company has steady compute use but expects to change instance families and move some applications to Fargate. Which commitment is most flexible across those eligible compute services?",
      "options": [
        "EC2 Instance Savings Plans limited to a family and Region",
        "A Standard Reserved Instance tied to a specific platform",
        "Spot capacity reservations",
        "Compute Savings Plans"
      ],
      "answer": "Compute Savings Plans",
      "explanation": "Compute Savings Plans apply to eligible EC2, Fargate and Lambda usage across broader configurations.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-060",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A team must identify underutilized EC2 instances and potential rightsizing options. Which AWS service provides resource optimization recommendations?",
      "options": [
        "AWS Compute Optimizer",
        "Amazon Inspector alone",
        "AWS WAF",
        "Amazon Route 53"
      ],
      "answer": "AWS Compute Optimizer",
      "explanation": "Compute Optimizer uses metrics and workload information to recommend eligible resource changes.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-061",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A logging bucket must retain objects for seven years; access is rare after 90 days and retrieval can take hours. Which design reduces ongoing storage cost?",
      "options": [
        "Store logs on provisioned io2 volumes",
        "Lifecycle transitions to suitable S3 Glacier archive classes",
        "Keep all objects in S3 Standard indefinitely",
        "Duplicate every object into another Standard bucket without a requirement"
      ],
      "answer": "Lifecycle transitions to suitable S3 Glacier archive classes",
      "explanation": "Lifecycle transitions reduce storage expense when access and retrieval requirements permit.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-062",
      "domain": "Design Cost-Optimized Architectures",
      "question": "An organization wants to allocate shared AWS expenditure using application and cost-center labels. Which feature is appropriate?",
      "options": [
        "Increase CloudTrail retention",
        "Create one IAM user per invoice",
        "Activate cost allocation tags and apply consistent tagging",
        "Add the cost center to security group names only"
      ],
      "answer": "Activate cost allocation tags and apply consistent tagging",
      "explanation": "Activated cost allocation tags support cost grouping in billing tools.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-063",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A Lambda function uses substantially more memory than required but executes frequently. Which assessment best guides optimization?",
      "options": [
        "Choose the lowest memory without measuring runtime",
        "Increase timeout to the maximum for all invocations",
        "Disable execution metrics",
        "Benchmark duration and cost at several memory settings"
      ],
      "answer": "Benchmark duration and cost at several memory settings",
      "explanation": "Memory changes CPU allocation and duration; compare actual cost and performance trade-offs.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-064",
      "domain": "Design Cost-Optimized Architectures",
      "question": "A company frequently requests large data sets from an analytics API, but responses change only once per hour. Which design can reduce repeated compute and origin traffic?",
      "options": [
        "Cache appropriate GET responses with an aligned TTL",
        "Disable all cache headers",
        "Run duplicate queries for every request",
        "Replace HTTPS with HTTP"
      ],
      "answer": "Cache appropriate GET responses with an aligned TTL",
      "explanation": "A freshness-compatible cache reduces redundant processing and data transfer.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    },
    {
      "id": "awsassoc-065",
      "domain": "Design Cost-Optimized Architectures",
      "question": "An AWS account needs alerts when projected monthly spending exceeds a defined limit. Which service supports forecast-based budget alerts?",
      "options": [
        "Amazon GuardDuty",
        "AWS Budgets",
        "AWS Config aggregator",
        "Amazon Macie"
      ],
      "answer": "AWS Budgets",
      "explanation": "Budgets can notify stakeholders based on actual or forecasted spend.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/"
      ],
      "reviewStatus": "draft",
      "examVersion": "SAA-C03"
    }
  ],
  "awssec": [
    {
      "id": "awssec-011",
      "domain": "Detection",
      "question": "A security team needs a normalized searchable store for supported security logs from several AWS accounts. Which service is designed to centralize OCSF-formatted data?",
      "options": [
        "AWS Artifact",
        "AWS Certificate Manager",
        "Amazon Security Lake",
        "Amazon Inspector"
      ],
      "answer": "Amazon Security Lake",
      "explanation": "Security Lake centralizes supported security data in a data lake using OCSF normalization.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-012",
      "domain": "Detection",
      "question": "An organization wants consolidated security findings from supported services and member accounts in a delegated security account. Which service supports this aggregation?",
      "options": [
        "AWS Backup Audit Manager",
        "Amazon Route 53 Resolver",
        "AWS Systems Manager Parameter Store",
        "AWS Security Hub CSPM"
      ],
      "answer": "AWS Security Hub CSPM",
      "explanation": "Security Hub CSPM aggregates findings and security posture information using integrated sources.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-013",
      "domain": "Detection",
      "question": "A team must detect sensitive data such as credentials or personal information in S3 objects. Which service is appropriate?",
      "options": [
        "Amazon Macie",
        "Amazon GuardDuty alone",
        "AWS Firewall Manager alone",
        "AWS CloudFormation Drift Detection"
      ],
      "answer": "Amazon Macie",
      "explanation": "Macie discovers and reports sensitive data in supported S3 objects.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-014",
      "domain": "Detection",
      "question": "A security engineer investigates unexpected outbound network traffic from an EC2 instance. Which telemetry can identify IP addresses, ports and accept/reject metadata at network interfaces?",
      "options": [
        "S3 Inventory",
        "VPC Flow Logs",
        "AWS Artifact reports",
        "IAM credential report"
      ],
      "answer": "VPC Flow Logs",
      "explanation": "Flow Logs record network flow metadata, not application payload.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-015",
      "domain": "Detection",
      "question": "A CloudTrail trail logs management events but misses object-level S3 reads needed for an investigation. What should be configured?",
      "options": [
        "Only AWS Config recording",
        "Only ELB access logs",
        "CloudTrail data events for the relevant S3 resources",
        "Only global service management events"
      ],
      "answer": "CloudTrail data events for the relevant S3 resources",
      "explanation": "S3 object-level activity is a data event and requires the corresponding event selection.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-016",
      "domain": "Detection",
      "question": "A security operations team needs to identify known vulnerable software packages in eligible EC2 and ECR resources. Which service is designed for continuous vulnerability scanning?",
      "options": [
        "AWS Shield Advanced",
        "AWS KMS",
        "Amazon Cognito",
        "Amazon Inspector"
      ],
      "answer": "Amazon Inspector",
      "explanation": "Inspector identifies supported software vulnerabilities and exposure issues.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-017",
      "domain": "Incident Response",
      "question": "A compromised EC2 instance must be isolated while preserving volatile evidence for authorized incident responders. Which first action is most appropriate when operationally safe?",
      "options": [
        "Terminate the instance and delete all volumes",
        "Rotate every unrelated account key before isolation",
        "Publish its IP address publicly",
        "Apply a quarantine security group and preserve the instance for evidence collection"
      ],
      "answer": "Apply a quarantine security group and preserve the instance for evidence collection",
      "explanation": "Isolation limits further communication while preserving opportunities for evidence acquisition.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-018",
      "domain": "Incident Response",
      "question": "An incident responder needs a durable point-in-time copy of a suspect EBS volume for analysis in a forensic account. What should the response workflow do?",
      "options": [
        "Create a snapshot and share or copy it with controlled KMS permissions",
        "Mount the live production disk on a public instance",
        "Delete the volume after reading its name",
        "Use CloudWatch metrics as the disk image"
      ],
      "answer": "Create a snapshot and share or copy it with controlled KMS permissions",
      "explanation": "Snapshots preserve block data; encrypted cross-account copies require appropriate key permissions.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-019",
      "domain": "Incident Response",
      "question": "A finding indicates unusual activity from an assumed role. Which step establishes the scope before remediation?",
      "options": [
        "Recreate the VPC regardless of findings",
        "Correlate CloudTrail role sessions, affected actions and resources with other telemetry",
        "Delete all CloudTrail trails",
        "Assume every role in the organization is compromised without evidence"
      ],
      "answer": "Correlate CloudTrail role sessions, affected actions and resources with other telemetry",
      "explanation": "Correlating session and resource activity supports evidence-based scoping.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-020",
      "domain": "Incident Response",
      "question": "A response workflow must prevent new sessions using a compromised role while addressing existing temporary sessions. Which TWO actions are appropriate?",
      "options": [
        "Change the account alias",
        "Disable GuardDuty findings",
        "Restrict the trust or assumption path",
        "Revoke or explicitly deny existing role sessions using supported IAM controls",
        "Only delete the role description"
      ],
      "answer": [
        "Restrict the trust or assumption path",
        "Revoke or explicitly deny existing role sessions using supported IAM controls"
      ],
      "explanation": "Stopping new assumptions does not automatically invalidate all existing sessions; supported revocation/deny controls address active credentials.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-021",
      "domain": "Incident Response",
      "question": "A security team wants to automatically initiate approved containment when a high-confidence finding is published. Which design decouples detection and response?",
      "options": [
        "An S3 static website serving finding details",
        "An unmanaged script with permanent root credentials",
        "A public SNS subscription for every finding",
        "EventBridge rules targeting a controlled Systems Manager Automation or Lambda workflow"
      ],
      "answer": "EventBridge rules targeting a controlled Systems Manager Automation or Lambda workflow",
      "explanation": "Event-driven automation can trigger scoped remediation with approval or guardrails.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-022",
      "domain": "Incident Response",
      "question": "A ransomware investigation confirms object deletion from a versioned S3 bucket. What should be examined before restoring?",
      "options": [
        "Delete markers and retained prior versions, plus evidence of version deletion",
        "Only the current object count",
        "Only the bucket DNS name",
        "Only the IAM account alias"
      ],
      "answer": "Delete markers and retained prior versions, plus evidence of version deletion",
      "explanation": "Versioning can preserve previous versions beneath delete markers; permanent version deletion changes recovery options.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-023",
      "domain": "Incident Response",
      "question": "An incident manager must measure readiness of a cloud incident response plan without touching production. Which method provides useful evidence?",
      "options": [
        "Disabling alerts during business hours",
        "A tabletop exercise with documented roles, triggers and evidence-handling decisions",
        "A public announcement of untested controls",
        "An increase in incident email recipients"
      ],
      "answer": "A tabletop exercise with documented roles, triggers and evidence-handling decisions",
      "explanation": "A tabletop validates coordination and assumptions without introducing production changes.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-024",
      "domain": "Incident Response",
      "question": "After containing a confirmed compromise, the security team is preparing to restore service. What is the best next step?",
      "options": [
        "Close the incident as soon as alerts stop",
        "Delete evidence after containment",
        "Remediate the identified entry path, restore trusted resources and validate them before reconnecting",
        "Restore the original compromised image without changes"
      ],
      "answer": "Remediate the identified entry path, restore trusted resources and validate them before reconnecting",
      "explanation": "Recovery must address the cause and verify restored assets before returning them to service.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-025",
      "domain": "Infrastructure Security",
      "question": "A centralized network account inspects inter-VPC traffic with AWS Network Firewall. What routing property is essential for stateful inspection?",
      "options": [
        "Only publishing public DNS records",
        "Using the same security group ID in every VPC",
        "Symmetric traversal of the appropriate firewall endpoints",
        "Randomly bypassing the firewall on return paths"
      ],
      "answer": "Symmetric traversal of the appropriate firewall endpoints",
      "explanation": "Stateful inspection needs consistent forward and return paths.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-026",
      "domain": "Infrastructure Security",
      "question": "A company wants managed WAF policies enforced on supported web resources across member accounts. Which service manages the policy centrally?",
      "options": [
        "Amazon Macie",
        "AWS Artifact",
        "AWS Backup",
        "AWS Firewall Manager"
      ],
      "answer": "AWS Firewall Manager",
      "explanation": "Firewall Manager applies supported security policies across an organization.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-027",
      "domain": "Infrastructure Security",
      "question": "A public application needs protection against application-layer HTTP floods and malicious request patterns. Which combination best addresses both?",
      "options": [
        "AWS WAF rate-based and managed rules with suitable DDoS protection",
        "A single NACL blocking all ephemeral ports",
        "IAM MFA for anonymous visitors",
        "EBS encryption alone"
      ],
      "answer": "AWS WAF rate-based and managed rules with suitable DDoS protection",
      "explanation": "WAF filters HTTP requests, while DDoS protections address relevant attack layers.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-028",
      "domain": "Infrastructure Security",
      "question": "A private API relies on an interface endpoint. Which TWO controls can restrict traffic and authorized API use where supported?",
      "options": [
        "An S3 bucket lifecycle rule",
        "An EC2 placement group",
        "Endpoint security group rules",
        "An endpoint policy scoped to required actions and resources",
        "A public route through an internet gateway"
      ],
      "answer": [
        "Endpoint security group rules",
        "An endpoint policy scoped to required actions and resources"
      ],
      "explanation": "Security groups filter endpoint connections; endpoint policies can restrict service access for supported endpoints.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-029",
      "domain": "Infrastructure Security",
      "question": "A team must reduce SSRF-related risk of unauthorized credential retrieval through EC2 metadata. Which instance setting helps?",
      "options": [
        "Publish instance metadata on a public API",
        "Store root access keys in user data",
        "Require IMDSv2 and configure metadata options appropriately",
        "Require IMDSv1 only"
      ],
      "answer": "Require IMDSv2 and configure metadata options appropriately",
      "explanation": "IMDSv2 uses session tokens and provides protections against several metadata request paths.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-030",
      "domain": "Infrastructure Security",
      "question": "A security architect requires private connectivity to a service exposed by another VPC without broad network peering. What fits?",
      "options": [
        "An internet gateway on each private subnet",
        "A public Elastic IP shared across accounts",
        "A full mesh of public VPNs without filtering",
        "AWS PrivateLink with a supported endpoint service"
      ],
      "answer": "AWS PrivateLink with a supported endpoint service",
      "explanation": "PrivateLink exposes a service privately without enabling general VPC-to-VPC routing.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-031",
      "domain": "Infrastructure Security",
      "question": "A company must block DNS queries for known malicious domains from VPC workloads. Which service directly supports managed DNS filtering?",
      "options": [
        "Route 53 Resolver DNS Firewall",
        "AWS Config managed rules alone",
        "Amazon S3 Block Public Access",
        "Amazon CloudFront invalidations"
      ],
      "answer": "Route 53 Resolver DNS Firewall",
      "explanation": "DNS Firewall filters DNS queries through Route 53 Resolver according to rules.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-032",
      "domain": "Infrastructure Security",
      "question": "A container deployment must avoid images with known critical vulnerabilities reaching production. Which control fits the CI/CD design?",
      "options": [
        "Give the build system organization administrator privileges",
        "Scan ECR images and enforce an approval or policy gate using findings",
        "Disable image scanning to speed deployments",
        "Allow only unsigned public images"
      ],
      "answer": "Scan ECR images and enforce an approval or policy gate using findings",
      "explanation": "Scanning plus deployment gates prevents known unacceptable findings from being ignored.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-033",
      "domain": "Infrastructure Security",
      "question": "A company operates AWS workloads in regulated accounts. Engineers must access EC2 shells without inbound SSH ports or public IPs. Which design fits?",
      "options": [
        "A security group allowing 0.0.0.0/0 on port 22",
        "A public S3 website endpoint",
        "Systems Manager Session Manager with scoped IAM and required connectivity",
        "A public bastion that shares one private key"
      ],
      "answer": "Systems Manager Session Manager with scoped IAM and required connectivity",
      "explanation": "Session Manager provides controlled sessions without requiring inbound SSH; agents and permissions are necessary.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-034",
      "domain": "Infrastructure Security",
      "question": "A team must protect a generative AI application from unsafe prompts and unwanted sensitive output. Which additional application-level control is appropriate?",
      "options": [
        "Grant the model unrestricted administrator access",
        "Disable application authorization because a model is used",
        "Rely exclusively on disk encryption",
        "Configure Bedrock Guardrails for supported model interactions and test residual risk"
      ],
      "answer": "Configure Bedrock Guardrails for supported model interactions and test residual risk",
      "explanation": "Guardrails can filter configured content and sensitive information; they complement rather than replace application security.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-035",
      "domain": "Infrastructure Security",
      "question": "A workload must allow inbound web traffic but reject one known abusive source IP before security-group evaluation at the subnet boundary. Which control can explicitly deny an IP at that boundary?",
      "options": [
        "A network ACL with an appropriately ordered deny rule",
        "A security group explicit deny statement",
        "An IAM role trust policy",
        "A KMS grant"
      ],
      "answer": "A network ACL with an appropriately ordered deny rule",
      "explanation": "Network ACLs support ordered allow and deny rules; security groups are allow-only.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-036",
      "domain": "Identity and Access Management",
      "question": "An IAM identity policy allows s3:DeleteObject, but an applicable SCP explicitly denies it. What is the effective result?",
      "options": [
        "The request is denied",
        "The identity policy overrides the SCP",
        "The request is allowed if MFA is used",
        "The request is automatically evaluated as root"
      ],
      "answer": "The request is denied",
      "explanation": "An applicable explicit deny takes precedence over an allow.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-037",
      "domain": "Identity and Access Management",
      "question": "A company delegates IAM role creation to developers but needs to prevent those roles from exceeding defined permissions. Which control is appropriate?",
      "options": [
        "Give developers unrestricted iam:PassRole",
        "Require an IAM permissions boundary and constrain changes to it",
        "Attach a single security group to every role",
        "Use IAM group names as the permission limit"
      ],
      "answer": "Require an IAM permissions boundary and constrain changes to it",
      "explanation": "A boundary limits maximum identity-based permissions; controls must also prevent bypass or removal.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-038",
      "domain": "Identity and Access Management",
      "question": "A third-party SaaS vendor assumes a role for several customers. Which trust policy condition helps prevent confused-deputy access?",
      "options": [
        "s3:prefix on the trust policy",
        "ec2:InstanceType on every role",
        "sts:ExternalId with a tenant-specific value",
        "aws:CurrentTime set to midnight"
      ],
      "answer": "sts:ExternalId with a tenant-specific value",
      "explanation": "A vendor-controlled unique external ID helps bind assumption to the intended customer.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-039",
      "domain": "Identity and Access Management",
      "question": "A CI service must deploy CloudFormation stacks using a specific deployment role. Which permission must be tightly scoped to prevent role-passing escalation?",
      "options": [
        "iam:ListUsers only",
        "sts:GetCallerIdentity only",
        "ec2:DescribeRegions only",
        "iam:PassRole for the intended role and service"
      ],
      "answer": "iam:PassRole for the intended role and service",
      "explanation": "PassRole permits a principal to provide a role to a service; scope it to intended roles and services.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-040",
      "domain": "Identity and Access Management",
      "question": "A team needs to identify S3 buckets and IAM roles accessible outside its zone of trust. Which service analyzes resource policies for external access?",
      "options": [
        "IAM Access Analyzer",
        "AWS Budgets",
        "AWS Config conformance pack alone",
        "AWS Systems Manager Inventory"
      ],
      "answer": "IAM Access Analyzer",
      "explanation": "Access Analyzer identifies supported resources whose policies allow access outside the configured trust zone.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-041",
      "domain": "Identity and Access Management",
      "question": "An account has an unused root access key. Which remediation is recommended?",
      "options": [
        "Attach a permissions boundary to the root user",
        "Delete the root access key and secure root access with MFA",
        "Store the key in every CI job",
        "Rotate the key and share it with developers"
      ],
      "answer": "Delete the root access key and secure root access with MFA",
      "explanation": "Routine use of root keys is unnecessary and high risk; root is not an ordinary IAM identity with a boundary.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-042",
      "domain": "Identity and Access Management",
      "question": "A workload running outside AWS needs temporary credentials using an X.509 certificate from a trusted PKI. Which service is designed for this?",
      "options": [
        "AWS WAF",
        "A manually generated permanent root key",
        "IAM Roles Anywhere",
        "Amazon Cognito unauthenticated identities only"
      ],
      "answer": "IAM Roles Anywhere",
      "explanation": "Roles Anywhere uses trusted certificates to obtain temporary role credentials.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-043",
      "domain": "Identity and Access Management",
      "question": "A team uses EKS Pods that need permissions to one AWS resource. Which option avoids granting the whole worker node unnecessary access?",
      "options": [
        "Attach administrator access to all node roles",
        "Bake IAM keys into every image",
        "Use a public API without authorization",
        "EKS Pod Identity or IAM roles for service accounts with scoped permissions"
      ],
      "answer": "EKS Pod Identity or IAM roles for service accounts with scoped permissions",
      "explanation": "Pod-level role mechanisms isolate AWS permissions by workload.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-044",
      "domain": "Identity and Access Management",
      "question": "A developer needs access to resources matching their project tag, without a separate policy for each project. Which mechanism supports this?",
      "options": [
        "Attribute-based access control using principal and resource tags",
        "A security group named after the project",
        "A public ACL on all project resources",
        "A Route 53 private hosted zone"
      ],
      "answer": "Attribute-based access control using principal and resource tags",
      "explanation": "ABAC conditions compare attributes such as tags for supported actions and services.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-045",
      "domain": "Identity and Access Management",
      "question": "An IAM engineer wants to reduce an application's permissions based on its observed AWS activity. Which tool can generate a starting policy from CloudTrail activity?",
      "options": [
        "Amazon Macie discovery jobs",
        "IAM Access Analyzer policy generation",
        "AWS Artifact agreements",
        "AWS Shield dashboard"
      ],
      "answer": "IAM Access Analyzer policy generation",
      "explanation": "Access Analyzer can generate a policy template from observed activity; review it for required but infrequent operations.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-046",
      "domain": "Data Protection",
      "question": "A customer managed KMS key is disabled accidentally. What is the likely consequence for services that need to call KMS to decrypt protected data?",
      "options": [
        "KMS decrypt requests are redirected to any available key",
        "New decrypt operations using the disabled key fail until it is enabled",
        "All ciphertext is instantly permanently deleted",
        "The key automatically becomes AWS managed"
      ],
      "answer": "New decrypt operations using the disabled key fail until it is enabled",
      "explanation": "Disabling prevents cryptographic use until re-enabled; it is different from deletion.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-047",
      "domain": "Data Protection",
      "question": "A central security account owns a KMS key used by a workload in another account. Which TWO policy layers generally need to permit cross-account use?",
      "options": [
        "A public bucket ACL",
        "A VPC flow log",
        "A Route 53 alias",
        "The key policy in the owning account",
        "An IAM permission policy in the consuming account"
      ],
      "answer": [
        "The key policy in the owning account",
        "An IAM permission policy in the consuming account"
      ],
      "explanation": "Cross-account key use requires authorization from the owning key policy and consuming identity side, subject to applicable constraints.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-048",
      "domain": "Data Protection",
      "question": "A company needs to prevent deletion or shortening of retention on specified S3 object versions, even by account administrators during retention. Which mode fits?",
      "options": [
        "S3 Object Lock governance mode with unrestricted bypass",
        "S3 Intelligent-Tiering",
        "S3 Transfer Acceleration",
        "S3 Object Lock compliance mode"
      ],
      "answer": "S3 Object Lock compliance mode",
      "explanation": "Compliance mode prevents protected versions from being deleted or retention shortened during the retention period.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-049",
      "domain": "Data Protection",
      "question": "A regulated organization imports its own key material into KMS. What must it account for?",
      "options": [
        "Availability and expiration of the imported material and documented recovery procedures",
        "KMS always recreates the original imported material from nothing",
        "Imported keys can never become unavailable",
        "Imported material eliminates key policy requirements"
      ],
      "answer": "Availability and expiration of the imported material and documented recovery procedures",
      "explanation": "Imported material can expire or be deleted and must be managed by the customer.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-050",
      "domain": "Data Protection",
      "question": "A workload writes log records containing sensitive identifiers. Analysts need masked views while authorized investigators can unmask when required. Which feature fits?",
      "options": [
        "Disabling logging entirely",
        "CloudWatch Logs data protection policies with restricted unmask permission",
        "A public CloudWatch dashboard",
        "An IAM role with unrestricted logs:* for all analysts"
      ],
      "answer": "CloudWatch Logs data protection policies with restricted unmask permission",
      "explanation": "Data protection policies can mask supported sensitive data while restricting unmask operations.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-051",
      "domain": "Data Protection",
      "question": "A service encrypts a large local file using envelope encryption. Which pattern is appropriate?",
      "options": [
        "Store the plaintext data key in a public bucket",
        "Reuse a root password as the encryption key",
        "Generate a data key, encrypt locally, and retain the encrypted data key with ciphertext",
        "Send the entire large file as one KMS Encrypt request"
      ],
      "answer": "Generate a data key, encrypt locally, and retain the encrypted data key with ciphertext",
      "explanation": "Envelope encryption uses a data key for bulk encryption and KMS to protect that key.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-052",
      "domain": "Data Protection",
      "question": "A team needs an independently operated HSM cluster with direct control of cryptographic users and keys. Which AWS service fits?",
      "options": [
        "Amazon Macie",
        "AWS Certificate Manager public certificates alone",
        "AWS Secrets Manager rotation only",
        "AWS CloudHSM"
      ],
      "answer": "AWS CloudHSM",
      "explanation": "CloudHSM provides dedicated HSMs and customer-managed cryptographic users.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-053",
      "domain": "Data Protection",
      "question": "A replicated S3 object encrypted using SSE-KMS must use an approved destination key in another Region. What is needed?",
      "options": [
        "Configure replication for KMS-encrypted objects and allow use of the appropriate source and destination keys",
        "Assume default replication always copies all SSE-KMS objects without configuration",
        "Set the destination key to the source Region ARN regardless of Region",
        "Disable encryption before every copy"
      ],
      "answer": "Configure replication for KMS-encrypted objects and allow use of the appropriate source and destination keys",
      "explanation": "Replication of SSE-KMS data requires explicit configuration and appropriate KMS permissions.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-054",
      "domain": "Data Protection",
      "question": "A company uses an ALB to terminate public TLS but policy also requires encrypted transport from the ALB to its application targets. Which target group protocol fits?",
      "options": [
        "UDP",
        "HTTPS",
        "HTTP without TLS",
        "Plain TCP with no application encryption"
      ],
      "answer": "HTTPS",
      "explanation": "An HTTPS target group encrypts the load balancer-to-target connection; certificate validation requirements must be assessed separately.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-055",
      "domain": "Data Protection",
      "question": "An organization wants centrally enforced immutable backups in supported AWS Backup vaults. Which feature is intended for retention protection?",
      "options": [
        "S3 Transfer Acceleration",
        "IAM Access Analyzer external findings",
        "AWS Backup Vault Lock",
        "AWS Backup selection tags alone"
      ],
      "answer": "AWS Backup Vault Lock",
      "explanation": "Vault Lock protects recovery point retention according to its configured mode and settings.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-056",
      "domain": "Data Protection",
      "question": "A team uses encryption context to bind KMS decrypt operations to a tenant identifier. What property should the application rely on?",
      "options": [
        "The context is always secret and should contain plaintext passwords",
        "Context replaces IAM authorization",
        "Any context can decrypt the ciphertext",
        "The same encryption context must be supplied for successful decryption of supported symmetric ciphertext"
      ],
      "answer": "The same encryption context must be supplied for successful decryption of supported symmetric ciphertext",
      "explanation": "Encryption context is authenticated additional data, not confidential data, and can be required in authorization conditions.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-057",
      "domain": "Security Foundations and Governance",
      "question": "A company must enforce a baseline across many new AWS accounts with standardized account provisioning and controls. Which service is designed for this?",
      "options": [
        "Amazon EC2 Auto Scaling",
        "Amazon Cognito",
        "AWS Glue",
        "AWS Control Tower"
      ],
      "answer": "AWS Control Tower",
      "explanation": "Control Tower supports landing-zone setup, account provisioning and governance controls.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-058",
      "domain": "Security Foundations and Governance",
      "question": "An audit team needs downloadable AWS compliance reports for evaluating provider controls. Which resource is appropriate?",
      "options": [
        "AWS Artifact",
        "AWS WAF sampled requests",
        "Amazon Inspector findings only",
        "CloudTrail LookupEvents only"
      ],
      "answer": "AWS Artifact",
      "explanation": "Artifact provides access to AWS compliance reports and agreements.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-059",
      "domain": "Security Foundations and Governance",
      "question": "A company wants to evaluate whether account resources satisfy a defined collection of AWS Config rules and remediation actions. Which feature supports reusable packaging?",
      "options": [
        "A CloudFront cache policy",
        "AWS Config conformance packs",
        "An EC2 launch template",
        "A VPC endpoint service"
      ],
      "answer": "AWS Config conformance packs",
      "explanation": "Conformance packs group Config rules and supported remediation configurations.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-060",
      "domain": "Security Foundations and Governance",
      "question": "A security organization must ensure incident findings and logs are owned separately from workload administration. Which account design best supports separation of duties?",
      "options": [
        "Use one shared root user across every account",
        "Store evidence only on each application instance",
        "Dedicated security tooling and log archive accounts with restricted cross-account access",
        "Give workload administrators unrestricted access to every log and finding"
      ],
      "answer": "Dedicated security tooling and log archive accounts with restricted cross-account access",
      "explanation": "Dedicated accounts and controlled access separate security oversight and evidence from workloads.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-061",
      "domain": "Security Foundations and Governance",
      "question": "An auditor requests evidence that AWS customer-managed security controls operated over a period. Which service helps collect and organize evidence against assessment controls?",
      "options": [
        "Amazon CloudFront",
        "AWS Transfer Family",
        "AWS Global Accelerator",
        "AWS Audit Manager"
      ],
      "answer": "AWS Audit Manager",
      "explanation": "Audit Manager gathers evidence from supported sources and structures it for assessments; it does not certify compliance itself.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-062",
      "domain": "Security Foundations and Governance",
      "question": "A team is moving from EC2-hosted databases to managed RDS. Which responsibility remains with the customer?",
      "options": [
        "Managing database access, data classification and customer-controlled configuration",
        "Physical security of AWS data centers",
        "Patching underlying AWS-owned storage hardware",
        "Maintaining the AWS hypervisor"
      ],
      "answer": "Managing database access, data classification and customer-controlled configuration",
      "explanation": "The shared responsibility model leaves customer data and access responsibilities with the customer even for managed services.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-063",
      "domain": "Security Foundations and Governance",
      "question": "A new account must have GuardDuty enabled without relying on each application owner. Which organizational configuration helps?",
      "options": [
        "Turn off Organizations trusted access permanently",
        "Configure delegated GuardDuty administration and automatic member enablement for desired Regions",
        "Send application owners a spreadsheet without enforcement",
        "Create one finding suppression rule in an unrelated account"
      ],
      "answer": "Configure delegated GuardDuty administration and automatic member enablement for desired Regions",
      "explanation": "Delegated administration and auto-enable settings centrally manage eligible member coverage.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-064",
      "domain": "Security Foundations and Governance",
      "question": "A security architect reviews a planned workload and needs a structured assessment against AWS architectural security best practices. Which tool provides a review framework?",
      "options": [
        "AWS Cost Explorer only",
        "Amazon Route 53 health checks",
        "AWS Well-Architected Tool using the Security pillar",
        "Amazon S3 Inventory alone"
      ],
      "answer": "AWS Well-Architected Tool using the Security pillar",
      "explanation": "Well-Architected reviews identify risks and improvement opportunities against documented best practices.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    },
    {
      "id": "awssec-065",
      "domain": "Security Foundations and Governance",
      "question": "An organization needs an enforceable security exception for a legacy workload with a known deviation. Which governance process is most appropriate?",
      "options": [
        "Permanently suppress every finding for the account without approval",
        "Delete the relevant policy for all accounts",
        "Treat a passed cost budget as security approval",
        "Document the risk owner, compensating controls, expiration and review requirements"
      ],
      "answer": "Document the risk owner, compensating controls, expiration and review requirements",
      "explanation": "Risk exceptions require accountable approval and ongoing review, not silent permanent suppression.",
      "origin": "original draft",
      "references": [
        "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html"
      ],
      "reviewStatus": "draft",
      "examVersion": "SCS-C03"
    }
  ]
};
for(const [id,items] of Object.entries(additions)){const bank=window.BANKS[id]; for(let i=0;i<mapping[id].length;i++){if(bank[i].id!==id+'-'+String(i+1).padStart(3,'0'))throw Error('Unexpected base bank '+id);bank[i].domain=domains[id][mapping[id][i]];}bank.push(...items);}
})();
