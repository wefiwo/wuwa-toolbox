// Firebase 網頁應用程式設定（獨立版 Google 登入用）
// 到 Firebase 主控台 →「專案設定」→「一般」→「你的應用程式」→ 網頁應用程式 →「SDK 設定和配置」選「設定」，
// 把裡面的 firebaseConfig 六個值貼到下面。這些值本來就會出現在網頁裡，不是密碼；
// 資料能不能被讀寫由 firestore.rules（只允許本人）決定。
// 留空時，網站照常以本機模式運作，資料管理裡會顯示「Google 登入尚未設定」。
window.WUWA_FIREBASE_CONFIG = {
  apiKey: "AIzaSyC-EmAY-3-SWpKzoyUezLVYDhbMJX2Qgbc",
  authDomain: "wuwa-toolbox.firebaseapp.com",
  projectId: "wuwa-toolbox",
  storageBucket: "wuwa-toolbox.firebasestorage.app",
  messagingSenderId: "399651092777",
  appId: "1:399651092777:web:8be499953a2f8925d19f38"
};
