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

      emailext(
        subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
        body: """
          <h2>Playwright Test Execution Report</h2>
          <p><b>Job:</b> ${env.JOB_NAME}</p>
          <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
          <p><b>Status:</b> ${currentBuild.currentResult}</p>
          <p>
            <a href="${env.BUILD_URL}">Open Jenkins Build</a> |
            <a href="${env.BUILD_URL}Playwright_20HTML_20Report">Open Playwright HTML Report</a>
          </p>
        """,
        to: "amrutaraskonda2@gmail.com",
        mimeType: "text/html"
      )
    }

    success {
      powershell 'Remove-Item -Recurse -Force allure-results -ErrorAction SilentlyContinue'
    }
  }
}