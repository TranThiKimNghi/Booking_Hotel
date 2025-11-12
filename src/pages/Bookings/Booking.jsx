import { useParams } from "react-router-dom";

const Booking = () => {
  const { id } = useParams();
  return (
    <div className="container my-5 text-center">
      <h3>Trang đặt phòng #{id}</h3>
      <p>Tính năng đang được phát triển...</p>
    </div>
  );
};
export default Booking;
