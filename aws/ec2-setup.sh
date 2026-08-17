#!/usr/bin/env bash
# AWS EC2 Provisioning Script for Logistics & Delivery Tracking Microservices
set -e

echo "=== Updating System Packages ==="
sudo dnf update -y || sudo apt-get update -y

echo "=== Installing Docker & Docker Compose ==="
if command -v dnf &> /dev/null; then
    sudo dnf install -y docker git
    sudo systemctl enable --now docker
    sudo usermod -aG docker ec2-user
    # Install Docker Compose Plugin
    sudo mkdir -p /usr/local/lib/docker/cli-plugins
    sudo curl -SL https://github.com/docker/compose/releases/download/v2.27.0/docker-compose-linux-x86_64 -o /usr/local/lib/docker/cli-plugins/docker-compose
    sudo chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
else
    sudo apt-get install -y docker.io docker-compose-plugin git
    sudo systemctl enable --now docker
    sudo usermod -aG docker ubuntu
fi

echo "=== Installing Java 21 (Amazon Corretto) & Maven ==="
if command -v dnf &> /dev/null; then
    sudo dnf install -y java-21-amazon-corretto-devel maven
else
    sudo apt-get install -y openjdk-21-jdk maven
fi

echo "=== Cloning Repository & Launching Stack ==="
# git clone https://github.com/krushannagori/logistics-delivery-tracking-system.git /opt/logistics
# cd /opt/logistics
# docker compose up -d --build

echo "=== EC2 Setup Complete ==="
