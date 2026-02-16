# 🚀 Blue-Green Deployment using Docker, Nginx & AWS EC2

##  Project Overview

This project demonstrates a **zero-downtime deployment strategy** using the **Blue-Green Deployment model**.

A Dockerized application is deployed on two identical environments (Blue & Green), and traffic is routed using an **Nginx reverse proxy** running on a separate EC2 instance.

This setup ensures:

- High availability
- Instant rollback
- No service interruption during new releases

---

##  Project Goals

- Implement Blue-Green deployment in a real cloud environment
- Achieve zero-downtime application updates
- Use Nginx as a reverse proxy for traffic switching
- Deploy a containerized application on AWS EC2
- Demonstrate production-style release strategy

---

##  Architecture
User → Nginx Load Balancer → Blue / Green Environment → Docker Container


### Infrastructure

| Server | Purpose |
|--------|---------|
Load Balancer | Public entry point (Nginx reverse proxy) |
Blue | Live application environment |
Green | New version deployment |

---

## ⚙️ Tech Stack

- AWS EC2 (Free Tier)
- Docker
- Nginx
- Ubuntu Linux
- Docker Hub

---

## 📦 Application Source

The application used in this project is sourced from the official Docker tutorial and is used as a **sample workload** to demonstrate the deployment strategy.

🔗 Original Repository:  
https://github.com/docker/getting-started-app

This project focuses on **DevOps implementation and infrastructure setup**.  
All containerization, deployment, load balancing, and traffic switching were implemented by me.

---

## 🌐 EC2 Setup

Created **3 EC2 instances**:

- Nginx Load Balancer
- Blue Environment
- Green Environment

<img width="1325" height="428" alt="image" src="https://github.com/user-attachments/assets/bfd77245-96fb-441c-9e36-e1937e07e3f0" />

<img width="864" height="462" alt="image" src="https://github.com/user-attachments/assets/2cc340d4-4fab-4b79-aa9f-b4653427b6bb" />

---

## 🔐 Security Group Configuration

### Load Balancer

- SSH (22) → My IP
- HTTP (80) → 0.0.0.0/0

### Blue & Green

- SSH (22) → My IP
- HTTP (80) → Load Balancer Security Group

---

## 🐳 Docker Installation

```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker ubuntu
exit

Run Blue Environment
docker run -d -p 80:3000 palakk1234/todo-app:blue
Run Green Environment
docker run -d -p 80:3000 <dockerhub-username>/todo-app:green

Nginx Load Balancer Setup

Install Nginx:

sudo apt update
sudo apt install nginx -y

Update configuration:

server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://<BLUE_PRIVATE_IP>:80;
    }
}

Restart Nginx:

sudo systemctl restart nginx

Zero-Downtime Traffic Switching
Switch to Green
proxy_pass http://<GREEN_PRIVATE_IP>:80;
sudo systemctl reload nginx

Errors Faced & Resolutions
Docker permission denied

Error

permission denied while connecting to Docker daemon socket

Solution

sudo usermod -aG docker ubuntu
exit

Key Learnings

Blue-Green deployment strategy

Zero-downtime release process

Nginx reverse proxy

Dockerized workload deployment

AWS networking and security groups

Production-style infrastructure design
