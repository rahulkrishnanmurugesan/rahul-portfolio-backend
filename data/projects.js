/**
 * Project data served by GET /api/projects
 * Matches the projects displayed in the React frontend.
 */
const projects = [
  {
    id: 1,
    title: 'AWS Cloud Infrastructure',
    tags: ['AWS'],
    tech: ['EC2', 'VPC', 'S3', 'ALB', 'CloudWatch', 'IAM'],
    description:
      'Designed and deployed a multi-tier AWS environment with public/private subnet VPC, EC2 instances behind an Application Load Balancer, S3 for static assets, and CloudWatch for operational visibility.',
    points: [
      'EC2 instance provisioning with security groups',
      'VPC with public and private subnet configuration',
      'Application Load Balancer setup and health checks',
      'S3 bucket with lifecycle policies and versioning',
      'CloudWatch dashboards and metric alarms',
    ],
    github: 'https://github.com/',
  },
  {
    id: 2,
    title: 'Jenkins CI/CD Pipeline',
    tags: ['CI/CD', 'AWS'],
    tech: ['Jenkins', 'GitHub', 'Docker', 'DockerHub', 'Shell'],
    description:
      'Built a complete Jenkins pipeline triggered on GitHub push events that compiles the application, builds a Docker image, publishes it to DockerHub and deploys the container to the target server.',
    points: [
      'GitHub webhook integration for automatic triggers',
      'Automated application build and test stages',
      'Docker image creation with versioned tags',
      'DockerHub image publish and registry management',
      'Automated container deployment with rollback support',
    ],
    github: 'https://github.com/',
  },
  {
    id: 3,
    title: 'Kubernetes Application Deployment',
    tags: ['Kubernetes', 'AWS'],
    tech: ['Kubernetes', 'Amazon EKS', 'kubectl', 'Helm', 'Docker'],
    description:
      'Managed a production Kubernetes cluster on Amazon EKS — deploying microservices with Deployments and Services, managing application configuration via ConfigMaps and Secrets, and implementing horizontal scaling.',
    points: [
      'Kubernetes cluster setup and node management',
      'Deployment and Service manifest configuration',
      'ConfigMaps and Secrets for environment management',
      'Horizontal Pod Autoscaler configuration',
      'Troubleshooting pod failures and resource constraints',
    ],
    github: 'https://github.com/',
  },
  {
    id: 4,
    title: 'Linux Server Administration',
    tags: ['Linux'],
    tech: ['Ubuntu', 'Nginx', 'Apache', 'SSL', 'Bash'],
    description:
      "Configured and hardened Ubuntu servers hosting production web applications — managing Nginx and Apache, automating SSL certificate renewal with Let's Encrypt, and setting up security monitoring.",
    points: [
      'Ubuntu server initial configuration and hardening',
      'Nginx and Apache virtual host management',
      "Let's Encrypt SSL certificate setup and auto-renewal",
      'Automated security updates and patch management',
      'Server performance monitoring and log analysis',
    ],
    github: 'https://github.com/',
  },
  {
    id: 5,
    title: 'Infrastructure Automation',
    tags: ['Terraform', 'AWS'],
    tech: ['Terraform', 'Ansible', 'AWS', 'Bash'],
    description:
      'Automated end-to-end infrastructure provisioning using Terraform for AWS resource creation and Ansible for configuration management.',
    points: [
      'Terraform modules for VPC, EC2 and RDS provisioning',
      'Ansible playbooks for application and middleware setup',
      'State management with Terraform remote backend on S3',
      'Variable-driven environments (dev / staging / prod)',
      'Idempotent configuration runs with Ansible handlers',
    ],
    github: 'https://github.com/',
  },
];

module.exports = projects;
