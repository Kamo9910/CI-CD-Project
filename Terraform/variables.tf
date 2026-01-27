variable "region" {
  default = "us-east-1"
}

variable "app-name" {
  default = "weather-app"
}

variable "cluster-name" {
  default = "weather-cluster"
}

variable "task-family" {
  default = "weather-task-family"
}

variable "container-definitions-file" {
  default = "container-definitions.json"
}

variable "ecs-service-name" {
  default = "weather-app-service"
}

variable "container_port" {
  default = 3000
}

variable "cpu" {
  default = "256"
}

variable "memory" {
  default = "512"
}