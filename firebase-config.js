// =====================================================
// 아래 firebaseConfig 안의 내용을 본인 Firebase 설정으로 교체하세요!
// (Firebase Console → 프로젝트 설정 → 웹앱 → firebaseConfig 복사)
// =====================================================
const firebaseConfig = {
    apiKey: "여기에_붙여넣기",
    authDomain: "여기에_붙여넣기",
    projectId: "여기에_붙여넣기",
    storageBucket: "여기에_붙여넣기",
    messagingSenderId: "여기에_붙여넣기",
    appId: "여기에_붙여넣기"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
