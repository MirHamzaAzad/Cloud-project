pipeline {
    agent any

    environment {
        DOCKER_REPO = 'mirhamzaazad17/cloud-frontend'
        IMAGE_TAG   = "build-${env.BUILD_NUMBER}"
        APP_NAME    = 'cloud-frontend'
        DEPLOY_PORT = '3000'
    }

    triggers {
        pollSCM('* * * * *')
        githubPush()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install & Automated Tests') {
            steps {
                sh 'npm ci'
                sh 'npm test'
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'test-results/junit.xml'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                sh """
                    docker build -t ${DOCKER_REPO}:${IMAGE_TAG} -t ${DOCKER_REPO}:latest .
                """
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push "$DOCKER_REPO:$IMAGE_TAG"
                        docker push "$DOCKER_REPO:latest"
                    '''
                }
            }
        }

        stage('Deploy Container') {
            steps {
                sh """
                    docker stop ${APP_NAME} || true
                    docker rm ${APP_NAME} || true
                    docker run -d --name ${APP_NAME} --restart unless-stopped \
                      -p ${DEPLOY_PORT}:80 ${DOCKER_REPO}:${IMAGE_TAG}
                    docker ps --filter "name=${APP_NAME}"
                """
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
        success {
            echo "Pipeline succeeded! Live app updated on http://localhost:${DEPLOY_PORT}"
        }
        failure {
            echo 'Pipeline failed! Quality gate halted build, push, and deployment.'
        }
    }
}
