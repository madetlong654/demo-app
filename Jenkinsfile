pipeline {
  agent any
  environment {
    IMAGE = 'longmadet/demo-app'
    MANIFEST_REPO = 'github.com/madetlong654/app-manifests.git'
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Build image') {
      steps {
        script {
          env.TAG = sh(returnStdout: true, script: 'git rev-parse --short HEAD').trim()
        }
        sh 'docker build -t $IMAGE:$TAG .'
      }
    }
    stage('Push image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-cred', usernameVariable: 'DU', passwordVariable: 'DP')]) {
          sh 'echo $DP | docker login -u $DU --password-stdin'
          sh 'docker push $IMAGE:$TAG'
        }
      }
    }
    stage('Update manifests') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'github-cred', usernameVariable: 'GU', passwordVariable: 'GP')]) {
          sh '''
            rm -rf manifests
            git clone https://$GU:$GP@$MANIFEST_REPO manifests
            cd manifests
            sed -i "s|image: .*|image: $IMAGE:$TAG|" deployment.yaml
            git config user.email "jenkins@local"
            git config user.name "jenkins"
            git commit -am "deploy $TAG"
            git push
          '''
        }
      }
    }
  }
  post {
    always { sh 'rm -rf manifests' }
  }
}
