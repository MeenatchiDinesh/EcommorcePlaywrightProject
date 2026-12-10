pipeline {
    agent any

    environment {
        PATH = "/usr/local/bin:${env.PATH}"
    }

    stages {

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
                sh 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    def status = bat(
                        script: 'npx playwright test',
                        returnStatus: true
                    )

                    env.PLAYWRIGHT_EXIT_CODE = "${status}"

                    if (status != 0) {
                        echo 'Playwright tests failed. Continuing to generate reports...'
                    }
                }
            }
        }
    }

    post {

        always {
            echo 'Generating HTML reports...'

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                alwaysLinkToLastBuild: true,
                keepAll: true,
                allowMissing: true,
                linkRelative: false
            ])

            script {
                if (env.PLAYWRIGHT_EXIT_CODE != null &&
                    env.PLAYWRIGHT_EXIT_CODE != '0') {

                    currentBuild.result = 'FAILURE'
                }
            }
        }
    }
}