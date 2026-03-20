import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const uid = localStorage.getItem('user_uid');

  const handleLogout = () => {
    localStorage.removeItem('user_uid');
    navigate('/login');
  };

  return (
    <div className="container mt-5">
      <div className="alert alert-success shadow-sm">
        <h4 className="alert-heading">
          <i className="bi bi-check-circle-fill me-2"></i> 
          Xác thực VNeID thành công!
        </h4>
        <hr />
        <p>Hệ thống Quản lý Đất đai và Thuế đã sẵn sàng.</p>
        <p className="mb-0">Firebase UID định danh: <strong>{uid}</strong></p>
        <button className="btn btn-outline-danger mt-4" onClick={handleLogout}>Đăng xuất an toàn</button>
      </div>
    </div>
  );
};

export default Dashboard;