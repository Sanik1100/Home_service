# GharBata – Monitoring and Alerting

## 1. Overview

Amazon CloudWatch is used to monitor the GharBata EC2 instance, Docker containers and application health.

CloudWatch dashboards provide visibility into system performance, while CloudWatch alarms detect abnormal conditions and Amazon SNS sends email notifications.

## 2. EC2 Monitoring

The CloudWatch Agent is installed on the EC2 instance to collect system-level metrics.

The monitored metrics include:

- CPU usage (idle, user and system).
- Memory utilization.
- Disk utilization.
- Swap utilization.

These metrics are published to the custom CloudWatch namespace:

`GharBata/EC2`

## 3. Docker Container Monitoring

A custom Python monitoring script uses Boto3 to collect Docker container metrics.

The script monitors:

- Backend container CPU utilization.
- Backend container memory utilization.
- Frontend container CPU utilization.
- Frontend container memory utilization.
- Caddy container CPU utilization.
- Caddy container memory utilization.

These metrics are published to:

`GharBata/Docker`

A systemd service and timer execute the monitoring script every 60 seconds.

## 4. Application Health Monitoring

The backend exposes a `/health` endpoint.

The endpoint checks:

- Application health.
- MongoDB connection status.

A custom Python health-check script periodically requests the application health endpoint.

It publishes the `ApplicationHealth` metric to:

`GharBata/Health`

A value of `1` indicates that the application is healthy and the database is connected.

The health-check script is executed every 60 seconds using systemd.

## 5. CloudWatch Dashboard

A CloudWatch dashboard named `GharBata-Monitoring` provides a centralized view of the application and infrastructure.

The dashboard includes six monitoring widgets:

1. EC2 CPU utilization.
2. EC2 memory utilization.
3. EC2 disk utilization.
4. Docker container CPU utilization.
5. Docker container memory utilization.
6. Application health.

## 6. CloudWatch Alarms

CloudWatch alarms monitor infrastructure, container performance and application health.

The configured alarms cover:

- High EC2 CPU utilization.
- High EC2 memory utilization.
- High backend CPU and memory utilization.
- High frontend CPU and memory utilization.
- High Caddy CPU and memory utilization.
- Unhealthy application status.

The alarms help identify performance problems and application availability issues.

## 7. Email Notifications with SNS

Amazon Simple Notification Service (SNS) is used to deliver CloudWatch alarm notifications through email.

The SNS topic is:

`GharBata-CloudWatch-Alerts`

CloudWatch alarms publish notifications to the SNS topic, which delivers email alerts to its confirmed subscribers.

## 8. Monitoring Architecture Summary

The monitoring workflow is:

1. CloudWatch Agent collects EC2 system metrics.
2. A custom Python script collects Docker container metrics.
3. A health-check script monitors application and database health.
4. Metrics are published to CloudWatch.
5. CloudWatch dashboards display the collected metrics.
6. CloudWatch alarms evaluate configured thresholds.
7. SNS delivers email notifications when alarms trigger.

## 9. Result

The monitoring implementation provides visibility into EC2 resources, Docker containers and application availability.

CloudWatch dashboards, alarms and SNS notifications help identify operational issues before they become prolonged service disruptions.
