import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { ref, onValue } from 'firebase/database';
import { database } from '../config/firebase';

const Login = () => {
  const [qrToken, setQrToken] = useState('');
  const [status, setStatus] = useState('Đang khởi tạo mã QR...');
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Sinh mã phiên ngẫu nhiên (Thực tế sau này sẽ gọi API của Tiến để lấy)
    const token = "QR_" + Math.floor(Math.random() * 1000000);
    setQrToken(token);
    setStatus('Sử dụng ứng dụng VNeID để quét mã QR');

    // 2. Lắng nghe Firebase Realtime Database
    const sessionRef = ref(database, `qr_sessions/${token}`);
    
    const unsubscribe = onValue(sessionRef, (snapshot) => {
      const data = snapshot.val();
      
      // Khi Tiến (BE) hoặc Firebase nhận được tín hiệu quét thành công từ Yến (App)
      if (data && data.status === "SUCCESS") {
        setIsSuccess(true);
        setStatus('Quét thành công! Đang tải dữ liệu Đất đai...');
        
        // Lưu UID công dân vào LocalStorage
        localStorage.setItem('user_uid', data.firebase_uid);
        
        // Chờ 1.5 giây để hiệu ứng mượt mà rồi chuyển trang
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      }
    });

    // Dọn dẹp listener khi rời khỏi trang
    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="container mt-5 text-center">
      <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '400px', borderRadius: '12px' }}>
        <h3 className="mb-4 text-danger fw-bold">CỔNG DỊCH VỤ CÔNG</h3>
        <p className="text-muted">Đăng nhập Hệ thống Quản lý Đất đai</p>
        
        <div className={`d-flex justify-content-center my-3 ${isSuccess ? 'opacity-25' : ''}`} style={{ transition: 'opacity 0.3s' }}>
          {qrToken ? (
            <div className="p-3 bg-white border rounded">
              <QRCode value={qrToken} size={200} level="H" />
            </div>
          ) : (
            <div className="spinner-border text-danger" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
        </div>
        
        <h6 className={`mt-3 fw-bold ${isSuccess ? 'text-success' : 'text-secondary'}`}>
          {status}
        </h6>
        {qrToken && !isSuccess && <p className="text-muted small mt-2">Mã phiên: {qrToken}</p>}
      </div>
    </div>
  );
};

export default Login;