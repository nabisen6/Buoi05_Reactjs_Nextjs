import { useParams } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams(); // Lấy "id" từ URL :id
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc' }}>
      <h3>Chi tiết sản phẩm</h3>
      <p><strong>Product ID: {id}</strong></p>
    </div>
  );
}