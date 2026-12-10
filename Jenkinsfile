pipeline {
  agent any

  tools {
    git 'Default'
    nodejs 'NodeJS'
  }

  options { timestamps() }

  environment {
    NODE_ENV = 'test'
    CI = '1'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        powershell 'npm ci'
      }
    }

    stage('Install Playwright Browsers & Dependencies') {
      steps {
        powershell 'npx playwright install --with-deps'
        powershell 'Copy-Item .env.example .env -ErrorAction SilentlyContinue'
      }
    }

    stage('Run Playwright Tests') {
      steps {
        powershell 'npx playwright test'
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**,allure-results/**,test-results/**', allowEmptyArchive: true
      junit testResults: 'results/junit.xml', allowEmptyResults: true
      allure includeProperties: false, commandline: 'allure', results: [[path: 'allure-results']]

      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
  
    }

    success {
      powershell 'Remove-Item -Recurse -Force allure-results -ErrorAction SilentlyContinue'
    }
  }
}