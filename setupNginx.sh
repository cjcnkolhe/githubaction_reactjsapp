#!/bin/bash

set -e

# Update Ubuntu packages
sudo apt update

# Install Nginx
sudo apt install nginx -y

# Create website directory
sudo mkdir -p /var/www/react-app

# Set permissions
sudo chown -R ubuntu:www-data /var/www/react-app

# Create Nginx configuration
sudo tee /etc/nginx/sites-available/react-app > /dev/null <<'NGINX'
server {
    listen 80;
    root /var/www/react-app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
NGINX

# Enable React website
sudo ln -sfn /etc/nginx/sites-available/react-app /etc/nginx/sites-enabled/react-app

# Remove default website
sudo rm -f /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Enable and restart Nginx
sudo systemctl enable nginx
sudo systemctl restart nginx

echo "Nginx setup completed successfully!"
